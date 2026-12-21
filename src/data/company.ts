import type { CompanyProfile } from '../types';

/**
 * Información institucional oficial de Constructora CATOVI.
 *
 * Reseña, misión, visión y valores: textos oficiales de schema.md.
 * Datos de contacto confirmados por la administración (dic. 2026):
 *    - Dirección: Manuel Quiroga entre Juan Pío Montúfar y José Vinueza, Sector Diario El Mercurio, Cuenca (010206)
 *    - Teléfonos fijos: (07) 415-0917 · (07) 421-9259
 *    - Horario publicado en Google
 *    - Correos activos: info@catovi.com · ventas@catovi.com · administracion@catovi.com
 * ⚠️ POR CONFIRMAR:
 *    - legalName (razón social registrada en la Superintendencia de Compañías)
 */
/** Facebook oficial de Torres de Luca. */
export const TORRES_DE_LUCA_FACEBOOK = 'https://www.facebook.com/TorresDeLuca';

export const company: CompanyProfile = {
  legalName: 'Constructora CATOVI',
  brandName: 'CATOVI',
  city: 'Cuenca',
  region: 'Azuay, Ecuador',
  aboutSummary:
    'CATOVI es una empresa joven establecida en la ciudad de Cuenca creada con el propósito de brindar soluciones habitacionales a la ciudadanía buscando entregar un servicio con altos estándares de calidad en el área de la construcción.',
  mission:
    'Brindar soluciones habitacionales, contribuyendo a mejorar la calidad de vida de la población cuencana y del austro del país.',
  vision:
    'Consolidarnos como una de las mejores empresas en el área de la construcción, ofreciendo un servicio de calidad con costos accesibles.',
  values: [
    {
      id: 'honestidad',
      title: 'Honestidad',
      description:
        'Información clara en cada etapa: precios, áreas, plazos y acabados se comunican con total transparencia, sin letra pequeña.',
      iconName: 'ShieldCheck',
    },
    {
      id: 'puntualidad',
      title: 'Puntualidad',
      description: 'Planificamos cada obra con cronogramas rigurosos para entregar su hogar en la fecha comprometida.',
      iconName: 'Clock',
    },
    {
      id: 'compromiso',
      title: 'Compromiso',
      description:
        'Acompañamos a cada familia desde la reserva hasta la entrega de llaves y más allá, con un servicio posventa cercano.',
      iconName: 'Handshake',
    },
    {
      id: 'etica',
      title: 'Ética',
      description:
        'Actuamos con integridad frente a clientes, proveedores y la ciudad, respetando la normativa y el patrimonio de Cuenca.',
      iconName: 'Scale',
    },
    {
      id: 'responsabilidad',
      title: 'Responsabilidad',
      description:
        'Construimos con estructuras sismorresistentes bajo la Norma Ecuatoriana de la Construcción y cuidamos el entorno de cada obra.',
      iconName: 'HardHat',
    },
    {
      id: 'calidad',
      title: 'Calidad',
      description:
        'Materiales certificados, supervisión técnica permanente y acabados seleccionados para perdurar en el tiempo.',
      iconName: 'Gem',
    },
  ],
  contact: {
    // ⚠️ Confirmar con la administradora que sigue siendo el WhatsApp comercial activo.
    phoneDisplay: '+593 98 507 1122',
    whatsappNumber: '593985071122',
    landlines: [
      { display: '(07) 415-0917', tel: '+59374150917' },
      { display: '(07) 421-9259', tel: '+59374219259' },
    ],
    emailPrimary: 'info@catovi.com',
    emailSales: 'ventas@catovi.com',
    emailAdmin: 'administracion@catovi.com',
    officeAddress:
      'Manuel Quiroga entre Juan Pío Montúfar y José Vinueza, Sector Diario El Mercurio, Cuenca (010206), Ecuador',
    // Horario según Google.
    officeHours: 'Lunes a viernes: 08:00 – 12:30 y 14:30 – 18:00 | Sábados y domingos: Cerrado',
    officeHoursDetail: ['Lunes a viernes: 08:00 – 12:30 y 14:30 – 18:00', 'Sábados y domingos: Cerrado'],
  },
  // Calificación pública en Google (dic. 2026).
  googleRating: { score: 5, reviews: 5 },
  socials: {
    // Página oficial de Facebook de Torres de Luca (enlace confirmado por la administración).
    facebook: TORRES_DE_LUCA_FACEBOOK,
    // Agregue aquí las demás URL oficiales cuando estén confirmadas, por ejemplo:
    // instagram: 'https://www.instagram.com/usuario-oficial',
    // linkedin: 'https://www.linkedin.com/company/empresa-oficial',
  },
};

/**
 * Ubicación de la oficina para el mapa de /contacto (Torres de Luca, Sector Diario El Mercurio, Cuenca).
 */
export const OFFICE_LOCATION = {
  lat: -2.9170257,
  lng: -79.0403987,
  mapsEmbedUrl: 'https://www.google.com/maps?q=-2.9170257,-79.0403987&z=17&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=-2.9170257,-79.0403987',
} as const;

/** Mensaje predeterminado para iniciar una asesoría por WhatsApp. */
export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, CATOVI. Me gustaría recibir asesoría sobre sus proyectos en Cuenca.';

/** Construye un enlace Click-to-Chat de WhatsApp con mensaje prellenado. */
export function buildWhatsAppLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Enlace telefónico (tel:) al celular comercial. */
export function buildPhoneLink(): string {
  return `tel:+${company.contact.whatsappNumber}`;
}

/** Calificación de Google en formato sobrio: "5.0 ★ (5 opiniones en Google)". */
export function getGoogleRatingLabel(): string | null {
  const rating = company.googleRating;
  if (!rating) return null;
  return `${rating.score.toFixed(1)} ★ (${rating.reviews} ${rating.reviews === 1 ? 'opinión' : 'opiniones'} en Google)`;
}
