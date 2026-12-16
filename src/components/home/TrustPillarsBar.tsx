import type { LucideIcon } from 'lucide-react';
import { Building2, CalendarCheck, Gem, MapPin } from 'lucide-react';
import Reveal from '../ui/Reveal';

interface TrustPillar {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const PILLARS: TrustPillar[] = [
  {
    title: 'Ingeniería sismorresistente',
    description: 'Estructuras diseñadas y construidas bajo la Norma Ecuatoriana de la Construcción (NEC).',
    Icon: Building2,
  },
  {
    title: 'Cumplimiento y entrega puntual',
    description: 'Cronogramas rigurosos y supervisión técnica permanente en cada etapa de la obra.',
    Icon: CalendarCheck,
  },
  {
    title: 'Ubicaciones estratégicas',
    description: 'Proyectos en sectores de Cuenca con plusvalía, servicios y conectividad.',
    Icon: MapPin,
  },
  {
    title: 'Acabados de alta especificación',
    description: 'Materiales seleccionados y detalles constructivos pensados para perdurar.',
    Icon: Gem,
  },
];

export default function TrustPillarsBar() {
  return (
    <section id="pilares" aria-label="Pilares de respaldo técnico" className="scroll-mt-20 border-b border-hairline bg-surface">
      <ul className="container-editorial grid sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ title, description, Icon }, index) => (
          <li
            key={title}
            className={`border-hairline py-10 sm:px-8 lg:py-14 ${index > 0 ? 'border-t sm:border-t-0' : ''} ${
              index % 2 === 1 ? 'sm:border-l' : ''
            } ${index >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${index > 0 ? 'lg:border-l' : ''} ${
              index === 0 ? 'sm:pl-0' : ''
            }`}
          >
            <Reveal delay={index * 0.08} offset={16}>
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-bronze" strokeWidth={1.25} aria-hidden="true" />
                <span className="font-sans text-[0.6875rem] tracking-wide text-slate-light">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl leading-tight">{title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-slate">{description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
