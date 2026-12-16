import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectImage from '../ui/ProjectImage';
import {
  getAvailableUnits,
  getFeaturedProjects,
  getProjectBySlug,
  isUnderConstruction,
  PROJECT_STATUS_LABELS,
  projects,
} from '../../data/projects';

const FLAGSHIP_SLUG = 'torres-de-luca';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease },
});

export default function HeroSection() {
  const project = getProjectBySlug(FLAGSHIP_SLUG) ?? getFeaturedProjects()[0] ?? projects[0];

  if (!project) return null;

  const underConstruction = isUnderConstruction(project);
  const availableUnits = getAvailableUnits(project);

  return (
    <section
      className="relative flex min-h-screen items-end overflow-hidden bg-charcoal"
      aria-labelledby="hero-titulo"
    >
      {/* Fotografía con zoom sutil */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <ProjectImage
          src={project.heroImage}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover motion-safe:animate-slow-zoom"
        />
      </div>

      {/* Degradados superior (Navbar) e inferior (texto editorial) */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-charcoal/80 via-charcoal/30 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/15" />

      <div className="container-editorial relative z-10 pb-28 pt-40 lg:pb-32">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div {...fadeUp(0.2)} className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="eyebrow text-bronze-light">Cuenca · Ecuador</span>
              <span className="border border-white/30 px-3 py-1.5 font-sans text-[0.625rem] font-medium uppercase tracking-architectural text-white/85">
                {PROJECT_STATUS_LABELS[project.status]}
              </span>
            </motion.div>

            <motion.h1
              id="hero-titulo"
              {...fadeUp(0.35)}
              className="mt-8 font-display text-display-xl font-light text-white"
            >
              {project.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.5)}
              className="mt-8 max-w-xl font-sans text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Arquitectura residencial contemporánea concebida para la luz natural, la calma y la vida en familia, con
              el rigor constructivo que Cuenca merece.
            </motion.p>

            <motion.div {...fadeUp(0.65)} className="mt-12 flex flex-col gap-4 sm:flex-row">
              <Link
                to={`/proyectos/${project.slug}`}
                className="inline-flex items-center justify-center gap-3 bg-white px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide text-charcoal transition-colors duration-400 ease-architectural hover:bg-bronze hover:text-white"
              >
                Ver proyecto
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link to="/contacto" className="btn-outline-light">
                Agendar asesoría
              </Link>
            </motion.div>
          </div>

          {/* Ficha breve del proyecto */}
          <motion.dl
            {...fadeUp(0.8)}
            className="hidden border-l border-hairline-light pl-8 font-sans lg:col-span-3 lg:col-start-10 lg:block"
          >
            {underConstruction ? (
              <>
                <div>
                  <dt className="text-eyebrow uppercase text-white/50">Avance de obra</dt>
                  <dd className="mt-2 font-display text-4xl font-light text-white">{project.completionPercentage}%</dd>
                </div>
                <div className="mt-8">
                  <dt className="text-eyebrow uppercase text-white/50">Entrega estimada</dt>
                  <dd className="mt-2 text-sm text-white/85">{project.estimatedDelivery}</dd>
                </div>
              </>
            ) : (
              <>
                <div>
                  <dt className="text-eyebrow uppercase text-white/50">Unidades disponibles</dt>
                  <dd className="mt-2 font-display text-4xl font-light text-white">
                    {availableUnits > 0 ? availableUnits : 'Consultar'}
                  </dd>
                </div>
                <div className="mt-8">
                  <dt className="text-eyebrow uppercase text-white/50">Estado</dt>
                  <dd className="mt-2 text-sm text-white/85">Obra terminada · {PROJECT_STATUS_LABELS[project.status]}</dd>
                </div>
              </>
            )}
            <div className="mt-8">
              <dt className="text-eyebrow uppercase text-white/50">Tipologías</dt>
              <dd className="mt-2 text-sm text-white/85">
                {Array.from(new Set(project.typologies.map((typology) => typology.bedrooms)))
                  .sort((a, b) => a - b)
                  .join(', ')
                  .replace(/, (\d+)$/, ' y $1')}{' '}
                dormitorios
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>

      {/* Indicador de desplazamiento */}
      <motion.a
        href="#pilares"
        aria-label="Desplazarse al contenido"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:flex flex-col items-center gap-3 text-white/60 transition-colors duration-400 hover:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="font-sans text-[0.5625rem] uppercase tracking-architectural">Descubrir</span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-bronze-light motion-safe:animate-scroll-cue" />
        </span>
      </motion.a>
    </section>
  );
}
