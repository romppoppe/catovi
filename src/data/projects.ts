import type { Project, ProjectCategory, ProjectStatus } from '../types';

/* ------------------------------------------------------------------ */
/* Imágenes: rutas locales limpias + respaldo remoto (Unsplash)        */
/* ------------------------------------------------------------------ */

/**
 * Mientras los renders oficiales no estén cargados en
 * /public/assets/projects/torres-de-luca/, el sitio muestra fotografías de
 * arquitectura moderna de Unsplash. Cuando suba los archivos reales con los
 * mismos nombres, cambie esta bandera a `false` y se usarán las rutas locales.
 */
export const USE_REMOTE_PLACEHOLDERS = true;

const TDL = '/assets/projects/torres-de-luca';

const unsplash = (photoId: string, width = 1920): string =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;

/** Mapa ruta local → imagen de respaldo remota. */
export const IMAGE_FALLBACKS: Readonly<Record<string, string>> = {
  [`${TDL}/hero.webp`]: unsplash('photo-1545324418-cc1a3fa10c00', 2400),
  [`${TDL}/exterior-fachada.webp`]: unsplash('photo-1486406146926-c627a92ad1ab'),
  [`${TDL}/exterior-atardecer.webp`]: unsplash('photo-1460317442991-0ec209397118'),
  [`${TDL}/interior-sala.webp`]: unsplash('photo-1600210492486-724fe5c67fb0'),
  [`${TDL}/interior-cocina.webp`]: unsplash('photo-1600566753190-17f0baa2a6c3'),
  [`${TDL}/interior-dormitorio.webp`]: unsplash('photo-1600607687939-ce8a6c25118c'),
  [`${TDL}/amenidades-sky-lounge.webp`]: unsplash('photo-1600596542815-ffad4c1539a9'),
  [`${TDL}/amenidades-gimnasio.webp`]: unsplash('photo-1571902943202-507ec2618e8f'),
  [`${TDL}/exterior-acceso.webp`]: unsplash('photo-1600585154340-be6161a56a0c'),
  [`${TDL}/planos/tipo-a.webp`]: unsplash('photo-1503387762-592deb58ef4e', 1600),
  [`${TDL}/planos/tipo-b.webp`]: unsplash('photo-1503387762-592deb58ef4e', 1600),
  [`${TDL}/planos/tipo-c.webp`]: unsplash('photo-1503387762-592deb58ef4e', 1600),
};

/** Imagen genérica de arquitectura para cualquier ruta sin respaldo propio. */
export const GENERIC_ARCHITECTURE_IMAGE = unsplash('photo-1600585154340-be6161a56a0c');

/** Devuelve la URL que debe mostrarse para una ruta de imagen del catálogo. */
export function resolveImage(src: string): string {
  if (USE_REMOTE_PLACEHOLDERS) {
    return IMAGE_FALLBACKS[src] ?? src;
  }
  return src;
}

/**
 * Respaldo para usar en `onError` de <img>: si la ruta local falla, devuelve la
 * imagen remota equivalente (o una genérica). Devuelve `undefined` si la imagen
 * que falló ya era remota, para evitar bucles.
 */
export function getFallbackImage(src: string): string | undefined {
  if (src.startsWith('https://images.unsplash.com')) return undefined;
  const localPath = src.replace(/^https?:\/\/[^/]+/, '');
  return IMAGE_FALLBACKS[localPath] ?? GENERIC_ARCHITECTURE_IMAGE;
}

/* ------------------------------------------------------------------ */
/* Etiquetas de interfaz                                               */
/* ------------------------------------------------------------------ */

export const PROJECT_STATUS_LABELS: Readonly<Record<ProjectStatus, string>> = {
  'en-planos': 'En planos',
  'en-construccion': 'En construcción',
  'entrega-inmediata': 'Entrega inmediata',
  entregado: 'Entregado',
};

export const PROJECT_CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  departamentos: 'Departamentos',
  casas: 'Casas',
  comercial: 'Comercial',
  urbanizacion: 'Urbanización',
};

/* ------------------------------------------------------------------ */
/* Catálogo                                                            */
/* ------------------------------------------------------------------ */

/**
 * Torres de Luca es una obra terminada con unidades en venta (entrega inmediata).
 * Para obras terminadas: completionPercentage = 100 y estimatedDelivery = 'Inmediata';
 * la interfaz oculta el avance de obra y la fecha estimada (ver isUnderConstruction).
 *
 * ⚠️ POR CONFIRMAR (Torres de Luca): sector y dirección exactos, áreas, número de
 * unidades disponibles, precios y especificaciones técnicas. Los valores actuales
 * son referenciales.
 * Los precios se omiten a propósito: el sitio mostrará "Consultar precio".
 */
