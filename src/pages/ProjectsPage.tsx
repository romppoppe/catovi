import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectStatus } from '../types';
import ProjectCard from '../components/projects/ProjectCard';
import Reveal from '../components/ui/Reveal';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterValue = 'todos' | 'en-planos' | 'en-construccion' | 'entregados';

interface FilterOption {
  value: FilterValue;
  label: string;
  /** Estados que incluye el filtro (vacío = todos). */
  statuses: ProjectStatus[];
}

const FILTERS: FilterOption[] = [
  { value: 'todos', label: 'Todos', statuses: [] },
  { value: 'en-planos', label: 'En planos', statuses: ['en-planos'] },
  { value: 'en-construccion', label: 'En construcción', statuses: ['en-construccion'] },
  // "Entregados" agrupa obras terminadas y unidades de entrega inmediata.
  // Los filtros sin proyectos (p. ej. "En construcción") no se muestran.
  { value: 'entregados', label: 'Entregados', statuses: ['entregado', 'entrega-inmediata'] },
];

function isFilterValue(value: string | null): value is FilterValue {
  return FILTERS.some((filter) => filter.value === value);
}

function filterProjects(filter: FilterOption) {
  // Los proyectos con información pendiente solo aparecen en "Todos" (su estado aún no se publica).
  return filter.statuses.length === 0
    ? projects
    : projects.filter((project) => !project.detailsPending && filter.statuses.includes(project.status));
}

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const counts = useMemo(
    () =>
      FILTERS.reduce<Record<FilterValue, number>>(
        (acc, filter) => ({ ...acc, [filter.value]: filterProjects(filter).length }),
        { todos: 0, 'en-planos': 0, 'en-construccion': 0, entregados: 0 },
      ),
    [],
  );

  // Solo se muestran los filtros que tienen proyectos: sin pestañas ni estados vacíos.
  const availableFilters = FILTERS.filter((filter) => filter.value === 'todos' || counts[filter.value] > 0);

  const rawFilter = searchParams.get('estado');
  const activeValue: FilterValue =
    isFilterValue(rawFilter) && availableFilters.some((filter) => filter.value === rawFilter) ? rawFilter : 'todos';
  const activeFilter = availableFilters.find((filter) => filter.value === activeValue) ?? FILTERS[0];

  const visibleProjects = useMemo(() => filterProjects(activeFilter), [activeFilter]);

  usePageMeta({
    title: 'Proyectos inmobiliarios en Cuenca',
    description:
      'Portafolio de Constructora CATOVI en Cuenca: Torres de Luca, departamentos de 1, 2 y 3 dormitorios con entrega inmediata, y Portales del Río.',
  });

  const selectFilter = (value: FilterValue) => {
    if (value === 'todos') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ estado: value }, { replace: true });
    }
  };

  return (
    <>
      {/* Encabezado editorial */}
      <section className="container-editorial pb-16 pt-40 lg:pb-24 lg:pt-48" aria-labelledby="proyectos-titulo">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Portafolio entregado</span>
            <h1 id="proyectos-titulo" className="mt-6 font-display text-display-lg font-light">
              Obras que ya forman parte de <em className="italic text-bronze">Cuenca</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="font-sans text-base leading-relaxed text-slate">
              Cada obra de CATOVI se concibe para integrarse a la ciudad con arquitectura contemporánea, ingeniería
              rigurosa y espacios pensados para la vida cotidiana. Torres de Luca, nuestra obra insignia, ya está
              terminada y cuenta con departamentos disponibles para entrega inmediata. Conozca también Portales del
              Río.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filtros */}
      <div className="sticky top-[74px] z-20 border-y border-hairline bg-limestone/95 backdrop-blur-md">
        <div className="container-editorial">
          <div role="tablist" aria-label="Filtrar proyectos por estado" className="-mb-px flex gap-8 overflow-x-auto">
            {availableFilters.map((filter) => {
              const isActive = filter.value === activeValue;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="catalogo-proyectos"
                  onClick={() => selectFilter(filter.value)}
                  className={`relative flex shrink-0 items-center gap-2 py-5 font-sans text-xs font-medium uppercase tracking-wide transition-colors duration-400 ${
                    isActive ? 'text-charcoal' : 'text-slate-light hover:text-charcoal'
                  }`}
                >
                  {filter.label}
                  <span
                    className={`min-w-[1.5rem] px-1.5 py-0.5 text-center text-[0.625rem] transition-colors duration-400 ${
                      isActive ? 'bg-charcoal text-white' : 'bg-limestone-dark text-slate'
                    }`}
                  >
                    {counts[filter.value]}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="filtro-activo"
                      className="absolute inset-x-0 bottom-0 h-px bg-bronze"
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Catálogo */}
      <section id="catalogo-proyectos" role="tabpanel" className="container-editorial py-16 lg:py-24" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.ul
            key={activeValue}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {visibleProjects.map((project, index) => (
              <li key={project.id}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </section>

      {/* Cierre */}
      <section className="border-t border-hairline">
        <Reveal className="container-editorial flex flex-col gap-8 py-20 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <p className="max-w-2xl font-display text-display-sm font-light">
            ¿Busca un proyecto a la medida de su familia? <em className="italic text-bronze">Conversemos.</em>
          </p>
          <Link to="/contacto" className="btn-outline shrink-0">
            Agendar asesoría
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
