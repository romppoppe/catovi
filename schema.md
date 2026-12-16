# Data Schema & Domain Models — Constructora CATOVI

## 1. Core Domain Entities (`src/types/index.ts`)

### 1.1 `Project` (Desarrollo Inmobiliario / Obra)
Represents a residential or commercial development built by CATOVI (e.g., *Torres de Luca*).
```typescript
export type ProjectStatus = 'en-planos' | 'en-construccion' | 'entrega-inmediata' | 'entregado';

export type ProjectCategory = 'departamentos' | 'casas' | 'comercial' | 'urbanizacion';

export interface ProjectUnitTypology {
  id: string;
  name: string;               // e.g., "Departamento Tipo A - 2 Dormitorios"
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  areaTotalM2: number;        // e.g., 92.5
  areaCoveredM2: number;      // e.g., 84.0
  priceFromUsd?: number;      // Optional: e.g., 118500 (if omitted, shows "Consultar precio")
  floorplanImage: string;     // Path to architectural blueprint image
  availableUnits: number;
}

export interface ProjectSpec {
  label: string;              // e.g., "Estructura", "Acabados", "Ascensores"
  value: string;              // e.g., "Hormigón armado sismo-resistente NEC"
}

export interface Project {
  id: string;
  slug: string;               // URL identifier, e.g., "torres-de-luca"
  name: string;               // e.g., "Torres de Luca"
  tagline: string;            // Editorial subtitle
  category: ProjectCategory;
  status: ProjectStatus;
  completionPercentage: number; // 0 to 100 (progress bar shown only when status === 'en-construccion'; finished projects use 100)
  estimatedDelivery: string;  // e.g., "Diciembre 2026" while under construction; "Inmediata" for finished projects
  location: {
    city: string;             // "Cuenca"
    sector: string;           // e.g., "Sector Puertas del Sol / El Vergel"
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
  highlights: string[];       // Key selling points (e.g., "Vista panorámica al río Tomebamba")
  amenities: string[];        // e.g., ["Sky Lounge", "Gimnasio equipado", "Seguridad 24/7", "Generador eléctrico total"]
  technicalSpecs: ProjectSpec[];
  typologies: ProjectUnitTypology[];
  brochurePdfUrl?: string;
}
```

### 1.2 `CompanyProfile` (Identidad Corporativa)
Centralized source of truth for CATOVI's institutional information.
```typescript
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
    whatsappNumber: string;   // Format: "5939XXXXXXXX"
    emailPrimary: string;     // "gerencia@catovi.com"
    emailSales: string;       // "ventas@catovi.com"
    officeAddress: string;
    officeHours: string;
  };
  socials: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
}
```

### 1.3 `LeadInquiry` (Solicitud de Contacto / Cita / Brochure)
Payload sent from the frontend forms to `/api/contact.php` (and optionally stored in a JSON/MySQL log or CRM).
```typescript
export type InquiryType = 'agendar-visita' | 'descargar-brochure' | 'cotizacion-unidad' | 'contacto-general';

export interface LeadInquiry {
  fullName: string;
  email: string;
  phone: string;              // Ecuador mobile format validation
  inquiryType: InquiryType;
  projectSlug?: string;       // e.g., "torres-de-luca"
  typologyId?: string;        // Optional specific apartment model
  preferredContactMethod: 'whatsapp' | 'llamada' | 'correo';
  message?: string;
  createdAt: string;          // ISO 8601 timestamp
}
```

## 2. Initial Seed Data Specification (`src/data/company.ts`)
- **Brand:** Constructora CATOVI
- **About:** *"CATOVI es una empresa joven establecida en la ciudad de Cuenca creada con el propósito de brindar soluciones habitacionales a la ciudadanía buscando entregar un servicio con altos estándares de calidad en el área de la construcción."*
- **Mission:** *"Brindar soluciones habitacionales, contribuyendo a mejorar la calidad de vida de la población cuencana y del austro del país."*
- **Vision:** *"Consolidarnos como una de las mejores empresas en el área de la construcción, ofreciendo un servicio de calidad con costos accesibles."*
- **Values:** `Honestidad`, `Puntualidad`, `Compromiso`, `Ética`, `Responsabilidad`, `Calidad`.

## 3. Initial Flagship Project Seed (`src/data/projects.ts`)
- **Slug:** `torres-de-luca`
- **Name:** `Torres de Luca`
- **Status:** `entrega-inmediata` (obra terminada con unidades disponibles para la venta; `completionPercentage: 100`, `estimatedDelivery: "Inmediata"`). La interfaz no muestra avance de obra ni fechas estimadas para proyectos terminados.
- **City:** `Cuenca, Ecuador`
- **Structure:** Pre-populated with realistic architectural placeholders for exterior renders, interior finishes, amenities, and 2–3 apartment typologies so you only need to swap the image files inside `/public/assets/projects/torres-de-luca/`.

## 4. Display Rules for Project Status
- `ProjectStatus` enum is unchanged: `'en-planos' | 'en-construccion' | 'entrega-inmediata' | 'entregado'`.
- Progress bar and "Entrega estimada" are rendered only for `en-construccion` (helper `isUnderConstruction` in `src/data/projects.ts`). Finished projects (`entrega-inmediata`, `entregado`) show "Obra terminada" and available units instead.
- The `/proyectos` catalog only renders status filters that have at least one project, so no empty tabs or "Próximamente" states appear. As of December 2026 CATOVI has no projects under construction.