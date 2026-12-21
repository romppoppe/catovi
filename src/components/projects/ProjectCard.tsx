import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';
import ProjectWordmark from './ProjectWordmark';
import ProjectPhotoPlaceholder from './ProjectPhotoPlaceholder';
import {
  getAreaRange,
  getCoverImage,
  getSectorLabel,
  getStatusLabel,
  getTypologySummary,
  hasProjectPhotos,
  isDetailsPending,
  isUnderConstruction,
  PENDING_DETAILS_MESSAGE,
} from '../../data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const areaRange = getAreaRange(project);
  const typologySummary = getTypologySummary(project);
  const sector = getSectorLabel(project);
  const progress = Math.min(100, Math.max(0, project.completionPercentage));
  const pending = isDetailsPending(project);

  return (
    <article className="group h-full">
      <Link
        to={`/proyectos/${project.slug}`}
        className="flex h-full flex-col bg-surface transition-shadow duration-600 ease-architectural hover:shadow-architectural"
        aria-label={`Ver la ficha del proyecto ${project.name}`}
      >
        {/* Imagen */}
        <div className="relative aspect-[4/3] overflow-hidden bg-limestone-dark">
          {hasProjectPhotos(project) ? (
            <ProjectImage
              warmOverlay
              src={getCoverImage(project)}
              alt={`Fachada de ${project.name}`}
              style={{ objectPosition: project.coverObjectPosition }}
              className="h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-105"
            />
          ) : (
            <ProjectPhotoPlaceholder project={project} size="compact" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-100"
          />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 bg-charcoal/85 px-4 py-2 font-sans text-[0.625rem] font-medium uppercase tracking-architectural text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze-light" aria-hidden="true" />
            {getStatusLabel(project)}
          </span>
        </div>

        {/* Contenido */}
        <div className="flex flex-1 flex-col p-7 sm:p-8">
          <p className="flex items-center gap-2 font-sans text-[0.6875rem] uppercase tracking-wide text-slate">
            <MapPin className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
            {project.location.city}
            {sector ? ` · ${sector}` : ''}
          </p>

          <div className="mt-4 flex items-start justify-between gap-6">
            <h3 className="font-display text-3xl font-light leading-tight transition-colors duration-400 group-hover:text-bronze sm:text-4xl">
              <ProjectWordmark name={project.name} />
            </h3>
            <ArrowUpRight
              className="mt-2 h-5 w-5 shrink-0 text-charcoal transition-transform duration-400 ease-architectural group-hover:-translate-y-1 group-hover:translate-x-1"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 font-display text-lg italic text-slate">{project.tagline}</p>

          <div className="mt-auto pt-8">
            {pending ? (
              <div className="border-t border-hairline pt-6 font-sans">
                <p className="text-sm leading-relaxed text-slate">{PENDING_DETAILS_MESSAGE}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-wide text-charcoal transition-colors duration-400 group-hover:text-bronze">
                  Solicitar asesoría
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            ) : (
              <dl className="grid grid-cols-2 border-t border-hairline pt-6 font-sans">
                <div className="pr-4">
                  <dt className="text-eyebrow uppercase text-slate">Áreas</dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{areaRange ?? 'Por anunciar'}</dd>
                </div>
                <div className="border-l border-hairline pl-4">
                  <dt className="text-eyebrow uppercase text-slate">Tipologías</dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{typologySummary ?? 'Por anunciar'}</dd>
                </div>
              </dl>
            )}

            {isUnderConstruction(project) && (
              <div className="mt-6">
                <div className="flex items-baseline justify-between font-sans">
                  <span className="text-eyebrow uppercase text-slate">Avance de obra</span>
                  <span className="text-sm text-charcoal">{progress}%</span>
                </div>
                <div
                  className="mt-2 h-px w-full bg-charcoal/15"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Avance de obra de ${project.name}`}
                >
                  <div className="h-px bg-bronze" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
