# Architecture & Technical Blueprint — Constructora CATOVI

## 1. Project Overview & Positioning
- **Client:** Constructora CATOVI (Cuenca, Ecuador).
- **Positioning:** High-end architectural & real estate development platform inspired by Cuenca's top tier (Orellana, Altavista, Vintimilla, Arqia) and global luxury firms (Foster + Partners, Herzog & de Meuron).
- **Visual Direction:** Quiet Luxury / Architectural Editorial. High contrast, generous whitespace, warm limestone (`#F8F7F4`), deep charcoal (`#121212`), brushed bronze accents (`#B8860B` / `#C5A059`), serif editorial display headings paired with clean geometric sans-serif UI.
- **Deployment Target:** Shared Hosting cPanel (`premium52.web-hosting.com`, document root `/home/calmohcr/catovi.com`). Zero Node.js server dependency required at runtime (static build output `/dist` or pure modular frontend + lightweight PHP/API endpoints or Supabase/Firebase BaaS).

## 2. Recommended Tech Stack
- **Frontend Core:** React 18 + TypeScript + Vite (configured with `base: './'` for seamless static deployment to cPanel `/catovi.com`).
- **Styling & Motion:** Tailwind CSS + Framer Motion (subtle architectural scroll reveals, parallax hero, smooth drawer/modal transitions) + Lucide React icons.
- **Routing:** React Router DOM v6 (`BrowserRouter` with `.htaccess` SPA fallback rule for cPanel Apache).
- **Content & Lead Capture:**
  - **Catalog Data:** Strongly-typed local TypeScript data layer (`src/data/projects.ts`) for instant load speeds and zero database latency, easily upgradeable to Supabase/Firestore if a dynamic CMS is added later.
  - **Lead & Appointment Engine:** Custom PHP mail handler (`public/contact.php`, served at `/contact.php`) using cPanel `mail()` with an on-domain sender (`noreply@catovi.com`, SPF/DKIM). Routing: commercial requests ("Cotizar departamento", "Agendar visita al proyecto" or any request with a selected project) go to `ventas@catovi.com`; the rest ("Información general", "Proyectos futuros") go to `info@catovi.com`. Reply-To is the client. Mailboxes on `premium52.web-hosting.com` + direct WhatsApp Click-to-Chat deep linking with pre-filled project context.

## 3. Directory Structure
```text
catovi-web/
├── public/
│   ├── .htaccess                  # Apache SPA routing + GZIP + browser caching
│   ├── contact.php                # PHP mailer for leads (routing ventas/info, honeypot, validation, rate limit)
│   ├── favicon.svg                # CATOVI monogram (charcoal #121212, ivory #F8F7F4, bronze #C5A059)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── brand/                 # catovi-logo-{dark,light}.svg, torres-de-luca-logo-{dark,light}.svg (text outlined as paths)
│       └── projects/
│           ├── torres-de-luca/    # Renders, floorplans (PDF/WebP), brochure
│           └── portales-del-rio/  # Official photos pending (referential images in use)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Transparent-to-solid glassmorphic sticky header
│   │   │   ├── Footer.tsx         # Corporate info, Cuenca office, legal & quick links
│   │   │   └── WhatsAppFloat.tsx  # Contextual floating advisor button
│   │   ├── ui/
│   │   │   ├── SectionHeader.tsx  # Editorial eyebrow + serif title + divider
│   │   │   ├── ProjectCard.tsx    # Architectural card with status badge & hover zoom
│   │   │   └── LeadModal.tsx      # Slide-over drawer for scheduling visits / brochures
│   │   └── sections/
│   │       ├── HeroSection.tsx    # Full-bleed architectural showcase (Torres de Luca)
│   │       ├── MetricsBar.tsx     # Trust indicators (m² built, projects, Cuenca heritage)
│   │       ├── FeaturedProjects.tsx
│   │       ├── PhilosophySection.tsx # Mission, Vision & 6 Core Values grid
│   │       └── ContactSection.tsx # Direct inquiry form + Cuenca interactive map
│   ├── hooks/
│   │   └── usePageMeta.ts         # Per-page title, description, canonical & Open Graph
│   ├── data/
│   │   ├── company.ts             # Official Mission, Vision, Values, contact & socials
│   │   └── projects.ts            # Structured catalog (Torres de Luca + portfolio)
│   ├── pages/
│   │   ├── HomePage.tsx           # Editorial landing flow
│   │   ├── ProjectsPage.tsx       # Portfolio; status filters appear only when they have projects
│   │   ├── ProjectDetailPage.tsx  # Deep-dive: gallery, typologies/floorplans, specs, location
│   │   ├── AboutPage.tsx          # Brand story, Cuenca roots, Mission, Vision, Values
│   │   └── ContactPage.tsx        # Office location in Cuenca, direct advisor form
│   ├── types/
│   │   └── index.ts               # Core TypeScript interfaces (synced with schema.md)
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.js
└── package.json
```

## 4. Routing & Navigation Map
- `/` — **Inicio:** Full-screen architectural hero, featured developments (Torres de Luca), corporate essence, quality pillars, and direct consultation CTA.
- `/proyectos` — **Proyectos:** Real estate catalog. Status filters (`Todos`, `En Planos`, `En Construcción`, `Entregados`) are rendered only when at least one project has that status; currently the portfolio is delivered work (Torres de Luca, entrega inmediata).
- `/proyectos/:slug` — **Ficha de Proyecto:** Dedicated project microsite (e.g., `/proyectos/torres-de-luca`) with architectural specs, unit typologies (1, 2, 3 bedrooms), amenities, construction progress (only for projects under construction), and brochure download.
- `/nosotros` — **Nosotros:** Corporate profile, Mission, Vision, 6 Core Values, and construction standards in Cuenca & Austro.
- `/contacto` — **Contacto:** Direct lead form, WhatsApp advisor trigger, and Cuenca office address/map.

## 5. Coding & Quality Conventions
- **Language:** All user-facing copy, labels, form validations, and SEO metadata must be written in refined, natural Ecuadorian Spanish.
- **Performance:** All architectural renders must use lazy loading (`loading="lazy"`), explicit aspect ratios to prevent CLS, and WebP format where possible.
- **Mobile-First Luxury:** Touch-friendly floorplan tabs, responsive typography (`clamp()`), and bottom-anchored mobile CTA bar on project detail pages.
- **Strict Typing:** Zero `any` types; all components consume interfaces defined in `src/types/index.ts`.

## Brand & Imagery (December 2026)
- Logos: SVG files in `public/assets/brand/` (CATOVI window/C + wordmark; Torres de Luca two-tower silhouette + wordmark) in charcoal #121212 / ivory #F8F7F4 with bronze #C5A059. `CatoviLogo.tsx` crossfades dark/light versions in Navbar and Footer; the Torres de Luca logo appears in its detail page and the home flagship block. `public/favicon.svg` uses the CATOVI window/C mark.
- Project names use `ProjectWordmark` (connector words in bronze italic).
- `ProjectImage` applies an editorial color grade by default (with a stronger `img-grade-calm` variant for photos with intense blue sky or saturated reds, listed in `CALM_TONE_IMAGES`) (`colorGrade="editorial"`: slight desaturation, softened contrast, light warm sepia) and an optional `warmOverlay`. Floorplans use `colorGrade="raw"`.
