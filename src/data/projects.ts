import type { Project, ProjectCategory, ProjectStatus, ProjectUnitTypology } from '../types';

/* ------------------------------------------------------------------ */
/* Imágenes: fotos locales + respaldo remoto por proyecto              */
/* ------------------------------------------------------------------ */

const TDL = '/assets/projects/torres-de-luca';

/**
 * Uso de imágenes remotas de respaldo, independiente por proyecto.
 *  - torres-de-luca: false → usa al 100 % sus 11 fotografías reales locales.
 *  - portales-del-rio: false → sin fotos todavía; la interfaz muestra un bloque
 *    editorial ("Fotografías próximamente") en lugar de imágenes externas.
 * Si algún proyecto necesitara respaldo remoto, registre sus rutas en
 * IMAGE_FALLBACKS y cambie su valor a true.
 */
export const USE_REMOTE_PLACEHOLDERS: Readonly<Record<string, boolean>> = {
  'torres-de-luca': false,
  'portales-del-rio': false,
};

/** Mapa ruta local → imagen de respaldo remota (vacío: el sitio no usa imágenes externas). */
export const IMAGE_FALLBACKS: Readonly<Record<string, string>> = {};

/** Slug del proyecto al que pertenece una ruta /assets/projects/{slug}/… */
function projectSlugFromPath(src: string): string | null {
  const match = /^\/assets\/projects\/([^/]+)\//.exec(src);
  return match ? match[1] : null;
}

/** Devuelve la URL que debe mostrarse para una ruta de imagen del catálogo. */
export function resolveImage(src: string): string {
  const slug = projectSlugFromPath(src);
  if (slug && USE_REMOTE_PLACEHOLDERS[slug]) {
    return IMAGE_FALLBACKS[src] ?? src;
  }
  return src;
}

/**
 * Respaldo para `onError` de <img>: devuelve la imagen remota equivalente solo
 * si la ruta tiene una registrada (proyectos sin fotos locales). Para las fotos
 * reales devuelve `undefined` y la imagen se oculta sin ícono roto.
 */
export function getFallbackImage(src: string): string | undefined {
  const localPath = src.replace(/^https?:\/\/[^/]+/, '');
  return IMAGE_FALLBACKS[localPath];
}

/**
 * Fotos con un acento de color muy saturado (la mesa roja del penthouse):
 * reciben una corrección algo más marcada. Fachadas y exteriores usan el filtro
 * editorial suave para conservar cielos naturales.
 */
const CALM_TONE_IMAGES: ReadonlySet<string> = new Set([`${TDL}/penthouse.jpg`]);

