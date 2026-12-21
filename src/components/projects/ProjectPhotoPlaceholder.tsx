import type { Project } from '../../types';

interface ProjectPhotoPlaceholderProps {
  project: Project;
  /** `stone`: fondo piedra #EAE7E0 (tarjetas); `charcoal`: fondo carbón #181715 (cabecera oscura). */
  tone?: 'stone' | 'charcoal';
  /** Oculta el título cuando la página ya lo muestra en grande (cabecera de la ficha). */
  showTitle?: boolean;
  /** `compact` para tarjetas angostas del catálogo. */
  size?: 'compact' | 'regular';
  className?: string;
}

/**
 * Bloque visual editorial para proyectos que aún no tienen fotografías propias.
 * Evita imágenes externas: fondo sobrio con una trama arquitectónica sutil
 * (retícula de planta y ejes) dibujada en SVG.
 */
export default function ProjectPhotoPlaceholder({
  project,
  tone = 'stone',
  showTitle = true,
  size = 'regular',
  className,
}: ProjectPhotoPlaceholderProps) {
  const dark = tone === 'charcoal';
  const line = dark ? '#F8F7F4' : '#121212';
  const patternId = `trama-${project.slug}-${tone}`;
  const label = project.virtualTourUrl
    ? 'Fotografías próximamente · Vista 360° disponible'
    : 'Fotografías próximamente';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className ?? ''}`}
      style={{ backgroundColor: dark ? '#181715' : '#EAE7E0' }}
    >
      {/* Trama arquitectónica sutil */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke={line} strokeOpacity={dark ? 0.06 : 0.07} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        <line x1="0" y1="62%" x2="100%" y2="62%" stroke="#C5A059" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="22%" y1="0" x2="22%" y2="100%" stroke={line} strokeOpacity={dark ? 0.08 : 0.1} strokeWidth="1" />
        <rect
          x="22%"
          y="24%"
          width="42%"
          height="38%"
          fill="none"
          stroke={line}
          strokeOpacity={dark ? 0.12 : 0.14}
          strokeWidth="1"
        />
      </svg>

      {showTitle && (
        <div className="relative z-[1] px-6 text-center">
          <p
            className={`font-display font-light uppercase ${
              size === 'compact' ? 'text-xl tracking-[0.2em]' : 'text-2xl tracking-[0.24em] sm:text-3xl'
            } ${dark ? 'text-limestone' : 'text-charcoal'}`}
          >
            {project.name}
          </p>
          <div aria-hidden="true" className="mx-auto mt-5 h-px w-12 bg-bronze" />
        </div>
      )}

      <span
        className={`absolute inset-x-5 bottom-5 text-right font-sans text-[0.625rem] font-medium uppercase ${
          size === 'compact' ? 'tracking-wide' : 'tracking-architectural'
        } ${dark ? 'text-white/55' : 'text-slate'}`}
      >
        {label}
      </span>
    </div>
  );
}
