import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bath, BedDouble, Car, Check, Maximize, Ruler } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';
import { WhatsAppIcon } from '../layout/WhatsAppFloat';
import { buildWhatsAppLink } from '../../data/company';
import { formatAreaM2, formatPriceUsd, formatTypologyArea } from '../../data/projects';

interface TypologySelectorProps {
  project: Project;
}

/** Etiqueta corta para la pestaña: "Departamento 2 Dormitorios" → "2 Dormitorios". */
function shortName(name: string): string {
  return name.replace(/^Departamento\s+/i, '').split(' - ')[0] ?? name;
}

function bedroomsText(value: number): string {
  return `${value} ${value === 1 ? 'dormitorio' : 'dormitorios'}`;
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
    `Hola, CATOVI. Me interesa cotizar la tipología ${active.name} (${formatTypologyArea(active)}) del proyecto ${project.name}. ¿Me podrían enviar precio y disponibilidad?`,
  );
  const contactHref = `/contacto?proyecto=${encodeURIComponent(project.slug)}&tipologia=${encodeURIComponent(active.id)}`;

  // Solo se muestran los datos confirmados de cada tipología.
  const metrics: { label: string; value: string; Icon: LucideIcon }[] = [
    { label: active.areaOptionsM2 ? 'Áreas' : 'Área total', value: formatTypologyArea(active), Icon: Maximize },
  ];
  if (active.areaCoveredM2 !== undefined) {
    metrics.push({ label: 'Área cubierta', value: formatAreaM2(active.areaCoveredM2), Icon: Ruler });
  }
  if (active.bedrooms !== undefined) {
    metrics.push({ label: 'Dormitorios', value: String(active.bedrooms), Icon: BedDouble });
  }
  if (active.bathroomsLabel) {
    metrics.push({ label: 'Baños', value: active.bathroomsLabel, Icon: Bath });
  }
  if (active.parkingSpaces !== undefined) {
    metrics.push({ label: 'Parqueaderos', value: String(active.parkingSpaces), Icon: Car });
  }
  const isAmbientPhoto = active.imageKind === 'ambiente';

  return (
    <div>
      {/* Pestañas */}
      <div
        role="tablist"
        aria-label="Tipologías de departamento"
        className="flex gap-2 overflow-x-auto border-b border-hairline"
      >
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
                {typology.bedrooms !== undefined ? `${bedroomsText(typology.bedrooms)} · ` : ''}
                {formatTypologyArea(typology)}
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
          {/* Plano o fotografía referencial de ambiente */}
          <figure className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
              <ProjectImage
                colorGrade={isAmbientPhoto ? 'editorial' : 'raw'}
                src={active.floorplanImage}
                alt={
                  isAmbientPhoto
                    ? `Fotografía referencial de ambiente: ${active.name} en ${project.name}`
                    : `Plano arquitectónico: ${active.name}`
                }
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-sans text-xs text-slate-light">
              {isAmbientPhoto
                ? 'Fotografía referencial de ambiente. Las medidas y distribución varían según el piso y la ubicación de la unidad.'
                : 'Plano referencial. Las medidas y distribución pueden variar según el piso y la ubicación de la unidad.'}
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
                <dt className="font-sans text-eyebrow uppercase text-slate">Disponibilidad</dt>
                <dd className="mt-2 font-display text-2xl text-charcoal">
                  {active.availableUnits === undefined
                    ? 'Consultar'
                    : active.availableUnits > 0
                      ? `${active.availableUnits} unid.`
                      : 'Agotado'}
                </dd>
              </div>
            </dl>

            {active.composition && active.composition.length > 0 && (
              <div className="mt-8">
                <p className="font-sans text-eyebrow uppercase text-slate">Incluye</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-sans text-sm text-charcoal">
                  {active.composition.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {active.note && <p className="mt-6 font-sans text-sm leading-relaxed text-slate">{active.note}</p>}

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
