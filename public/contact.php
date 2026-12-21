<?php
/**
 * Constructora CATOVI — Receptor de solicitudes del formulario de contacto.
 *
 * Ubicación en producción: public_html/contact.php (raíz de catovi.com).
 * Recibe el JSON enviado por src/components/contact/ContactForm.tsx y lo
 * reenvía por correo al equipo comercial usando mail() del servidor cPanel.
 *
 * Respuestas (siempre JSON):
 *   200 {"ok": true}
 *   400 {"ok": false, "error": "...", "fields": {...}}   Datos inválidos
 *   405 {"ok": false, "error": "Método no permitido"}
 *   413 {"ok": false, "error": "..."}                    Solicitud demasiado grande
 *   429 {"ok": false, "error": "..."}                    Demasiados envíos seguidos
 *   500 {"ok": false, "error": "..."}                    Falla al enviar el correo
 *
 * Compatible con PHP 7.4 y 8.x.
 */

declare(strict_types=1);

/* ------------------------------------------------------------------ */
/* Configuración                                                       */
/* ------------------------------------------------------------------ */

/**
 * Enrutamiento de buzones:
 *  - SALES_EMAIL recibe lo comercial: "Cotizar departamento", "Agendar visita
 *    al proyecto" y cualquier solicitud con un proyecto seleccionado.
 *  - INFO_EMAIL recibe el resto ("Información general", "Proyectos futuros").
 */
const SALES_EMAIL = 'ventas@catovi.com';
const INFO_EMAIL = 'info@catovi.com';

/** Asuntos del formulario que siempre se consideran comerciales. */
const COMMERCIAL_SUBJECTS = ['Cotizar departamento', 'Agendar visita al proyecto'];

/** Tipos de consulta comerciales (LeadInquiry.inquiryType). */
const COMMERCIAL_INQUIRY_TYPES = ['cotizacion-unidad', 'agendar-visita', 'descargar-brochure'];

/** Copia (deje '' para no enviar copia). */
const CC_EMAIL = '';

/**
 * Remitente técnico. Debe pertenecer al dominio catovi.com para cumplir
 * SPF/DMARC en cPanel. Créelo como buzón o reenviador en cPanel → Correo.
 */
const FROM_EMAIL = 'noreply@catovi.com';
const FROM_NAME = 'Sitio web CATOVI';

/** Límite de envíos por IP dentro de la ventana de tiempo (anti-abuso). */
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600;

/** Tamaño máximo del cuerpo de la petición (bytes). */
const MAX_BODY_BYTES = 20000;

/** Etiquetas legibles para los tipos de consulta de LeadInquiry. */
const INQUIRY_LABELS = [
    'agendar-visita' => 'Agendar visita',
    'descargar-brochure' => 'Descargar brochure',
    'cotizacion-unidad' => 'Cotización de unidad',
    'contacto-general' => 'Contacto general',
];

const CONTACT_METHOD_LABELS = [
    'whatsapp' => 'WhatsApp',
    'llamada' => 'Llamada',
    'correo' => 'Correo',
];

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

/**
 * Envía la respuesta JSON y termina la ejecución.
 *
 * @param array<string, mixed> $payload
 */
function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Elimina saltos de línea y caracteres de control (evita inyección CRLF en cabeceras). */
function sanitize_header_value(string $value): string
{
    $value = preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return trim($value);
}

/** Limpia texto de una línea: sin etiquetas, sin caracteres de control, espacios normalizados. */
/** @param mixed $value */
function clean_line($value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }
    $text = strip_tags((string) $value);
    $text = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $text) ?? '';
    $text = preg_replace('/\s{2,}/u', ' ', $text) ?? '';
    return text_truncate(trim($text), $maxLength);
}

/** Limpia texto multilínea conservando saltos de línea. */
/** @param mixed $value */
function clean_multiline($value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }
    $text = strip_tags((string) $value);
    $text = str_replace(["\r\n", "\r"], "\n", $text);
    $text = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $text) ?? '';
    $text = preg_replace("/\n{3,}/u", "\n\n", $text) ?? '';
    return text_truncate(trim($text), $maxLength);
}

function text_length(string $text): int
{
    return function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : strlen($text);
}

function text_truncate(string $text, int $maxLength): string
{
    if (text_length($text) <= $maxLength) {
        return $text;
    }
    return function_exists('mb_substr') ? mb_substr($text, 0, $maxLength, 'UTF-8') : substr($text, 0, $maxLength);
}