export const projects: Project[] = [
  {
    id: 'proj-001',
    slug: 'torres-de-luca',
    name: 'Torres de Luca',
    tagline: 'Arquitectura contemporánea frente a los Andes cuencanos',
    category: 'departamentos',
    status: 'entrega-inmediata',
    completionPercentage: 100,
    estimatedDelivery: 'Inmediata',
    location: {
      city: 'Cuenca',
      sector: 'Por confirmar',
      address: 'Cuenca, Azuay — Ecuador',
      googleMapsEmbedUrl: 'https://www.google.com/maps?q=-2.9170257,-79.0403987&z=17&output=embed',
      coordinates: { lat: -2.9170257, lng: -79.0403987 },
    },
    featured: true,
    heroImage: `${TDL}/hero.webp`,
    gallery: [
      {
        url: `${TDL}/exterior-fachada.webp`,
        caption: 'Fachada principal con volúmenes de hormigón visto y vidrio',
        type: 'exterior',
      },
      {
        url: `${TDL}/exterior-atardecer.webp`,
        caption: 'Las torres al atardecer, con iluminación arquitectónica cálida',
        type: 'exterior',
      },
      {
        url: `${TDL}/interior-sala.webp`,
        caption: 'Sala y comedor integrados con ventanales de piso a techo',
        type: 'interior',
      },
      {
        url: `${TDL}/interior-cocina.webp`,
        caption: 'Cocina abierta con mesones de cuarzo y mobiliario a medida',
        type: 'interior',
      },
      {
        url: `${TDL}/interior-dormitorio.webp`,
        caption: 'Dormitorio principal con luz natural y vestidor',
        type: 'interior',
      },
      {
        url: `${TDL}/amenidades-sky-lounge.webp`,
        caption: 'Sky Lounge y terraza comunal con vista panorámica',
        type: 'amenidades',
      },
      {
        url: `${TDL}/amenidades-gimnasio.webp`,
        caption: 'Gimnasio equipado para residentes',
        type: 'amenidades',
      },
      {
        url: `${TDL}/exterior-acceso.webp`,
        caption: 'Acceso principal y lobby de la obra terminada',
        type: 'exterior',
      },
    ],
    description:
      'Torres de Luca es el proyecto insignia de Constructora CATOVI en Cuenca: un conjunto residencial de líneas limpias que equilibra diseño contemporáneo, eficiencia espacial y materiales de alta calidad. Sus departamentos de uno, dos y tres dormitorios fueron concebidos para aprovechar la luz natural, la ventilación cruzada y las vistas abiertas hacia la ciudad, con amenidades pensadas para el bienestar de cada familia. Hoy es una obra terminada, con unidades disponibles para entrega inmediata.',
    highlights: [
      'Obra terminada: departamentos listos para habitar, con entrega inmediata',
      'Departamentos de 1, 2 y 3 dormitorios con distribución eficiente',
      'Ventanales de piso a techo y orientación que favorece la luz natural',
      'Estructura sismorresistente construida bajo la Norma Ecuatoriana de la Construcción (NEC)',
      'Sky Lounge con vista panorámica a Cuenca y sus montañas',
      'Acceso controlado y seguridad las 24 horas',
      'Ubicación con conexión ágil a servicios, comercio y vías principales',
    ],
    amenities: [
      'Sky Lounge',
      'Terraza BBQ',
      'Gimnasio equipado',
      'Sala comunal',
      'Área de juegos infantiles',
      'Coworking',
      'Seguridad 24/7',
      'Generador eléctrico total',
      'Ascensores',
      'Parqueaderos para visitas',
    ],
    technicalSpecs: [
      { label: 'Estructura', value: 'Hormigón armado sismorresistente según NEC-15' },
      { label: 'Mampostería', value: 'Bloque de hormigón con enlucido y empaste interior' },
      { label: 'Fachada', value: 'Combinación de hormigón visto, porcelanato técnico y vidrio' },
      { label: 'Ventanería', value: 'Perfilería de aluminio con vidrio laminado de seguridad' },
      { label: 'Pisos', value: 'Porcelanato rectificado de gran formato en áreas sociales; piso flotante en dormitorios' },
      { label: 'Cocina', value: 'Muebles modulares con mesones de cuarzo y grifería monomando' },
      { label: 'Baños', value: 'Piezas sanitarias de primera línea, mamparas de vidrio templado' },
      { label: 'Ascensores', value: 'Ascensores de última generación en cada torre' },
      { label: 'Energía', value: 'Generador eléctrico de respaldo para áreas comunales y departamentos' },
      { label: 'Agua', value: 'Cisterna con sistema hidroneumático de presión constante' },
      { label: 'Seguridad', value: 'Control de acceso, videovigilancia CCTV y guardianía 24/7' },
      { label: 'Gas', value: 'Sistema de gas centralizado' },
    ],
    typologies: [
      {
        id: 'tdl-tipo-a',
        name: 'Departamento Tipo A - 1 Dormitorio',
        bedrooms: 1,
        bathrooms: 1,
        parkingSpaces: 1,
        areaTotalM2: 58.4,
        areaCoveredM2: 52.0,
        floorplanImage: `${TDL}/planos/tipo-a.webp`,
        availableUnits: 6,
      },
      {
        id: 'tdl-tipo-b',
        name: 'Departamento Tipo B - 2 Dormitorios',
        bedrooms: 2,
        bathrooms: 2,
        parkingSpaces: 1,
        areaTotalM2: 92.5,
        areaCoveredM2: 84.0,
        floorplanImage: `${TDL}/planos/tipo-b.webp`,
        availableUnits: 10,
      },
      {
        id: 'tdl-tipo-c',
        name: 'Departamento Tipo C - 3 Dormitorios',
        bedrooms: 3,
        bathrooms: 3,
        parkingSpaces: 2,
        areaTotalM2: 128.6,
        areaCoveredM2: 116.2,
        floorplanImage: `${TDL}/planos/tipo-c.webp`,
        availableUnits: 4,
      },
    ],
    // ⚠️ Subir el PDF a /public/assets/projects/torres-de-luca/ antes de publicar.
    brochurePdfUrl: `${TDL}/brochure-torres-de-luca.pdf`,
  },
];

