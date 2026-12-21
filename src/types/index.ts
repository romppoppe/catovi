/**
 * Modelos de dominio — Constructora CATOVI
 * Sincronizado con schema.md (sección 1). No modificar sin actualizar el esquema.
 */

/* ------------------------------------------------------------------ */
/* 1.1 Project (Desarrollo Inmobiliario / Obra)                        */
/* ------------------------------------------------------------------ */

export type ProjectStatus = 'en-planos' | 'en-construccion' | 'entrega-inmediata' | 'entregado';

export type ProjectCategory = 'departamentos' | 'casas' | 'comercial' | 'urbanizacion';

export interface ProjectUnitTypology {
  id: string;
  name: string; // e.g., "Departamento 2 Dormitorios"
  bedrooms?: number; // Omitir si no está confirmado (se muestra "Consultar")
  bathroomsLabel?: string; // e.g., "2 completos + 1 social"
  parkingSpaces?: number;
  areaTotalM2: number; // Área mínima o única, e.g., 103
  areaMaxM2?: number; // Si hay rango, e.g., 126 → "103 – 126 m²"
  areaOptionsM2?: number[]; // Opciones discretas, e.g., [124, 183] → "124 m² y 183 m²"
  areaCoveredM2?: number;
  priceFromUsd?: number; // Optional: if omitted, shows "Consultar precio"
  floorplanImage: string; // Plano arquitectónico o fotografía de ambiente
  imageKind?: 'plano' | 'ambiente'; // 'ambiente' = "Fotografía referencial de ambiente" (por defecto 'plano')
  availableUnits?: number; // Omitir si el stock no está confirmado → "Consultar disponibilidad"
  composition?: string[]; // Ambientes incluidos (sala, comedor, cocina…)
  note?: string; // Nota de disponibilidad o distribución
}

export interface ProjectSpec {
  label: string; // e.g., "Estructura", "Acabados", "Ascensores"
  value: string; // e.g., "Hormigón armado sismo-resistente NEC"
}

export interface Project {
  id: string;
  slug: string; // URL identifier, e.g., "torres-de-luca"
  name: string; // e.g., "Torres de Luca"
  tagline: string; // Editorial subtitle
  category: ProjectCategory;
  status: ProjectStatus;
  completionPercentage: number; // 0 to 100 (progress bar only when status === 'en-construccion')
  estimatedDelivery: string; // e.g., "Diciembre 2026"; "Inmediata" for finished projects
  location: {
    city: string; // "Cuenca"
    sector: string; // e.g., "Sector Puertas del Sol / El Vergel"
    address: string;
    googleMapsEmbedUrl: string;
    coordinates: { lat: number; lng: number };
  };
  featured: boolean;
  heroImage: string; // Portada de la ficha ('' = sin fotografías: se muestra un bloque editorial)
  coverImage?: string; // Imagen de tarjeta en el catálogo (si se omite, usa heroImage)
  featuredImage?: string; // Foto del bloque destacado de la portada principal (si se omite, usa la portada de tarjeta)
  coverObjectPosition?: string; // Encuadre CSS de la portada en tarjetas, e.g., 'center top' o 'center 18%'
  logo?: { light: string; dark: string }; // Logotipo oficial: light = fondos oscuros, dark = fondos claros
  gallery: {
    url: string;
    caption: string;
    type: 'exterior' | 'interior' | 'amenidades' | 'avance';
  }[];
  description: string;
  highlights: string[]; // Key selling points (e.g., "Vista panorámica al río Tomebamba")
  amenities: string[]; // e.g., ["Sky Lounge", "Gimnasio equipado", "Seguridad 24/7", "Generador eléctrico total"]
  technicalSpecs: ProjectSpec[];
  typologies: ProjectUnitTypology[];
  brochurePdfUrl?: string;
  virtualTourUrl?: string; // Recorrido 360° (Google Photosphere / Street View)
  socialUrl?: string; // Página oficial del proyecto (p. ej. Facebook)
  /**
   * true mientras la información técnica (tipologías, áreas, estado) no está
   * confirmada: la interfaz oculta métricas y muestra un CTA de asesoría directa.
   */
  detailsPending?: boolean;
  configuration?: string; // e.g., "Dos torres · 4 departamentos por planta · 36 departamentos"
  timeline?: { label: string; date: string }[]; // Historia de obra
  financing?: boolean; // Muestra la sección de financiamiento hipotecario referencial
}

/* ------------------------------------------------------------------ */
/* 1.2 CompanyProfile (Identidad Corporativa)                          */
/* ------------------------------------------------------------------ */

export interface CoreValue {
  id: string;
  title: 'Honestidad' | 'Puntualidad' | 'Compromiso' | 'Ética' | 'Responsabilidad' | 'Calidad';
  description: string;
  iconName: string;
}

export interface CompanyProfile {
  legalName: string;
  brandName: string;
  city: string;
  region: string;
  aboutSummary: string;
  mission: string;
  vision: string;
  values: CoreValue[];
  contact: {
    phoneDisplay: string; // Celular / WhatsApp visible
    whatsappNumber: string; // Format: "5939XXXXXXXX"
    landlines?: { display: string; tel: string }[]; // Teléfonos fijos, e.g., "(07) 415-0917" → "+59374150917"
    emailPrimary: string; // "info@catovi.com" (contacto general)
    emailSales: string; // "ventas@catovi.com" (cotizaciones y asesoría comercial)
    emailAdmin?: string; // "administracion@catovi.com" (gestión administrativa)
    officeAddress: string;
    officeHours: string; // Resumen en una línea
    officeHoursDetail?: string[]; // Una línea por bloque de días
  };
  googleRating?: { score: number; reviews: number; url?: string };
  socials: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
}

/* ------------------------------------------------------------------ */
/* 1.3 LeadInquiry (Solicitud de Contacto / Cita / Brochure)           */
/* ------------------------------------------------------------------ */

export type InquiryType = 'agendar-visita' | 'descargar-brochure' | 'cotizacion-unidad' | 'contacto-general';

export interface LeadInquiry {
  fullName: string;
  email: string;
  phone: string; // Ecuador mobile format validation
  inquiryType: InquiryType;
  projectSlug?: string; // e.g., "torres-de-luca"
  typologyId?: string; // Optional specific apartment model
  preferredContactMethod: 'whatsapp' | 'llamada' | 'correo';
  message?: string;
  createdAt: string; // ISO 8601 timestamp
}
