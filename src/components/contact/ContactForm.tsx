import { useId, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, ChevronDown, Loader2 } from 'lucide-react';
import type { InquiryType, LeadInquiry, Project, ProjectUnitTypology } from '../../types';
import { WhatsAppIcon } from '../layout/WhatsAppFloat';
import { buildWhatsAppLink, company } from '../../data/company';
import { formatTypologyArea, getProjectBySlug, isDetailsPending, projects } from '../../data/projects';

/* ------------------------------------------------------------------ */
/* Configuración                                                       */
/* ------------------------------------------------------------------ */

const API_ENDPOINT = '/contact.php';
const REQUEST_TIMEOUT_MS = 15000;

type SubjectValue = 'cotizar' | 'visita' | 'informacion' | 'futuros';

const SUBJECTS: ReadonlyArray<{ value: SubjectValue; label: string; inquiryType: InquiryType }> = [
  { value: 'cotizar', label: 'Cotizar departamento', inquiryType: 'cotizacion-unidad' },
  { value: 'visita', label: 'Agendar visita al proyecto', inquiryType: 'agendar-visita' },
  { value: 'informacion', label: 'Información general', inquiryType: 'contacto-general' },
  { value: 'futuros', label: 'Proyectos futuros', inquiryType: 'contacto-general' },
];

/** Valor del selector de proyecto para consultas sin proyecto específico. */
const GENERAL_PROJECT = '';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  subject: SubjectValue;
  projectSlug: string;
  typologyId: string;
  message: string;
  /** Campo trampa anti-spam: debe quedar vacío. */
  website: string;
}

type FieldName = 'fullName' | 'phone' | 'email' | 'message';
type FormErrors = Partial<Record<FieldName, string>>;
type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

/** Payload enviado a /api/contact.php: LeadInquiry + metadatos legibles. */
export interface ContactPayload extends LeadInquiry {
  subjectLabel: string;
  projectName?: string;
  typologyName?: string;
  website: string;
}

