import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bath, BedDouble, Car, Maximize, Ruler } from 'lucide-react';
import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';
import { WhatsAppIcon } from '../layout/WhatsAppFloat';
import { buildWhatsAppLink } from '../../data/company';
import { formatAreaM2, formatPriceUsd } from '../../data/projects';

interface TypologySelectorProps {
  project: Project;
}

/** Etiqueta corta para la pestaña: "Tipo A - 1 Dormitorio" → "Tipo A". */
function shortName(name: string): string {
  return name.replace(/^Departamento\s+/i, '').split(' - ')[0] ?? name;
}

export default function TypologySelector({ project }: TypologySelectorProps) {
  const [activeId, setActiveId] = useState(project.typologies[0]?.id ?? '');
  const active = project.typologies.find((typology) => typology.id === activeId) ?? project.typologies[0];

  if (!active) {
    return (
      <p className="border border-hairline bg-surface p-8 font-sans text-sm text-slate">
        Consulte con un asesor las tipologías disponibles en este proyecto.
      </p>
    );
  }

  const whatsappHref = buildWhatsAppLink(
    `Hola, CATOVI. Me interesa cotizar el ${active.name} (${formatAreaM2(active.areaTotalM2)}) del proyecto ${project.name}. ¿Me podrían enviar precio y disponibilidad?`,
  );
  const contactHref = `/contacto?proyecto=${encodeURIComponent(project.slug)}&tipologia=${encodeURIComponent(active.id)}`;

  const metrics = [
    { label: 'Área total', value: formatAreaM2(active.areaTotalM2), Icon: Maximize },
    { label: 'Área cubierta', value: formatAreaM2(active.areaCoveredM2), Icon: Ruler },
    { label: 'Dormitorios', value: String(active.bedrooms), Icon: BedDouble },
    { label: 'Baños', value: String(active.bathrooms), Icon: Bath },
    { label: 'Parqueaderos', value: String(active.parkingSpaces), Icon: Car },
  ];

  return (
    <div>
      {/* Pestañas */}
      <div role="tablist" aria-label="Tipologías de departamento" className="flex gap-2 overflow-x-auto border-b border-hairline">
        {project.typologies.map((typology) => {
          const isActive = typology.id === active.id;
          return (
            <button
              key={typology.id}
              type="button"
              role="tab"
              id={`tab-${typology.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${typology.id}`}
              onClick={() => setActiveId(typology.id)}
              className={`relative shrink-0 px-5 pb-4 pt-2 text-left transition-colors duration-400 ${
                isActive ? 'text-charcoal' : 'text-slate-light hover:text-charcoal'
              }`}
            >
              <span className="block font-display text-2xl">{shortName(typology.name)}</span>
              <span className="block font-sans text-[0.6875rem] uppercase tracking-wide">
                {typology.bedrooms} {typology.bedrooms === 1 ? 'dormitorio' : 'dormitorios'} · {formatAreaM2(typology.areaTotalM2)}
              </span>
              {isActive && (
                <motion.span
                  layoutId={`tipologia-activa-${project.slug}`}
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-bronze"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Plano */}
          <figure className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
              <ProjectImage
                src={active.floorplanImage}
                alt={`Plano arquitectónico del ${active.name}`}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-sans text-xs text-slate-light">
              Plano referencial. Las medidas y distribución pueden variar según el piso y la ubicación de la unidad.
            </figcaption>
          </figure>

          {/* Ficha */}
          <div className="flex flex-col lg:col-span-5">
            <h3 className="font-display text-display-sm font-light">{active.name}</h3>

            <dl className="mt-8 grid grid-cols-2 border-l border-t border-hairline">
              {metrics.map(({ label, value, Icon }) => (
                <div key={label} className="border-b border-r border-hairline p-5">
                  <dt className="flex items-center gap-2 font-sans text-eyebrow uppercase text-slate">
                    <Icon className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-charcoal">{value}</dd>
                </div>
              ))}
              <div className="border-b border-r border-hairline p-5">
                <dt className="font-sans text-eyebrow uppercase text-slate">Disponibles</dt>
                <dd className="mt-2 font-display text-2xl text-charcoal">
                  {active.availableUnits > 0 ? `${active.availableUnits} unid.` : 'Agotado'}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex items-baseline justify-between border-b border-hairline pb-6">
              <span className="font-sans text-eyebrow uppercase text-slate">
                {active.priceFromUsd === undefined ? 'Precio' : 'Desde'}
              </span>
              <span className="font-display text-3xl text-charcoal">{formatPriceUsd(active.priceFromUsd)}</span>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-bronze px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide text-white transition-colors duration-400 ease-architectural hover:bg-charcoal"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
              <Link to={contactHref} className="btn-outline">
                Solicitar cotización formal
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
