import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import ValuesGrid from '../ui/ValuesGrid';
import { company } from '../../data/company';

export default function PhilosophySection() {
  return (
    <section className="bg-surface py-section" aria-labelledby="filosofia-titulo">
      <div className="container-editorial">
        {/* Presentación */}
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Nuestra esencia</span>
            <h2 id="filosofia-titulo" className="mt-6 font-display text-display-lg font-light">
              Construimos con <em className="italic text-bronze">identidad</em> cuencana
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="font-display text-2xl font-light leading-snug text-charcoal sm:text-3xl">
              {company.aboutSummary}
            </p>
            <Link
              to="/nosotros"
              className="group mt-10 inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-wide text-charcoal"
            >
              <span className="link-underline">Conocer CATOVI</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-400 ease-architectural group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </Reveal>
        </div>

        {/* Misión y Visión */}
        <div className="mt-20 grid lg:mt-28 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col justify-between gap-16 bg-charcoal p-10 sm:p-14 lg:p-16">
              <span className="eyebrow text-bronze-light">Misión</span>
              <p className="font-display text-2xl font-light leading-snug text-white sm:text-3xl">{company.mission}</p>
            </article>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <article className="flex h-full flex-col justify-between gap-16 border border-hairline bg-limestone p-10 sm:p-14 lg:border-l-0 lg:p-16">
              <span className="eyebrow">Visión</span>
              <p className="font-display text-2xl font-light leading-snug text-charcoal sm:text-3xl">{company.vision}</p>
            </article>
          </Reveal>
        </div>

        {/* Valores */}
        <div className="mt-24 lg:mt-32">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Valores</span>
              <h3 className="mt-6 font-display text-display-sm font-light">Los principios que sostienen cada obra</h3>
            </div>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-slate">
              Seis convicciones que guían nuestras decisiones, desde el primer trazo hasta la entrega de llaves.
            </p>
          </Reveal>

          <div className="mt-14">
            <ValuesGrid values={company.values} hoverTone="limestone" />
          </div>
        </div>
      </div>
    </section>
  );
}
