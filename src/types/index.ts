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
  name: string; // e.g., "Departamento Tipo A - 2 Dormitorios"
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  areaTotalM2: number; // e.g., 92.5
  areaCoveredM2: number; // e.g., 84.0
  priceFromUsd?: number; // Optional: e.g., 118500 (if omitted, shows "Consultar precio")
  floorplanImage: string; // Path to architectural blueprint image
  availableUnits: number;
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
  completionPercentage: number; // 0 to 100 (for progress bar)
  estimatedDelivery: string; // e.g., "Diciembre 2026"
  location: {
    city: string; // "Cuenca"
    sector: string; // e.g., "Sector Puertas del Sol / El Vergel"
    address: string;
    googleMapsEmbedUrl: string;
    coordinates: { lat: number; lng: number };
  };
  featured: boolean;
  heroImage: string;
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
    phoneDisplay: string;
    whatsappNumber: string; // Format: "5939XXXXXXXX"
    emailPrimary: string; // "gerencia@catovi.com"
    emailSales: string; // "ventas@catovi.com"
    officeAddress: string;
    officeHours: string;
  };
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