/** Respuesta esperada del endpoint PHP. */
interface ContactApiResponse {
  ok: boolean;
  message?: string;
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Acepta celulares y fijos de Ecuador (09XXXXXXXX, 07XXXXXXX, +593…) y números
 * internacionales con prefijo "+" (clientes en el exterior).
 */
function isValidPhone(raw: string): boolean {
  const phone = raw.replace(/[\s\-().]/g, '');
  const ecuador = /^(?:\+?593|0)(?:9\d{8}|[2-7]\d{7})$/;
  const international = /^\+\d{8,15}$/;
  return ecuador.test(phone) || international.test(phone);
}

/** Busca la tipología por id exacto o por sufijo (p. ej. "tipo-b" → "tdl-tipo-b"). */
function findTypology(project: Project | undefined, id: string | undefined): ProjectUnitTypology | undefined {
  if (!project || !id) return undefined;
  const normalized = id.trim().toLowerCase();
  return project.typologies.find(
    (typology) => typology.id.toLowerCase() === normalized || typology.id.toLowerCase().endsWith(`-${normalized}`),
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 3) errors.fullName = 'Ingrese su nombre completo.';
  if (!values.phone.trim()) {
    errors.phone = 'Ingrese un teléfono o WhatsApp de contacto.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Use un número válido, por ejemplo 099 123 4567 o +1 555 123 4567.';
  }
  if (!values.email.trim()) {
    errors.email = 'Ingrese su correo electrónico.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'El correo electrónico no parece válido.';
  }
  if (values.message.trim().length < 10) errors.message = 'Cuéntenos brevemente en qué podemos ayudarle (mínimo 10 caracteres).';
  return errors;
}

function buildInitialValues(initialProjectSlug?: string, initialTypologyId?: string): FormValues {
  const project = initialProjectSlug ? getProjectBySlug(initialProjectSlug) : undefined;
  const typology = findTypology(project, initialTypologyId);

  let subject: SubjectValue = 'informacion';
  let message = '';
  if (project && typology) {
    subject = 'cotizar';
    message = `Me interesa la tipología ${typology.name} (${formatTypologyArea(typology)}) en ${project.name}. Quisiera conocer su precio, la disponibilidad de unidades para entrega inmediata y las formas de pago.`;
  } else if (project && isDetailsPending(project)) {
    subject = 'informacion';
    message = `Me interesa recibir información y disponibilidad de ${project.name}. Solicito asesoría directa.`;
  } else if (project) {
    subject = 'visita';
    message = `Me interesa conocer los departamentos disponibles en ${project.name} y agendar una visita para recorrer el proyecto.`;
  }

  return {
    fullName: '',
    phone: '',
    email: '',
    subject,
    projectSlug: project?.slug ?? GENERAL_PROJECT,
    typologyId: typology?.id ?? '',
    message,
    website: '',
  };
}

/* ------------------------------------------------------------------ */
/* Campos                                                              */
/* ------------------------------------------------------------------ */

const inputBase =
  'w-full border-0 border-b bg-transparent px-0 py-3 font-sans text-base text-charcoal placeholder:text-slate-light/70 transition-colors duration-400 focus:outline-none focus:ring-0';

function inputClass(hasError: boolean): string {
  return `${inputBase} ${hasError ? 'border-red-700 focus:border-red-700' : 'border-charcoal/20 hover:border-charcoal/40 focus:border-bronze'}`;
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

function Field({ id, label, required, error, hint, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-sans text-eyebrow font-medium uppercase text-slate">
        {label}
        {required && (
          <span className="ml-1 text-bronze" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            className="mt-2 font-sans text-xs text-red-700"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p id={`${id}-hint`} className="mt-2 font-sans text-xs text-slate-light">
            {hint}
          </p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function SelectWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown
        className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Formulario                                                          */
/* ------------------------------------------------------------------ */

interface ContactFormProps {
  initialProjectSlug?: string;
  initialTypologyId?: string;
}

export default function ContactForm({ initialProjectSlug, initialTypologyId }: ContactFormProps) {
  const formId = useId();
  const fieldId = (name: string) => `${formId}-${name}`;

  const [values, setValues] = useState<FormValues>(() => buildInitialValues(initialProjectSlug, initialTypologyId));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const selectedProject = useMemo(
    () => (values.projectSlug ? getProjectBySlug(values.projectSlug) : undefined),
    [values.projectSlug],
  );
  const selectedTypology = selectedProject?.typologies.find((typology) => typology.id === values.typologyId);
  const subjectOption = SUBJECTS.find((subject) => subject.value === values.subject) ?? SUBJECTS[0];

  const updateField = (name: keyof FormValues, value: string) => {
    setValues((current) => {
      const next = { ...current, [name]: value } as FormValues;
      // Al cambiar de proyecto se reinicia la tipología.
      if (name === 'projectSlug') next.typologyId = '';
      return next;
    });
    if (name in errors && touched[name as FieldName]) {
      const nextErrors = validate({ ...values, [name]: value } as FormValues);
      setErrors((current) => ({ ...current, [name]: nextErrors[name as FieldName] }));
    }
    if (status === 'error') setStatus('idle');
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    updateField(event.target.name as keyof FormValues, event.target.value);
  };

  const handleBlur = (name: FieldName) => {
    setTouched((current) => ({ ...current, [name]: true }));
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
  };

  /** Mensaje estructurado para WhatsApp con lo que el usuario haya llenado. */
  const buildWhatsAppMessage = (): string => {
    const lines = [`Hola, ${company.brandName}. Les escribo desde el sitio web.`, ''];
    lines.push(`*Asunto:* ${subjectOption.label}`);
    if (selectedProject) lines.push(`*Proyecto:* ${selectedProject.name}`);
    if (selectedTypology) lines.push(`*Tipología:* ${selectedTypology.name} (${formatTypologyArea(selectedTypology)})`);
    if (values.fullName.trim()) lines.push(`*Nombre:* ${values.fullName.trim()}`);
    if (values.phone.trim()) lines.push(`*Teléfono:* ${values.phone.trim()}`);
    if (values.email.trim()) lines.push(`*Correo:* ${values.email.trim()}`);
    if (values.message.trim()) lines.push('', values.message.trim());
    return lines.join('\n');
  };

  const openWhatsApp = () => {
    window.open(buildWhatsAppLink(buildWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ fullName: true, phone: true, email: true, message: true });

    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const payload: ContactPayload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      inquiryType: subjectOption.inquiryType,
      projectSlug: selectedProject?.slug,
      typologyId: selectedTypology?.id,
      preferredContactMethod: 'whatsapp',
      message: values.message.trim(),
      createdAt: new Date().toISOString(),
      subjectLabel: subjectOption.label,
      projectName: selectedProject?.name,
      typologyName: selectedTypology?.name,
      website: values.website,
    };

    setStatus('sending');
    setServerMessage('');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      // En cPanel, si el PHP no existe, .htaccess devuelve index.html (200):
      // por eso se exige una respuesta JSON con { ok: true }.
      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        throw new Error('El servicio de envío no está disponible.');
      }
      const data = (await response.json()) as ContactApiResponse;
      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? 'No pudimos registrar su solicitud.');
      }

      setStatus('success');
    } catch (error) {
      const aborted = error instanceof DOMException && error.name === 'AbortError';
      setServerMessage(
        aborted
          ? 'El servidor tardó demasiado en responder.'
          : error instanceof Error && error.message !== 'Failed to fetch'
            ? error.message
            : 'No hay conexión con el servidor.',
      );
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const resetForm = () => {
    setValues(buildInitialValues());
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  /* ---------------- Confirmación ---------------- */

  if (status === 'success') {
    return (
      <motion.div
        className="flex flex-col items-start border border-hairline bg-surface p-10 sm:p-14"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        role="status"
      >
        <span className="flex h-14 w-14 items-center justify-center border border-bronze text-bronze">
          <Check className="h-6 w-6" strokeWidth={1.25} />
        </span>
        <span className="eyebrow mt-10">Solicitud recibida</span>
        <h3 className="mt-6 font-display text-display-sm font-light">
          Gracias, {values.fullName.trim().split(' ')[0]}. <em className="italic text-bronze">Pronto le contactaremos.</em>
        </h3>
        <p className="mt-6 max-w-lg font-sans text-sm leading-relaxed text-slate">
          Un asesor de {company.brandName} revisará su solicitud
          {selectedProject ? ` sobre ${selectedProject.name}` : ''} y se comunicará con usted dentro del horario de
          atención ({(company.contact.officeHoursDetail?.[0] ?? company.contact.officeHours).toLowerCase()}).
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button type="button" onClick={openWhatsApp} className="btn-primary">
            <WhatsAppIcon className="h-4 w-4" />
            Continuar por WhatsApp
          </button>
          <button type="button" onClick={resetForm} className="btn-outline">
            Enviar otra solicitud
          </button>
        </div>
      </motion.div>
    );
  }

  /* ---------------- Formulario ---------------- */

  const describedBy = (name: FieldName) => (errors[name] ? `${fieldId(name)}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Formulario de asesoría y cotización" className="space-y-10">
      {/* Campo trampa anti-spam (oculto para personas) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fieldId('website')}>No llenar este campo</label>
        <input
          id={fieldId('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-10 sm:grid-cols-2">
        <Field id={fieldId('fullName')} label="Nombre completo" required error={touched.fullName ? errors.fullName : undefined} className="sm:col-span-2">
          <input
            id={fieldId('fullName')}
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Nombre y apellido"
            value={values.fullName}
            onChange={handleChange}
            onBlur={() => handleBlur('fullName')}
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby={describedBy('fullName')}
            className={inputClass(Boolean(touched.fullName && errors.fullName))}
          />
        </Field>

        <Field id={fieldId('phone')} label="Teléfono / WhatsApp" required error={touched.phone ? errors.phone : undefined}>
          <input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="099 123 4567"
            value={values.phone}
            onChange={handleChange}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={describedBy('phone')}
            className={inputClass(Boolean(touched.phone && errors.phone))}
          />
        </Field>

        <Field id={fieldId('email')} label="Correo electrónico" required error={touched.email ? errors.email : undefined}>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            value={values.email}
            onChange={handleChange}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={describedBy('email')}
            className={inputClass(Boolean(touched.email && errors.email))}
          />
        </Field>

        <Field id={fieldId('subject')} label="Asunto / Interés">
          <SelectWrapper>
            <select
              id={fieldId('subject')}
              name="subject"
              value={values.subject}
              onChange={handleChange}
              className={`${inputClass(false)} cursor-pointer appearance-none pr-8`}
            >
              {SUBJECTS.map((subject) => (
                <option key={subject.value} value={subject.value}>
                  {subject.label}
                </option>
              ))}
            </select>
          </SelectWrapper>
        </Field>

        <Field id={fieldId('projectSlug')} label="Proyecto de interés">
          <SelectWrapper>
            <select
              id={fieldId('projectSlug')}
              name="projectSlug"
              value={values.projectSlug}
              onChange={handleChange}
              className={`${inputClass(false)} cursor-pointer appearance-none pr-8`}
            >
              <option value={GENERAL_PROJECT}>Consulta general</option>
              {projects.map((project) => (
                <option key={project.id} value={project.slug}>
                  {project.name}
                </option>
              ))}
            </select>
          </SelectWrapper>
        </Field>

        <AnimatePresence initial={false}>
          {selectedProject && selectedProject.typologies.length > 0 && (
            <motion.div
              key={selectedProject.slug}
              className="sm:col-span-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <fieldset>
                <legend className="font-sans text-eyebrow font-medium uppercase text-slate">
                  Tipología en {selectedProject.name}
                </legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[{ id: '', label: 'Aún no lo decido', detail: 'Quiero asesoría' }, ...selectedProject.typologies.map((typology) => ({
                    id: typology.id,
                    label: typology.name.replace(/^Departamento\s+/i, ''),
                    detail:
                      typology.availableUnits === undefined
                        ? formatTypologyArea(typology)
                        : `${formatTypologyArea(typology)} · ${typology.availableUnits > 0 ? `${typology.availableUnits} disponibles` : 'Agotado'}`,
                  }))].map((option) => {
                    const checked = values.typologyId === option.id;
                    return (
                      <label
                        key={option.id || 'sin-tipologia'}
                        className={`flex cursor-pointer flex-col border px-4 py-3 transition-colors duration-400 ${
                          checked ? 'border-charcoal bg-surface' : 'border-hairline hover:border-charcoal/40'
                        } has-[:focus-visible]:ring-1 has-[:focus-visible]:ring-bronze`}
                      >
                        <input
                          type="radio"
                          name="typologyId"
                          value={option.id}
                          checked={checked}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span className="flex items-center justify-between gap-3 font-sans text-sm text-charcoal">
                          {option.label}
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 shrink-0 rounded-full transition-colors ${checked ? 'bg-bronze' : 'bg-charcoal/15'}`}
                          />
                        </span>
                        <span className="mt-1 font-sans text-xs text-slate-light">{option.detail}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </motion.div>
          )}
        </AnimatePresence>

        <Field id={fieldId('message')} label="Mensaje" required error={touched.message ? errors.message : undefined} className="sm:col-span-2">
          <textarea
            id={fieldId('message')}
            name="message"
            rows={4}
            placeholder="Cuéntenos qué busca: número de dormitorios, presupuesto, fecha ideal de visita…"
            value={values.message}
            onChange={handleChange}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(touched.message && errors.message)}
            aria-describedby={describedBy('message')}
            className={`${inputClass(Boolean(touched.message && errors.message))} resize-none`}
          />
        </Field>
      </div>

      {/* Error de envío con respaldo por WhatsApp */}
      <AnimatePresence>
        {status === 'error' && (
          <motion.div
            role="alert"
            className="flex flex-col gap-5 border border-bronze/40 bg-bronze-pale/40 p-6 sm:flex-row sm:items-center sm:justify-between"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
              <div className="font-sans text-sm">
                <p className="font-medium text-charcoal">No pudimos enviar su solicitud en este momento.</p>
                <p className="mt-1 text-slate">
                  {serverMessage} Envíe los mismos datos por WhatsApp y un asesor le responderá de inmediato.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-charcoal px-5 py-3 font-sans text-[0.6875rem] font-medium uppercase tracking-wide text-white transition-colors duration-400 hover:bg-bronze"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enviar por WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Acciones */}
      <div className="flex flex-col gap-4 border-t border-hairline pt-10 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-wait disabled:opacity-70">
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              Enviando...
            </>
          ) : (
            <>
              Enviar solicitud
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </>
          )}
        </button>
        <button type="button" onClick={openWhatsApp} className="btn-outline">
          <WhatsAppIcon className="h-4 w-4" />
          Cotizar directo por WhatsApp
        </button>
      </div>
      <p className="font-sans text-xs leading-relaxed text-slate-light">
        Los campos marcados con <span className="text-bronze">*</span> son obligatorios. Sus datos se usarán únicamente
        para responder a su solicitud.
      </p>
    </form>
  );
}
