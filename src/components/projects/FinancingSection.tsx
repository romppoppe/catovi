import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types';
import Reveal from '../ui/Reveal';

/**
 * Entidades con las que CATOVI acompaña la gestión del crédito hipotecario.
 * No se publican tasas, montos ni plazos: dependen de la evaluación de cada
 * entidad y de la normativa vigente al momento de la solicitud.
 */
const FINANCING_ENTITIES = [
  {
    name: 'BIESS',
    detail: 'Individual o Solidario',
    description: 'Crédito hipotecario para afiliados, de forma individual o solidaria con su cónyuge o conviviente.',
  },
  {
    name: 'Banco Pichincha',
    detail: 'Banca privada',
    description: 'Crédito hipotecario para compra de vivienda terminada.',
  },
  {
    name: 'Mutualista Azuay',
    detail: 'Mutualista',
    description: 'Financiamiento de vivienda con una entidad cuencana especializada.',
  },
  {
    name: 'Cooperativa JEP',
    detail: 'Cooperativa',
    description: 'Crédito de vivienda para socios de la cooperativa.',
  },
] as const;

export default function FinancingSection({ project }: { project: Project }) {
  return (
    <section className="border-t border-hairline bg-surface py-section" aria-labelledby="financiamiento-titulo">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Financiamiento hipotecario</span>
            <h2 id="financiamiento-titulo" className="mt-6 font-display text-display-md font-light">
              Le acompañamos en su <em className="italic text-bronze">crédito</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="font-sans text-base leading-relaxed text-slate sm:text-lg">
              CATOVI Constructora le asesora y acompaña sin costo en la gestión de su crédito hipotecario, y prepara
              tablas de amortización personalizadas para que compare opciones con claridad.
            </p>
            <p className="mt-6 font-sans text-sm leading-relaxed text-slate-light">
              Montos, plazos y tasas están sujetos a la evaluación de cada entidad financiera y a la normativa vigente
              al momento de la solicitud.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ul className="mt-14 grid border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {FINANCING_ENTITIES.map((entity) => (
              <li key={entity.name} className="flex flex-col border-b border-r border-hairline bg-limestone p-7 sm:p-8">
                <span className="font-sans text-eyebrow uppercase text-bronze">{entity.detail}</span>
                <h3 className="mt-4 font-display text-2xl font-light text-charcoal">{entity.name}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-slate">{entity.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="mt-12">
          <Link to={`/contacto?proyecto=${encodeURIComponent(project.slug)}`} className="btn-primary">
            Solicitar tabla de financiamiento
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
