import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';
import Reveal from '../ui/Reveal';
import {
  getAreaRange,
  getAvailableUnits,
  getBedroomsLabel,
  getFeaturedProjects,
  getSectorLabel,
  isUnderConstruction,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
  projects,
} from '../../data/projects';

function StatusBadge({ project }: { project: Project }) {
  return (
    <span className="inline-flex items-center gap-2 bg-charcoal/85 px-4 py-2 font-sans text-[0.625rem] font-medium uppercase tracking-architectural text-white backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-bronze-light" aria-hidden="true" />
      {PROJECT_STATUS_LABELS[project.status]}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div>
      <div className="flex items-baseline justify-between font-sans">
        <span className="text-eyebrow uppercase text-slate">Avance de obra</span>
        <span className="font-display text-2xl text-charcoal">{clamped}%</span>
      </div>
      <div
        className="mt-3 h-px w-full bg-charcoal/15"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Avance de obra"
      >
        <motion.div
          className="h-px origin-left bg-bronze"
          style={{ width: `${clamped}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
    </div>
  );
}

/** Sello para obras terminadas: reemplaza la barra de avance. */
function FinishedStatus({ project }: { project: Project }) {
  const availableUnits = getAvailableUnits(project);
  return (
    <div className="flex items-center justify-between gap-6 border-b border-hairline pb-4 font-sans">
      <span className="flex items-center gap-3 text-eyebrow uppercase text-slate">
        <CheckCircle2 className="h-4 w-4 text-bronze" strokeWidth={1.5} aria-hidden="true" />
        Obra terminada
      </span>
      <span className="text-sm text-charcoal">
        {availableUnits > 0 ? `${availableUnits} unidades disponibles` : 'Consulte disponibilidad'}
      </span>
    </div>
  );
}

/** Presentación editorial asimétrica para el proyecto principal. */
function FlagshipProject({ project }: { project: Project }) {
  const areaRange = getAreaRange(project);
  const bedrooms = getBedroomsLabel(project);
  const keyAmenities = project.amenities.slice(0, 6);

  return (
    <article className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-7">
        <Link
          to={`/proyectos/${project.slug}`}
          className="group relative block aspect-[4/5] overflow-hidden bg-limestone-dark sm:aspect-[4/3] lg:aspect-[5/6]"
          aria-label={`Ver el proyecto ${project.name}`}
        >
          <ProjectImage
            src={project.heroImage}
            alt={`Render arquitectónico de ${project.name}`}
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-charcoal/0 transition-colors duration-900 ease-architectural group-hover:bg-charcoal/15"
          />
          <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
            <StatusBadge project={project} />
          </div>
          <span className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center bg-white text-charcoal transition-colors duration-400 ease-architectural group-hover:bg-bronze group-hover:text-white sm:bottom-8 sm:right-8">
            <ArrowUpRight className="h-5 w-5" strokeWidth={1.25} />
          </span>
        </Link>
      </Reveal>

      <div className="flex flex-col justify-end lg:col-span-5 lg:pb-6">
        <Reveal delay={0.1}>
          <p className="flex items-center gap-2 font-sans text-xs uppercase tracking-wide text-slate">
            <MapPin className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
            {project.location.city}
            {getSectorLabel(project) ? ` · ${getSectorLabel(project)}` : ''}
          </p>
          <h3 className="mt-5 font-display text-display-md font-light">{project.name}</h3>
          <p className="mt-4 font-display text-xl italic text-slate">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-10 grid grid-cols-2 border-y border-hairline font-sans">
            <div className="border-r border-hairline py-6 pr-6">
              <dt className="text-eyebrow uppercase text-slate">Áreas</dt>
              <dd className="mt-2 text-base text-charcoal">{areaRange ?? 'Por anunciar'}</dd>
            </div>
            <div className="py-6 pl-6">
              <dt className="text-eyebrow uppercase text-slate">Dormitorios</dt>
              <dd className="mt-2 text-base text-charcoal">{bedrooms ?? 'Por anunciar'}</dd>
            </div>
            <div className="border-r border-t border-hairline py-6 pr-6">
              <dt className="text-eyebrow uppercase text-slate">Tipo</dt>
              <dd className="mt-2 text-base text-charcoal">{PROJECT_CATEGORY_LABELS[project.category]}</dd>
            </div>
            <div className="border-t border-hairline py-6 pl-6">
              <dt className="text-eyebrow uppercase text-slate">Entrega</dt>
              <dd className="mt-2 text-base text-charcoal">{project.estimatedDelivery}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.3} className="mt-10">
          {isUnderConstruction(project) ? (
            <ProgressBar value={project.completionPercentage} />
          ) : (
            <FinishedStatus project={project} />
          )}
        </Reveal>

        {keyAmenities.length > 0 && (
          <Reveal delay={0.35} className="mt-10">
            <p className="text-eyebrow font-sans uppercase text-slate">Amenidades destacadas</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {keyAmenities.map((amenity) => (
                <li
                  key={amenity}
                  className="border border-hairline bg-surface px-3 py-1.5 font-sans text-xs text-charcoal"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={0.4} className="mt-12">
          <Link to={`/proyectos/${project.slug}`} className="btn-primary w-full sm:w-auto">
            Descubrir {project.name}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

/** Tarjeta compacta para el resto del portafolio. */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const areaRange = getAreaRange(project);

  return (
    <Reveal delay={index * 0.1}>
      <Link to={`/proyectos/${project.slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden bg-limestone-dark">
          <ProjectImage
            src={project.heroImage}
            alt={`Render arquitectónico de ${project.name}`}
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-105"
          />
          <div className="absolute left-5 top-5">
            <StatusBadge project={project} />
          </div>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl font-light transition-colors duration-400 group-hover:text-bronze">
              {project.name}
            </h3>
            <p className="mt-2 font-sans text-xs uppercase tracking-wide text-slate">
              {project.location.city}
              {areaRange ? ` · ${areaRange}` : ''}
            </p>
          </div>
          <ArrowUpRight
            className="mt-2 h-5 w-5 shrink-0 text-charcoal transition-transform duration-400 ease-architectural group-hover:-translate-y-1 group-hover:translate-x-1"
            strokeWidth={1.25}
          />
        </div>
      </Link>
    </Reveal>
  );
}

export default function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();
  const ordered = featured.length > 0 ? featured : projects;
  const [flagship, ...rest] = ordered;

  if (!flagship) return null;

  return (
    <section className="py-section" aria-labelledby="proyectos-titulo">
      <div className="container-editorial">
        <div className="mb-16 flex flex-col gap-8 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <span className="eyebrow">Portafolio CATOVI</span>
            <h2 id="proyectos-titulo" className="mt-6 max-w-3xl font-display text-display-lg font-light">
              Obras terminadas, listas para <em className="italic text-bronze">habitar</em> en Cuenca
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/proyectos"
              className="group inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-wide text-charcoal"
            >
              <span className="link-underline">Ver todos los proyectos</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-400 ease-architectural group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </Reveal>
        </div>

        <FlagshipProject project={flagship} />

        {rest.length > 0 && (
          <div className="mt-24 grid gap-16 border-t border-hairline pt-24 md:grid-cols-2 lg:mt-32 lg:pt-32">
            {rest.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

        <Reveal className="mt-20 flex justify-center lg:mt-28">
          <Link to="/proyectos" className="btn-outline">
            Explorar el portafolio
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