export function needsCalmTone(src: string): boolean {
  return CALM_TONE_IMAGES.has(src);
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
 * Torres de Luca: obra terminada con unidades a la venta (entrega inmediata).
 * Datos reales confirmados por la administración (dic. 2026). Precios omitidos
 * a propósito: el sitio muestra "Consultar precio".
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
      sector: 'Sector Diario El Mercurio',
      address: 'Manuel Quiroga entre Juan Pío Montúfar y José Vinueza, Sector Diario El Mercurio, Cuenca',
      googleMapsEmbedUrl: 'https://www.google.com/maps?q=-2.9170257,-79.0403987&z=17&output=embed',
      coordinates: { lat: -2.9170257, lng: -79.0403987 },
    },
    featured: true,
    heroImage: `${TDL}/lobby.jpg`,
    coverImage: `${TDL}/fachada-torre-1.jpg`,
    featuredImage: `${TDL}/vista-interior-2.jpg`, // Bloque destacado de la portada principal
    coverObjectPosition: 'center top', // Conserva el remate superior del edificio en tarjetas
    logo: {
      light: '/assets/brand/torres-de-luca-logo-light.png',
      dark: '/assets/brand/torres-de-luca-logo-dark.png',
    },
    gallery: [
      { url: `${TDL}/lobby.jpg`, caption: 'Lobby de ingreso y muro curvo de piedra natural', type: 'interior' },
      { url: `${TDL}/dpto-tipo2-dormitorios.jpg`, caption: 'Sala y comedor con luz natural', type: 'interior' },
      { url: `${TDL}/vista-interior-2.jpg`, caption: 'Área social y acabados interiores', type: 'interior' },
      { url: `${TDL}/meson-cocina.jpg`, caption: 'Cocina equipada con vista a la ciudad', type: 'interior' },
      { url: `${TDL}/penthouse.jpg`, caption: 'Área social Penthouse', type: 'interior' },
      { url: `${TDL}/vista-interior-dormitorio.jpg`, caption: 'Dormitorio principal', type: 'interior' },
      { url: `${TDL}/suite01.jpg`, caption: 'Interior Suite', type: 'interior' },
      { url: `${TDL}/area-bbq.jpg`, caption: 'Área BBQ y terraza social con vista panorámica', type: 'amenidades' },
      { url: `${TDL}/fachada-torre-1.jpg`, caption: 'Fachada principal y entorno en Cuenca', type: 'exterior' },
      { url: `${TDL}/parqueadero-subterraneo.jpg`, caption: 'Parqueadero subterráneo', type: 'amenidades' },
      { url: `${TDL}/fachada-torre-2.jpg`, caption: 'Vista exterior complementaria', type: 'exterior' },
    ],
    description:
      'Torres de Luca es el proyecto insignia de Constructora CATOVI en el Sector Diario El Mercurio de Cuenca: dos torres residenciales de diseño contemporáneo con apenas cuatro departamentos por planta, excelente iluminación natural y acabados pensados para perdurar. La obra está terminada y ofrece suites, departamentos de dos y tres dormitorios y penthouses listos para habitar.',
    highlights: [
      'Obra terminada: departamentos listos para habitar',
      'Dos torres con apenas 4 departamentos por planta',
      'Suites, departamentos de 2 y 3 dormitorios y penthouses',
      'Ascensor individual Mitsubishi en cada torre',
      'Parqueaderos subterráneos y bodegas',
    ],
    // "Por qué invertir": ventajas y entorno.
    amenities: [
      'Zona de alta plusvalía (Sector Diario El Mercurio)',
      'Distribución de apenas 4 departamentos por planta',
      'A 15 minutos del Centro Histórico de Cuenca',
      'A 5 minutos de centros comerciales',
      'A 5 cuadras de la estación del tranvía',
      'Rodeado de escuelas y farmacias',
      'Amplias áreas de juegos y reuniones para copropietarios',
      'Excelente iluminación natural y diseño contemporáneo',
    ],
    technicalSpecs: [
      { label: 'Estructura', value: 'Sismo-resistente de hormigón armado' },
      { label: 'Ascensores', value: 'Ascensor individual Mitsubishi en cada torre' },
      { label: 'Parqueaderos', value: 'Parqueaderos subterráneos y bodegas' },
      { label: 'Incendios', value: 'Sistema internacional de rociadores contra incendios (sprinklers)' },
      { label: 'Energía', value: 'Generador eléctrico de respaldo' },
      { label: 'Electricidad', value: 'Instalación eléctrica de 220V' },
      { label: 'Seguridad', value: 'Cámaras de videovigilancia 24 horas y espacio para guardianía' },
    ],
    typologies: [
      {
        id: 'tdl-suite',
        name: 'Suite',
        // ⚠️ Área tomada del brochure antiguo suite-68mts.jpg; confirmar distribución de baños/parqueadero/bodega.
        areaTotalM2: 68,
        floorplanImage: `${TDL}/suite01.jpg`,
        imageKind: 'ambiente',
        note: 'Distribución de baños, parqueadero y bodega bajo consulta.',
      },
      {
        id: 'tdl-2-dormitorios',
        name: 'Departamento 2 Dormitorios',
        bedrooms: 2,
        bathroomsLabel: '2 completos + 1 social',
        parkingSpaces: 1,
        areaTotalM2: 103,
        areaMaxM2: 126,
        floorplanImage: `${TDL}/dpto-tipo2-dormitorios.jpg`,
        imageKind: 'ambiente',
        composition: ['Sala', 'Comedor', 'Cocina', 'Lavandería', 'Terraza', 'Bodega'],
        note: 'Disponibilidad referencial en Planta Baja, 1.ª, 2.ª y 3.ª Planta Alta.',
      },
      {
        id: 'tdl-3-dormitorios',
        name: 'Departamento 3 Dormitorios',
        bedrooms: 3,
        bathroomsLabel: '2 completos + 1 medio baño',
        parkingSpaces: 1,
        areaTotalM2: 110,
        areaMaxM2: 150,
        floorplanImage: `${TDL}/vista-interior-2.jpg`,
        imageKind: 'ambiente',
        composition: ['Sala', 'Comedor', 'Cocina', 'Lavandería', 'Bodega'],
      },
      {
        id: 'tdl-penthouse',
        name: 'Penthouse',
        areaTotalM2: 124,
        areaOptionsM2: [124, 183],
        floorplanImage: `${TDL}/penthouse.jpg`,
        imageKind: 'ambiente',
        note: 'Dos opciones de 124 m² y 183 m². Distribución detallada bajo consulta.',
      },
    ],
    // ⚠️ Confirmar si son 36 departamentos en total o 36 por torre.
    configuration: 'Dos torres · 4 departamentos por planta · 36 departamentos',
    timeline: [
      { label: 'Inicio de construcción', date: 'Enero de 2015' },
      { label: 'Entrega Torre 1', date: 'Octubre de 2016' },
      { label: 'Entrega Torre 2', date: 'Diciembre de 2017' },
    ],
    financing: true,
    // brochurePdfUrl: se omite hasta subir el PDF real (evita enlaces rotos 404).
    virtualTourUrl:
      'https://www.google.com/local/place/fid/0x91cd228ced78d3cb:0x5b7bba623c9e4b05/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DYvPu9vVzHMa_6Gd0fAj-fA%26cb_client%3Dsearch.gws-prod.grass%26yaw%3D80.23054%26pitch%3D0.15830976%26thumbfov%3D100%26w%3D0%26h%3D0&ik=CAISFll2UHU5dlZ6SE1hXzZHZDBmQWotZkE%3D&vp=DQl2oEIV9BsiPh0AwFVBPUKJhj8&sa=X&ved=2ahUKEwjjhrfikeSYAxUMfjABHc7SLaYQpx96BAggEBI',
    socialUrl: 'https://www.facebook.com/TorresDeLuca',
  },
  {
    /*
     * ⚠️ PORTALES DEL RÍO — INFORMACIÓN POR CONFIRMAR.
     * Proyecto oficial de CATOVI publicado sin datos técnicos: no se muestran
     * tipologías, áreas, precios, estado, fecha de entrega ni número de unidades
     * hasta que la empresa los confirme (detailsPending: true).
     * Los campos obligatorios del modelo que aún no se conocen llevan valores
     * neutros que la interfaz NO muestra mientras detailsPending sea true:
     *   status, category, completionPercentage, estimatedDelivery, coordenadas.
     * Fotos: la carpeta /public/assets/projects/portales-del-rio/ está vacía.
     * Con heroImage '' y galería vacía, la interfaz muestra un bloque editorial
     * ("Fotografías próximamente · Vista 360° disponible") sin imágenes externas.
     * Al subir fotos, complete heroImage y gallery con sus rutas locales.
     */
    id: 'proj-002',
    slug: 'portales-del-rio',
    name: 'Portales del Río',
    tagline: 'Proyecto CATOVI en Cuenca',
    category: 'departamentos', // ⚠️ por confirmar (no se muestra)
    status: 'entregado', // ⚠️ por confirmar (no se muestra)
    completionPercentage: 100, // ⚠️ por confirmar (no se muestra)
    estimatedDelivery: '', // ⚠️ por confirmar (no se muestra)
    location: {
      city: 'Cuenca',
      sector: 'Por confirmar',
      address: 'Cuenca, Ecuador',
      googleMapsEmbedUrl: 'https://www.google.com/maps?q=Cuenca,+Ecuador&z=13&output=embed', // ⚠️ por confirmar
      coordinates: { lat: -2.9001, lng: -79.0059 }, // ⚠️ centro de Cuenca, por confirmar
    },
    featured: true,
    detailsPending: true,
    heroImage: '',
    gallery: [],
    description: 'Información técnica y disponibilidad bajo solicitud directa con nuestro equipo comercial.',
    highlights: [],
    amenities: [],
    technicalSpecs: [],
    typologies: [],
    virtualTourUrl:
      'https://www.google.com/local/place/fid/0x91cd199be6726a0d:0x2230cb00b48bfde/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3Dn6VNJscpTnRmMvnDeZv_3w%26cb_client%3Dsearch.gws-prod.grass%26yaw%3D232.52193%26pitch%3D0%26thumbfov%3D100%26w%3D0%26h%3D0&ik=CAISFm42Vk5Kc2NwVG5SbU12bkRlWnZfM3c%3D&vp=DZ2FaEM&sa=X&ved=2ahUKEwj1pL3ohtOYAxVOSTABHeP_DXAQpx96BAgPEAU',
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
  return !project.detailsPending && project.status === 'en-construccion';
}