/** Codifica una cabecera con caracteres UTF-8 (tildes, ñ) según RFC 2047. */
function encode_header(string $text): string
{
    $text = sanitize_header_value($text);
    if (function_exists('mb_encode_mimeheader')) {
        return mb_encode_mimeheader($text, 'UTF-8', 'B', "\r\n");
    }
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

/** Teléfonos de Ecuador (09…, 07…, +593…) o internacionales con prefijo "+". */
function is_valid_phone(string $phone): bool
{
    $normalized = preg_replace('/[\s\-().]/', '', $phone) ?? '';
    $ecuador = '/^(?:\+?593|0)(?:9\d{8}|[2-7]\d{7})$/';
    $international = '/^\+\d{8,15}$/';
    return preg_match($ecuador, $normalized) === 1 || preg_match($international, $normalized) === 1;
}

/** Dirección IP del cliente (solo para límite de envíos y trazabilidad). */
function client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '0.0.0.0';
}

/** Límite simple de envíos por IP con un archivo temporal. Devuelve false si se excede. */
function check_rate_limit(string $ip): bool
{
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'catovi_contact_' . md5($ip) . '.json';
    $now = time();
    $timestamps = [];

    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true; // Si no se puede escribir en temp, no bloquear al cliente.
    }

    flock($handle, LOCK_EX);
    $contents = stream_get_contents($handle);
    if (is_string($contents) && $contents !== '') {
        $decoded = json_decode($contents, true);
        if (is_array($decoded)) {
            foreach ($decoded as $timestamp) {
                if (is_int($timestamp) && $timestamp > $now - RATE_LIMIT_WINDOW_SECONDS) {
                    $timestamps[] = $timestamp;
                }
            }
        }
    }

    $allowed = count($timestamps) < RATE_LIMIT_MAX;
    if ($allowed) {
        $timestamps[] = $now;
    }

    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($timestamps) ?: '[]');
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    return $allowed;
}

/* ------------------------------------------------------------------ */
/* Cabeceras de respuesta                                              */
/* ------------------------------------------------------------------ */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

/* ------------------------------------------------------------------ */
/* Método                                                              */
/* ------------------------------------------------------------------ */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Método no permitido']);
}

/* ------------------------------------------------------------------ */
/* Lectura del payload (JSON con respaldo a $_POST)                    */
/* ------------------------------------------------------------------ */

$contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
if ($contentLength > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'error' => 'La solicitud es demasiado grande.']);
}

$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
$data = null;

if (is_string($rawBody) && $rawBody !== '') {
    if (strlen($rawBody) > MAX_BODY_BYTES) {
        respond(413, ['ok' => false, 'error' => 'La solicitud es demasiado grande.']);
    }
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}

if ($data === null && !empty($_POST)) {
    $data = $_POST;
}

if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'No se recibieron datos válidos.']);
}

/* ------------------------------------------------------------------ */
/* Anti-spam: honeypot                                                 */
/* ------------------------------------------------------------------ */

if (isset($data['website']) && is_scalar($data['website']) && trim((string) $data['website']) !== '') {
    // Respuesta exitosa simulada: el bot no sabe que fue descartado.
    respond(200, ['ok' => true]);
}

/* ------------------------------------------------------------------ */
/* Sanitización y validación                                           */
/* ------------------------------------------------------------------ */

$fullName = clean_line($data['fullName'] ?? '', 120);
$email = sanitize_header_value(clean_line($data['email'] ?? '', 254));
$phone = clean_line($data['phone'] ?? '', 30);
$message = clean_multiline($data['message'] ?? '', 4000);

$inquiryType = clean_line($data['inquiryType'] ?? '', 40);
if (!array_key_exists($inquiryType, INQUIRY_LABELS)) {
    $inquiryType = 'contacto-general';
}

$contactMethod = clean_line($data['preferredContactMethod'] ?? '', 20);
if (!array_key_exists($contactMethod, CONTACT_METHOD_LABELS)) {
    $contactMethod = 'whatsapp';
}

$subjectLabel = clean_line($data['subjectLabel'] ?? '', 80);
$projectSlug = preg_replace('/[^a-z0-9\-]/', '', strtolower(clean_line($data['projectSlug'] ?? '', 80))) ?? '';
$projectName = clean_line($data['projectName'] ?? '', 120);
$typologyId = preg_replace('/[^a-z0-9\-]/', '', strtolower(clean_line($data['typologyId'] ?? '', 80))) ?? '';
$typologyName = clean_line($data['typologyName'] ?? '', 120);

