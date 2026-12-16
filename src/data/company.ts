import type { CompanyProfile } from '../types';

/**
 * Información institucional oficial de Constructora CATOVI.
 *
 * Reseña, misión, visión y valores: textos oficiales de schema.md.
 * ⚠️ POR CONFIRMAR con gerencia antes de publicar:
 *    - contact.whatsappNumber y contact.phoneDisplay (número provisional 593990000000)
 *    - contact.officeAddress y contact.officeHours
 *    - legalName (razón social registrada en la Superintendencia de Compañías)
 *    - socials (se muestran en el sitio solo las redes que tengan URL)
 */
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
      description:
        'Planificamos cada obra con cronogramas rigurosos para entregar su hogar en la fecha comprometida.',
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
    phoneDisplay: '+593 99 000 0000', // ⚠️ PROVISIONAL — confirmar
    whatsappNumber: '593990000000', // ⚠️ PROVISIONAL — confirmar (formato 5939XXXXXXXX)
    emailPrimary: 'gerencia@catovi.com',
    emailSales: 'ventas@catovi.com',
    officeAddress: 'Cuenca, Azuay — Ecuador', // ⚠️ PROVISIONAL — agregar calle y número de la oficina
    officeHours: 'Lunes a viernes, 08:30 – 17:30 · Sábados con cita previa', // ⚠️ PROVISIONAL — confirmar
  },
  socials: {
    // Agregue aquí las URL oficiales cuando estén confirmadas, por ejemplo:
    // instagram: 'https://www.instagram.com/usuario-oficial',
    // facebook: 'https://www.facebook.com/pagina-oficial',
    // linkedin: 'https://www.linkedin.com/company/empresa-oficial',
  },
};

/**
 * Correo corporativo de atención general que se muestra en /contacto.
 * ⚠️ POR CONFIRMAR: crear el buzón info@catovi.com en cPanel (o cambiarlo por ventas@).
 */
export const CORPORATE_EMAIL = 'info@catovi.com';

/**
 * Ubicación de la oficina para el mapa de /contacto (Torres de Luca, Cuenca).
 */
export const OFFICE_LOCATION = {
  lat: -2.9170257,
  lng: -79.0403987,
  mapsEmbedUrl: 'https://www.google.com/maps?q=-2.9170257,-79.0403987&z=17&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=-2.9170257,-79.0403987',
} as const;

/** Mensaje predeterminado para iniciar una asesoría por WhatsApp. */
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, CATOVI. Me gustaría recibir asesoría sobre sus proyectos en Cuenca.';

/** Construye un enlace Click-to-Chat de WhatsApp con mensaje prellenado. */
export function buildWhatsAppLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Enlace telefónico (tel:) a partir del número de contacto. */
export function buildPhoneLink(): string {
  return `tel:+${company.contact.whatsappNumber}`;
}
