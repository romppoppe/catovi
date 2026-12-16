import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, ChevronRight, Download, ExternalLink, MapPin } from 'lucide-react';
import type { Project } from '../types';
import ProjectImage from '../components/ui/ProjectImage';
import Reveal from '../components/ui/Reveal';
import ProjectGallery from '../components/projects/ProjectGallery';
import TypologySelector from '../components/projects/TypologySelector';
import { WhatsAppIcon } from '../components/layout/WhatsAppFloat';
import { buildPhoneLink, buildWhatsAppLink, company } from '../data/company';
import {
  getAreaRange,
  getAvailableUnits,
  getBedroomsLabel,
  getGoogleMapsLink,
  getProjectBySlug,
  getSectorLabel,
  isUnderConstruction,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
  resolveImage,
} from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

const ease = [0.22, 1, 0.36, 1] as const;

function projectWhatsAppLink(project: Project): string {
  return buildWhatsAppLink(
    `Hola, CATOVI. Me interesa el proyecto ${project.name} y me gustaría recibir información sobre precios, disponibilidad y agendar una visita.`,
  );
}

/* ------------------------------------------------------------------ */
/* Vista: proyecto no encontrado                                       */
/* ------------------------------------------------------------------ */

function ProjectNotFound() {
  usePageMeta({
    title: 'Proyecto no encontrado',
    description: 'El proyecto que busca no existe. Conozca el portafolio de Constructora CATOVI en Cuenca.',
    noIndex: true,
  });

  return (
    <section className="container-editorial flex min-h-[75vh] flex-col justify-center pb-24 pt-40 lg:pt-48">
      <Reveal>
        <span className="eyebrow">Proyectos</span>
        <h1 className="mt-6 max-w-3xl font-display text-display-lg font-light">
          Proyecto no <em className="italic text-bronze">encontrado</em>
        </h1>
        <div aria-hidden="true" className="mt-10 h-px w-24 bg-bronze" />
        <p className="mt-10 max-w-prose font-sans text-base leading-relaxed text-slate">
          El proyecto que busca no existe o cambió de dirección. Le invitamos a recorrer nuestro portafolio de
          desarrollos en Cuenca.
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link to="/proyectos" className="btn-primary">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Volver a proyectos
          </Link>
          <Link to="/contacto" className="btn-outline">
            Solicitar asesoría
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cabecera                                                            */
/* ------------------------------------------------------------------ */

function ProjectHeader({ project }: { project: Project }) {
  const sector = getSectorLabel(project);
  const areaRange = getAreaRange(project);
  const bedrooms = getBedroomsLabel(project);
  const availableUnits = getAvailableUnits(project);
  const progress = Math.min(100, Math.max(0, project.completionPercentage));
  const underConstruction = isUnderConstruction(project);

  const metrics = [
    underConstruction
      ? { label: 'Entrega estimada', value: project.estimatedDelivery }
      : { label: 'Entrega', value: project.estimatedDelivery },
    { label: 'Áreas', value: areaRange ?? 'Por anunciar' },
    { label: 'Dormitorios', value: bedrooms ?? 'Por anunciar' },
    { label: 'Unidades disponibles', value: availableUnits > 0 ? String(availableUnits) : 'Consultar' },
  ];

  return (
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-charcoal" aria-labelledby="proyecto-titulo">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <ProjectImage
          src={project.heroImage}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover motion-safe:animate-slow-zoom"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-charcoal/80 via-charcoal/30 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[80%] bg-gradient-to-t from-charcoal via-charcoal/75 to-transparent" />

      <div className="container-editorial relative z-10 pb-12 pt-36 lg:pb-16">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Ruta de navegación"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.6875rem] uppercase tracking-wide text-white/60">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
            </li>
            <li>
              <Link to="/proyectos" className="transition-colors hover:text-white">
                Proyectos
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
            </li>
            <li aria-current="page" className="text-white">
              {project.name}
            </li>
          </ol>
        </motion.nav>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <span className="inline-flex items-center gap-2 border border-white/30 px-3 py-1.5 font-sans text-[0.625rem] font-medium uppercase tracking-architectural text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze-light" aria-hidden="true" />
            {PROJECT_STATUS_LABELS[project.status]}
          </span>
          <span className="flex items-center gap-2 font-sans text-xs uppercase tracking-wide text-white/70">
            <MapPin className="h-3.5 w-3.5 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
            {project.location.city}
            {sector ? ` · ${sector}` : ''}
          </span>
          <span className="font-sans text-xs uppercase tracking-wide text-white/50">
            {PROJECT_CATEGORY_LABELS[project.category]}
          </span>
        </motion.div>

        <motion.h1
          id="proyecto-titulo"
          className="mt-6 font-display text-display-xl font-light text-white"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          {project.name}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-2xl font-display text-xl italic text-white/75 sm:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
        >
          {project.tagline}
        </motion.p>

        {/* Métricas clave */}
        <motion.div
          className="mt-14 border-t border-hairline-light pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease }}
        >
          <dl className="grid grid-cols-2 gap-y-8 font-sans lg:grid-cols-5">
            {metrics.map((metric) => (
              <div key={metric.label} className="pr-6">
                <dt className="text-eyebrow uppercase text-white/50">{metric.label}</dt>
                <dd className="mt-2 text-sm text-white sm:text-base">{metric.value}</dd>
              </div>
            ))}
            {underConstruction ? (
              <div className="col-span-2 lg:col-span-1">
                <dt className="flex items-baseline justify-between text-eyebrow uppercase text-white/50">
                  Avance de obra
                  <span className="font-display text-2xl normal-case tracking-normal text-white">{progress}%</span>
                </dt>
                <dd className="mt-3">
                  <div
                    className="h-px w-full bg-white/20"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Avance de obra"
                  >
                    <motion.div
                      className="h-px origin-left bg-bronze-light"
                      style={{ width: `${progress}%` }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.6, delay: 0.9, ease }}
                    />
                  </div>
                </dd>
              </div>
            ) : (
              <div className="col-span-2 lg:col-span-1">
                <dt className="text-eyebrow uppercase text-white/50">Estado</dt>
                <dd className="mt-2 flex items-center gap-2 text-sm text-white sm:text-base">
                  <CheckCircle2 className="h-4 w-4 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
                  Obra terminada
                </dd>
              </div>
            )}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <ProjectNotFound />;

  return <ProjectDetail project={project} />;
}

function ProjectDetail({ project }: { project: Project }) {
  const areaRange = getAreaRange(project);
  usePageMeta({
    title: `${project.name}: ${PROJECT_CATEGORY_LABELS[project.category].toLowerCase()} en ${project.location.city}`,
    description: `${project.name}: ${project.tagline}. ${PROJECT_STATUS_LABELS[project.status]}${
      areaRange ? `, ${areaRange}` : ''
    }. ${
      isUnderConstruction(project) ? `Entrega estimada: ${project.estimatedDelivery}.` : 'Obra terminada, entrega inmediata.'
    } Agende su visita con Constructora CATOVI.`,
    image: resolveImage(project.heroImage),
  });

  const sector = getSectorLabel(project);
  const whatsappHref = projectWhatsAppLink(project);
  const contactHref = `/contacto?proyecto=${encodeURIComponent(project.slug)}`;
  const { lat, lng } = project.location.coordinates;

  return (
    <>
      <ProjectHeader project={project} />

      <div className="relative">
        {/* Galería */}
        {project.gallery.length > 0 && (
          <section className="container-editorial pt-section" aria-labelledby="galeria-titulo">
            <Reveal className="mb-10 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="eyebrow">Galería</span>
                <h2 id="galeria-titulo" className="mt-6 font-display text-display-md font-light">
                  Recorra el proyecto
                </h2>
              </div>
              <p className="font-sans text-sm text-slate">
                {project.gallery.length} imágenes · Haga clic para ampliar
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ProjectGallery projectName={project.name} images={project.gallery} />
            </Reveal>
          </section>
        )}

        {/* Descripción */}
        <section className="container-editorial py-section" aria-labelledby="descripcion-titulo">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="eyebrow">El proyecto</span>
              <h2 id="descripcion-titulo" className="mt-6 font-display text-display-md font-light">
                Arquitectura pensada para <em className="italic text-bronze">vivir bien</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <p className="font-sans text-base leading-relaxed text-slate sm:text-lg">{project.description}</p>
              {project.highlights.length > 0 && (
                <ul className="mt-10 border-t border-hairline">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-4 border-b border-hairline py-4 font-sans text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </div>
        </section>

        {/* Plantas y tipologías */}
        <section className="border-y border-hairline bg-surface py-section" aria-labelledby="plantas-titulo">
          <div className="container-editorial">
            <Reveal className="mb-12 lg:mb-16">
              <span className="eyebrow">Plantas</span>
              <h2 id="plantas-titulo" className="mt-6 font-display text-display-md font-light">
                Tipologías disponibles
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <TypologySelector project={project} />
            </Reveal>
          </div>
        </section>

        {/* Amenidades y especificaciones */}
        <section className="container-editorial py-section" aria-label="Amenidades y especificaciones técnicas">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <span className="eyebrow">Amenidades</span>
              <h2 className="mt-6 font-display text-display-sm font-light">Espacios para compartir</h2>
              <ul className="mt-10 grid grid-cols-1 border-t border-hairline sm:grid-cols-2">
                {project.amenities.map((amenity, index) => (
                  <li
                    key={amenity}
                    className="flex items-baseline gap-4 border-b border-hairline py-4 font-sans text-sm text-charcoal sm:odd:pr-6 sm:even:pl-6"
                  >
                    <span className="font-display text-base text-bronze">{String(index + 1).padStart(2, '0')}</span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <span className="eyebrow">Especificaciones técnicas</span>
              <h2 className="mt-6 font-display text-display-sm font-light">Construido para perdurar</h2>
              <dl className="mt-10 border-t border-hairline">
                {project.technicalSpecs.map((spec) => (
                  <div key={spec.label} className="grid gap-1 border-b border-hairline py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="font-sans text-eyebrow uppercase text-slate sm:pt-0.5">{spec.label}</dt>
                    <dd className="font-sans text-sm leading-relaxed text-charcoal sm:col-span-2">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Ubicación y asesoría */}
        <section className="bg-limestone-dark py-section" aria-labelledby="ubicacion-titulo">
          <div className="container-editorial grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow">Ubicación</span>
              <h2 id="ubicacion-titulo" className="mt-6 font-display text-display-md font-light">
                {sector ?? project.location.city}
              </h2>
              <p className="mt-4 font-sans text-sm text-slate">
                {project.location.address} · {lat.toFixed(4)}, {lng.toFixed(4)}
              </p>

              <div className="mt-10 aspect-[4/3] overflow-hidden border border-hairline bg-surface sm:aspect-[16/10]">
                <iframe
                  src={project.location.googleMapsEmbedUrl}
                  title={`Mapa de ubicación de ${project.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full grayscale-[60%]"
                />
              </div>
              <a
                href={getGoogleMapsLink(project)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-wide text-charcoal"
              >
                <span className="link-underline">Abrir en Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </Reveal>

            {/* Tarjeta de asesoría comercial */}
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <aside className="bg-charcoal p-8 text-white sm:p-10 lg:sticky lg:top-28" aria-label="Asesoría comercial">
                <span className="eyebrow text-bronze-light">Asesoría comercial</span>
                <p className="mt-6 font-display text-3xl font-light leading-snug">
                  Agende una visita a <em className="italic text-bronze-light">{project.name}</em>
                </p>
                <p className="mt-4 font-sans text-sm leading-relaxed text-white/65">
                  {isUnderConstruction(project)
                    ? 'Un asesor le presentará las unidades disponibles, formas de pago y avance de obra.'
                    : 'Recorra la obra terminada y conozca de primera mano sus acabados, las unidades disponibles y las formas de pago.'}
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-bronze px-6 py-4 font-sans text-xs font-medium uppercase tracking-wide text-white transition-colors duration-400 ease-architectural hover:bg-bronze-light hover:text-charcoal"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp directo
                  </a>
                  <Link to={contactHref} className="btn-outline-light">
                    Agendar visita
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  {project.brochurePdfUrl && (
                    <a
                      href={project.brochurePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 px-6 py-3 font-sans text-xs font-medium uppercase tracking-wide text-white/70 transition-colors duration-400 hover:text-white"
                    >
                      <Download className="h-4 w-4" strokeWidth={1.5} />
                      Descargar brochure
                    </a>
                  )}
                </div>
                <div className="mt-8 space-y-1 border-t border-hairline-light pt-6 font-sans text-xs text-white/55">
                  <p>
                    <a href={buildPhoneLink()} className="transition-colors hover:text-white">
                      {company.contact.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${company.contact.emailSales}`} className="transition-colors hover:text-white">
                      {company.contact.emailSales}
                    </a>
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* Barra fija inferior en móvil y tablet */}
        <div className="sticky bottom-0 z-30 border-t border-hairline bg-limestone/95 backdrop-blur-md lg:hidden">
          <div className="container-editorial flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg leading-tight">{project.name}</p>
              <p className="font-sans text-[0.625rem] uppercase tracking-wide text-slate">
                {PROJECT_STATUS_LABELS[project.status]}
              </p>
            </div>
            <Link
              to={contactHref}
              className="inline-flex h-11 items-center justify-center border border-charcoal/30 px-4 font-sans text-[0.6875rem] font-medium uppercase tracking-wide text-charcoal"
            >
              Visita
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 bg-charcoal px-4 font-sans text-[0.6875rem] font-medium uppercase tracking-wide text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