/** Obra terminada (entregada o con unidades de entrega inmediata). */
export function isFinished(project: Project): boolean {
  return !project.detailsPending && (project.status === 'entregado' || project.status === 'entrega-inmediata');
}

/** Proyecto publicado sin información técnica confirmada (sin métricas ni estado visibles). */
export function isDetailsPending(project: Project): boolean {
  return project.detailsPending === true;
}

/** Mensaje sobrio para proyectos con información pendiente. */
export const PENDING_DETAILS_MESSAGE =
  'Información técnica y disponibilidad bajo solicitud directa con nuestro equipo comercial.';

/** Etiqueta de estado visible: los proyectos con información pendiente no muestran estado. */
export function getStatusLabel(project: Project): string {
  return project.detailsPending ? 'Asesoría directa' : PROJECT_STATUS_LABELS[project.status];
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByStatus(status: ProjectStatus | 'todos'): Project[] {
  return status === 'todos'
    ? projects
    : projects.filter((project) => !project.detailsPending && project.status === status);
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

/** Área mayor de una tipología (considera rango y opciones). */
function typologyMaxArea(typology: ProjectUnitTypology): number {
  return Math.max(typology.areaTotalM2, typology.areaMaxM2 ?? 0, ...(typology.areaOptionsM2 ?? []));
}

/** Área de una tipología: "68 m²", "103 – 126 m²" o "124 m² y 183 m²". */
export function formatTypologyArea(typology: ProjectUnitTypology): string {
  if (typology.areaOptionsM2 && typology.areaOptionsM2.length > 1) {
    const options = typology.areaOptionsM2.map((value) => formatAreaM2(value));
    return `${options.slice(0, -1).join(', ')} y ${options[options.length - 1]}`;
  }
  if (typology.areaMaxM2 && typology.areaMaxM2 !== typology.areaTotalM2) {
    return `${areaNumberFormat.format(typology.areaTotalM2)} – ${formatAreaM2(typology.areaMaxM2)}`;
  }
  return formatAreaM2(typology.areaTotalM2);
}

/** Rango de áreas del proyecto, p. ej. "68 – 183 m²". */
export function getAreaRange(project: Project): string | null {
  if (project.typologies.length === 0) return null;
  const min = Math.min(...project.typologies.map((typology) => typology.areaTotalM2));
  const max = Math.max(...project.typologies.map(typologyMaxArea));
  return min === max
    ? `${areaNumberFormat.format(min)} m²`
    : `${areaNumberFormat.format(min)} – ${areaNumberFormat.format(max)} m²`;
}

/** Dormitorios confirmados desde las tipologías, p. ej. "2 y 3". */
export function getBedroomsLabel(project: Project): string | null {
  const values = Array.from(
    new Set(
      project.typologies.map((typology) => typology.bedrooms).filter((value): value is number => value !== undefined),
    ),
  ).sort((a, b) => a - b);
  if (values.length === 0) return null;
  if (values.length === 1) return String(values[0]);
  return `${values.slice(0, -1).join(', ')} y ${values[values.length - 1]}`;
}

/** Resumen de tipologías, p. ej. "Suite · 2 y 3 dormitorios · Penthouse". */
export function getTypologySummary(project: Project): string | null {
  if (project.typologies.length === 0) return null;
  const parts: string[] = [];
  let bedroomsAdded = false;
  for (const typology of project.typologies) {
    if (typology.bedrooms === undefined) {
      parts.push(typology.name);
    } else if (!bedroomsAdded) {
      const label = getBedroomsLabel(project);
      parts.push(`${label} ${label === '1' ? 'dormitorio' : 'dormitorios'}`);
      bedroomsAdded = true;
    }
  }
  return parts.join(' · ');
}

/**
 * Total de unidades disponibles. Devuelve `null` si alguna tipología no tiene
 * stock confirmado: la interfaz muestra "Consultar disponibilidad".
 */
export function getAvailableUnits(project: Project): number | null {
  if (project.typologies.length === 0) return null;
  let total = 0;
  for (const typology of project.typologies) {
    if (typology.availableUnits === undefined) return null;
    total += typology.availableUnits;
  }
  return total;
}

/** Texto de disponibilidad: "12 unidades disponibles" o "Consultar disponibilidad". */
export function getAvailabilityLabel(project: Project): string {
  const units = getAvailableUnits(project);
  if (units === null) return 'Consultar disponibilidad';
  return units > 0 ? `${units} ${units === 1 ? 'unidad disponible' : 'unidades disponibles'}` : 'Agotado';
}

/** Imagen para tarjetas de catálogo (portada de tarjeta o, si no hay, la de la ficha). */
export function getCoverImage(project: Project): string {
  return project.coverImage ?? project.heroImage;
}

/** true si el proyecto ya tiene fotografías propias para mostrar. */
export function hasProjectPhotos(project: Project): boolean {
  return Boolean(project.heroImage || project.coverImage);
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
