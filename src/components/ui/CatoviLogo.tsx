/**
 * Logotipo oficial de Constructora CATOVI (versión Quiet Luxury).
 *
 * Archivos vectoriales en /public/assets/brand/:
 *   - catovi-logo-dark.svg  → líneas carbón #121212 para fondos claros
 *   - catovi-logo-light.svg → líneas marfil #F8F7F4 para fondos oscuros
 * Ambos conservan la silueta original (ventana/C + "CATOVI / CONSTRUCTORA")
 * con acento bronce #C5A059, sin el magenta ni el fondo gris anteriores.
 */

export const CATOVI_LOGO = {
  dark: '/assets/brand/catovi-logo-dark.svg',
  light: '/assets/brand/catovi-logo-light.svg',
  /** Proporción ancho/alto del archivo SVG (277 × 64). */
  ratio: 277 / 64,
} as const;

interface CatoviLogoProps {
  /** `light` para fondos oscuros (marfil), `dark` para fondos claros (carbón). */
  tone: 'light' | 'dark';
  /** Escala del conjunto. */
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Logotipo con transición suave entre versiones: ambas imágenes se superponen
 * y se alterna su opacidad, de modo que el cambio de tono de la barra de
 * navegación al hacer scroll no produce parpadeos.
 */
export default function CatoviLogo({ tone, size = 'md', className }: CatoviLogoProps) {
  const height = size === 'lg' ? 52 : 40;
  const width = Math.round(height * CATOVI_LOGO.ratio);
  const fade = 'absolute inset-0 h-full w-full transition-opacity duration-600 ease-architectural';

  return (
    <span className={`relative block shrink-0 ${className ?? ''}`} style={{ width, height }}>
      <img
        src={CATOVI_LOGO.light}
        alt={tone === 'light' ? 'Constructora CATOVI' : ''}
        aria-hidden={tone === 'light' ? undefined : true}
        width={width}
        height={height}
        decoding="async"
        className={`${fade} ${tone === 'light' ? 'opacity-100' : 'opacity-0'}`}
      />
      <img
        src={CATOVI_LOGO.dark}
        alt={tone === 'dark' ? 'Constructora CATOVI' : ''}
        aria-hidden={tone === 'dark' ? undefined : true}
        width={width}
        height={height}
        decoding="async"
        className={`${fade} ${tone === 'dark' ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
}
