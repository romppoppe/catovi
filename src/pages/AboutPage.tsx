import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, ArrowUpRight, CalendarCheck, Compass, Layers, ShieldCheck } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import ValuesGrid from '../components/ui/ValuesGrid';
import ProjectImage from '../components/ui/ProjectImage';
import { WhatsAppIcon } from '../components/layout/WhatsAppFloat';
import { buildWhatsAppLink, company } from '../data/company';
import { getFeaturedProjects, projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

interface ExecutionStandard {
  title: string;
  description: string;
  points: string[];
  Icon: LucideIcon;
}

const EXECUTION_STANDARDS: ExecutionStandard[] = [
  {
    title: 'Planificación y diseño arquitectónico',
    description:
      'Cada proyecto nace de un estudio del terreno, su orientación y su entorno urbano para lograr espacios funcionales, luminosos y eficientes.',
    points: ['Estudio de suelo y entorno', 'Diseño contemporáneo y funcional', 'Optimización de áreas útiles'],
    Icon: Compass,
  },
  {
    title: 'Ingeniería estructural bajo Norma NEC',
    description:
      'Diseñamos y construimos estructuras sismorresistentes conforme a la Norma Ecuatoriana de la Construcción, con cálculo y supervisión profesional.',
    points: ['Hormigón armado sismorresistente', 'Cálculo estructural certificado', 'Control de calidad de materiales'],
    Icon: ShieldCheck,
  },
  {
    title: 'Selección de acabados y control de obra',
    description:
      'Seleccionamos materiales de primera línea y mantenemos fiscalización técnica permanente para asegurar que lo prometido sea lo construido.',
    points: ['Proveedores calificados', 'Fiscalización técnica continua', 'Bitácora técnica de obra'],
    Icon: Layers,
  },
  {
    title: 'Entrega puntual y posventa',
    description:
      'Entregamos cada unidad en el plazo comprometido, con acompañamiento en el proceso de escrituración y un servicio posventa cercano.',
    points: ['Cronogramas cumplidos', 'Acompañamiento en la entrega', 'Atención posventa'],
    Icon: CalendarCheck,
  },
];

const FOCUS_PILLARS = [
  {
    title: 'Alto estándar técnico',
    description: 'Ingeniería rigurosa, materiales certificados y supervisión profesional en cada etapa.',
  },
  {
    title: 'Diseño contemporáneo',
    description: 'Arquitectura limpia que aprovecha la luz, la ventilación y las vistas de Cuenca.',
  },
  {
    title: 'Accesibilidad financiera',
    description: 'Calidad constructiva con costos accesibles y formas de pago pensadas para cada familia.',
  },
];

export default function AboutPage() {
  const flagship = getFeaturedProjects()[0] ?? projects[0];
  // Fotografía real de Torres de Luca: sala y comedor con luz natural.
  const storyImage =
    flagship?.gallery.find((image) => image.url.endsWith('/dpto-tipo2-dormitorios.jpg')) ??
    flagship?.gallery.find((image) => image.type === 'interior') ??
    null;

  usePageMeta({
    title: 'Nosotros: misión, visión y valores',
    description:
      'Conozca Constructora CATOVI, empresa cuencana dedicada a brindar soluciones habitacionales con altos estándares de calidad: misión, visión, valores y proceso constructivo.',
  });

  return (
    <>
      {/* Cabecera editorial */}
      <section className="container-editorial pb-20 pt-40 lg:pb-28 lg:pt-48" aria-labelledby="nosotros-titulo">
        <Reveal>
          <span className="eyebrow">Identidad corporativa · {company.city}</span>
          <h1 id="nosotros-titulo" className="mt-8 max-w-5xl font-display text-display-lg font-light">
            Arquitectura con <em className="italic text-bronze">propósito</em> para Cuenca y el Austro del Ecuador
          </h1>
        </Reveal>
        <Reveal
          delay={0.15}
          className="mt-12 flex flex-col gap-8 border-t border-hairline pt-10 lg:flex-row lg:items-start lg:justify-between"
        >
          <div aria-hidden="true" className="h-px w-24 bg-bronze lg:mt-3" />
          <p className="max-w-2xl font-sans text-base leading-relaxed text-slate sm:text-lg">
            Creemos que un buen hogar es la base de una vida mejor. Por eso diseñamos y construimos viviendas que unen
            rigor técnico, arquitectura contemporánea y precios justos para las familias de {company.city}.
          </p>
        </Reveal>
      </section>

      {/* Historia y enfoque constructivo */}
      <section className="border-y border-hairline bg-surface py-section" aria-labelledby="historia-titulo">
        <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-16">
          {storyImage && (
            <Reveal className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-limestone-dark">
                  <ProjectImage
                    warmOverlay
                    src={storyImage.url}
                    alt={storyImage.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-sans text-xs text-slate-light">
                  {flagship?.name} · {storyImage.caption}
                </figcaption>
              </figure>
            </Reveal>
          )}

          <div className={storyImage ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-8'}>
            <Reveal>
              <span className="eyebrow">Nuestra historia</span>
              <h2 id="historia-titulo" className="mt-6 font-display text-display-md font-light">
                Una empresa joven con raíces cuencanas
              </h2>
              <p className="mt-8 font-display text-2xl font-light leading-snug text-charcoal">{company.aboutSummary}</p>
              <p className="mt-6 font-sans text-base leading-relaxed text-slate">
                Nuestro enfoque combina la planificación minuciosa de cada obra con un trato cercano y transparente.
                Acompañamos a cada familia desde la primera visita hasta la entrega de llaves, con la convicción de que
                la calidad constructiva no debe ser un privilegio.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-hairline">
              {FOCUS_PILLARS.map((pillar, index) => (
                <li key={pillar.title} className="border-b border-hairline">
                  <Reveal delay={index * 0.08} offset={16} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                    <span className="font-display text-xl text-bronze sm:col-span-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl sm:col-span-4">{pillar.title}</h3>
                    <p className="font-sans text-sm leading-relaxed text-slate sm:col-span-7">{pillar.description}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="container-editorial py-section" aria-label="Misión y visión">
        <div className="grid border border-hairline lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="relative flex h-full flex-col justify-between gap-16 bg-charcoal p-10 sm:p-14 lg:p-20">
              <div aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-bronze-light/60" />
              <span className="eyebrow text-bronze-light">Misión</span>
              <p className="font-display text-display-sm font-light leading-snug text-white">{company.mission}</p>
            </article>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <article className="relative flex h-full flex-col justify-between gap-16 bg-limestone p-10 sm:p-14 lg:p-20">
              <div aria-hidden="true" className="absolute left-0 top-0 hidden h-full w-px bg-hairline lg:block" />
              <span className="eyebrow">Visión</span>
              <p className="font-display text-display-sm font-light leading-snug text-charcoal">{company.vision}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Valores */}
      <section className="pb-section" aria-labelledby="valores-titulo">
        <div className="container-editorial">
          <Reveal className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Nuestros valores</span>
              <h2 id="valores-titulo" className="mt-6 font-display text-display-md font-light">
                Seis principios, una sola forma de construir
              </h2>
            </div>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-slate">
              Guían cada decisión: desde la elección de un proveedor hasta la forma en que respondemos a cada cliente.
            </p>
          </Reveal>
          <ValuesGrid values={company.values} hoverTone="surface" />
        </div>
      </section>

      {/* Estándares de ejecución */}
      <section className="bg-charcoal py-section text-white" aria-labelledby="estandares-titulo">
        <div className="container-editorial">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow text-bronze-light">Estándares de ejecución</span>
              <h2 id="estandares-titulo" className="mt-6 font-display text-display-md font-light text-white">
                Un proceso riguroso, de los <em className="italic text-bronze-light">planos</em> a las llaves
              </h2>
            </div>
            <p className="font-sans text-base leading-relaxed text-white/65 lg:col-span-5 lg:col-start-8 lg:self-end">
              Cuatro etapas controladas que garantizan que cada proyecto CATOVI se construya con la calidad y en el
              plazo que comprometemos.
            </p>
          </Reveal>

          <ol className="mt-16 grid border-t border-hairline-light md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {EXECUTION_STANDARDS.map(({ title, description, points, Icon }, index) => (
              <li
                key={title}
                className={`border-b border-hairline-light py-10 md:px-8 lg:border-b-0 ${
                  index % 2 === 1 ? 'md:border-l' : ''
                } ${index > 0 ? 'lg:border-l' : ''} ${index === 0 ? 'md:pl-0' : ''}`}
              >
                <Reveal delay={index * 0.1} offset={20}>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[0.6875rem] uppercase tracking-architectural text-bronze-light">
                      Etapa {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon className="h-6 w-6 text-white/50" strokeWidth={1.25} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-display text-2xl leading-tight text-white">{title}</h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-white/60">{description}</p>
                  <ul className="mt-6 space-y-2">
                    {points.map((point) => (
                      <li key={point} className="flex items-center gap-3 font-sans text-xs text-white/75">
                        <span aria-hidden="true" className="h-px w-4 bg-bronze-light" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cierre */}
      <section className="container-editorial py-section" aria-labelledby="cierre-titulo">
        <Reveal className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">Conózcanos en persona</span>
            <h2 id="cierre-titulo" className="mt-6 font-display text-display-md font-light">
              La mejor forma de conocer CATOVI es <em className="italic text-bronze">recorrer Torres de Luca</em>
            </h2>
          </div>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Link to="/proyectos" className="btn-primary">
              Ver proyectos
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link to="/contacto" className="btn-outline">
              Agendar asesoría
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-wide text-slate transition-colors hover:text-charcoal"
          >
            <WhatsAppIcon className="h-4 w-4 text-bronze" />
            <span className="link-underline">O escríbanos directamente por WhatsApp</span>
          </a>
        </Reveal>
      </section>
    </>
  );
}