$errors = [];
if (text_length($fullName) < 3) {
    $errors['fullName'] = 'Ingrese su nombre completo.';
}
if ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $errors['email'] = 'Ingrese un correo electrónico válido.';
}
if ($phone === '' || !is_valid_phone($phone)) {
    $errors['phone'] = 'Ingrese un teléfono válido.';
}
if (text_length($message) < 10) {
    $errors['message'] = 'El mensaje debe tener al menos 10 caracteres.';
}

if (!empty($errors)) {
    respond(400, ['ok' => false, 'error' => 'Revise los datos del formulario.', 'fields' => $errors]);
}

/* ------------------------------------------------------------------ */
/* Límite de envíos                                                    */
/* ------------------------------------------------------------------ */

$ip = client_ip();
if (!check_rate_limit($ip)) {
    respond(429, ['ok' => false, 'error' => 'Ha enviado varias solicitudes seguidas. Intente de nuevo en unos minutos o escríbanos por WhatsApp.']);
}

/* ------------------------------------------------------------------ */
/* Enrutamiento                                                        */
/* ------------------------------------------------------------------ */

$isCommercial = in_array($subjectLabel, COMMERCIAL_SUBJECTS, true)
    || in_array($inquiryType, COMMERCIAL_INQUIRY_TYPES, true)
    || $projectSlug !== ''
    || $projectName !== '';
$recipient = $isCommercial ? SALES_EMAIL : INFO_EMAIL;

/* ------------------------------------------------------------------ */
/* Composición del correo                                              */
/* ------------------------------------------------------------------ */

$typeLabel = $subjectLabel !== '' ? $subjectLabel : INQUIRY_LABELS[$inquiryType];
$projectLabel = $projectName !== '' ? $projectName : ($projectSlug !== '' ? $projectSlug : 'Consulta general');

$subject = 'Nueva solicitud web: ' . $typeLabel . ' · ' . $projectLabel . ' · ' . $fullName;

$sentAt = (new DateTimeImmutable('now', new DateTimeZone('America/Guayaquil')))->format('d/m/Y H:i');
$whatsappDigits = preg_replace('/\D/', '', $phone) ?? '';
if (strpos($whatsappDigits, '0') === 0 && strlen($whatsappDigits) === 10) {
    $whatsappDigits = '593' . substr($whatsappDigits, 1); // 0991234567 → 593991234567
}

$lines = [
    'Nueva solicitud recibida desde catovi.com',
    str_repeat('=', 48),
    '',
    'CLIENTE',
    'Nombre:            ' . $fullName,
    'Correo:            ' . $email,
    'Teléfono:          ' . $phone,
    'Preferencia:       ' . CONTACT_METHOD_LABELS[$contactMethod],
    '',
    'SOLICITUD',
    'Asunto:            ' . $typeLabel,
    'Proyecto:          ' . $projectLabel,
];
if ($typologyName !== '' || $typologyId !== '') {
    $lines[] = 'Tipología:         ' . ($typologyName !== '' ? $typologyName : $typologyId);
}
$lines[] = '';
$lines[] = 'MENSAJE';
$lines[] = $message;
$lines[] = '';
$lines[] = str_repeat('-', 48);
if ($whatsappDigits !== '') {
    $lines[] = 'Responder por WhatsApp: https://wa.me/' . $whatsappDigits;
}
$lines[] = 'Responder por correo: use "Responder" en este mensaje.';
$lines[] = 'Fecha: ' . $sentAt . ' (hora de Ecuador)';
$lines[] = 'IP: ' . $ip;

$body = implode("\r\n", $lines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . encode_header(FROM_NAME) . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . encode_header($fullName) . ' <' . $email . '>',
    'X-Mailer: CATOVI-Web/1.0',
];
if (CC_EMAIL !== '') {
    $headers[] = 'Cc: ' . CC_EMAIL;
}

/* ------------------------------------------------------------------ */
/* Envío                                                               */
/* ------------------------------------------------------------------ */

// "-f" fija el remitente del sobre (Return-Path) en el dominio propio: clave para SPF.
$sent = @mail($recipient, encode_header($subject), $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

if (!$sent) {
    error_log('[CATOVI contact.php] mail() falló para la solicitud de ' . $email);
    respond(500, ['ok' => false, 'error' => 'No pudimos enviar su solicitud en este momento. Por favor, escríbanos por WhatsApp.']);
}

respond(200, ['ok' => true]);