/* ------------------------------------------------------------------ */
/* Consultas                                                           */
/* ------------------------------------------------------------------ */

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** El avance de obra y la fecha estimada solo aplican a proyectos en ejecución. */
export function isUnderConstruction(project: Project): boolean {
  return project.status === 'en-construccion';
}

/** Obra terminada (entregada o con unidades de entrega inmediata). */
export function isFinished(project: Project): boolean {
  return project.status === 'entregado' || project.status === 'entrega-inmediata';
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByStatus(status: ProjectStatus | 'todos'): Project[] {
  return status === 'todos' ? projects : projects.filter((project) => project.status === status);
}

/** Formatea un precio en dólares (USD) o devuelve "Consultar precio". */
export function formatPriceUsd(value?: number): string {
  if (value === undefined) return 'Consultar precio';
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

const areaNumberFormat = new Intl.NumberFormat('es-EC', { maximumFractionDigits: 1 });

/** Rango de áreas totales desde las tipologías, p. ej. "58,4 – 128,6 m²". */
export function getAreaRange(project: Project): string | null {
  if (project.typologies.length === 0) return null;
  const areas = project.typologies.map((typology) => typology.areaTotalM2);
  const min = Math.min(...areas);
  const max = Math.max(...areas);
  return min === max
    ? `${areaNumberFormat.format(min)} m²`
    : `${areaNumberFormat.format(min)} – ${areaNumberFormat.format(max)} m²`;
}

/** Dormitorios disponibles desde las tipologías, p. ej. "1, 2 y 3". */
export function getBedroomsLabel(project: Project): string | null {
  const values = Array.from(new Set(project.typologies.map((typology) => typology.bedrooms))).sort((a, b) => a - b);
  if (values.length === 0) return null;
  if (values.length === 1) return String(values[0]);
  return `${values.slice(0, -1).join(', ')} y ${values[values.length - 1]}`;
}

/** Total de unidades disponibles sumando todas las tipologías. */
export function getAvailableUnits(project: Project): number {
  return project.typologies.reduce((total, typology) => total + typology.availableUnits, 0);
}

/** Sector legible (omite valores provisionales como "Por confirmar"). */
export function getSectorLabel(project: Project): string | null {
  const sector = project.location.sector.trim();
  return sector && sector.toLowerCase() !== 'por confirmar' ? sector : null;
}

/** Enlace para abrir la ubicación del proyecto en Google Maps. */
export function getGoogleMapsLink(project: Project): string {
  const { lat, lng } = project.location.coordinates;
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

/** Formatea un área en metros cuadrados, p. ej. "92,5 m²". */
export function formatAreaM2(value: number): string {
  return `${new Intl.NumberFormat('es-EC', { maximumFractionDigits: 1 }).format(value)} m²`;
}
