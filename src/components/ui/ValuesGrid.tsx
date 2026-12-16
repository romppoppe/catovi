import type { LucideIcon } from 'lucide-react';
import { Clock, Gem, Handshake, HardHat, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import type { CoreValue } from '../../types';

/** Íconos disponibles para los valores (clave = CoreValue.iconName). */
const VALUE_ICONS: Readonly<Record<string, LucideIcon>> = {
  ShieldCheck,
  Clock,
  Handshake,
  Scale,
  HardHat,
  Gem,
};

interface ValuesGridProps {
  values: CoreValue[];
  /** Fondo de las celdas al pasar el cursor (contrasta con el fondo de la sección). */
  hoverTone?: 'limestone' | 'surface';
}

/** Cuadrícula arquitectónica numerada (01–06) para los valores corporativos. */
export default function ValuesGrid({ values, hoverTone = 'limestone' }: ValuesGridProps) {
  const hoverClass = hoverTone === 'limestone' ? 'hover:bg-limestone' : 'hover:bg-surface';

  return (
    <ul className="grid border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, index) => {
        const Icon = VALUE_ICONS[value.iconName] ?? Sparkles;
        return (
          <li key={value.id} className="border-b border-r border-hairline">
            <Reveal delay={(index % 3) * 0.08} offset={20} className="group h-full">
              <div className={`flex h-full flex-col p-8 transition-colors duration-600 ease-architectural sm:p-10 ${hoverClass}`}>
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-light text-bronze/80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon
                    className="h-6 w-6 text-slate-light transition-colors duration-400 group-hover:text-bronze"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </div>
                <h4 className="mt-10 font-display text-3xl">{value.title}</h4>
                <p className="mt-4 font-sans text-sm leading-relaxed text-slate">{value.description}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
