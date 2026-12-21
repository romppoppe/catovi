import type { ImgHTMLAttributes, SyntheticEvent } from 'react';
import { getFallbackImage, needsCalmTone, resolveImage } from '../../data/projects';

export type ColorGrade = 'editorial' | 'raw';

interface ProjectImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> {
  /** Ruta del catálogo (p. ej. /assets/projects/torres-de-luca/lobby.jpg). */
  src: string;
  alt: string;
  /**
   * Tratamiento de color. `editorial` (por defecto) unifica las fotos reales con
   * la gama cálida Quiet Luxury de la portada; `raw` deja la imagen intacta
   * (logos y planos técnicos).
   */
  colorGrade?: ColorGrade;
  /**
   * Agrega un velo cálido muy sutil sobre la foto. Requiere que el contenedor
   * padre tenga posición (relative/absolute), porque el velo usa `absolute inset-0`.
   */
  warmOverlay?: boolean;
}

/**
 * Imagen del catálogo: resuelve la ruta local o su respaldo remoto y, si la
 * carga falla, intenta el respaldo antes de ocultarse sin dejar un ícono roto.
 */
export default function ProjectImage({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  colorGrade = 'editorial',
  warmOverlay = false,
  className,
  ...rest
}: ProjectImageProps) {
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    const fallback = getFallbackImage(image.src);
    if (fallback) {
      image.src = fallback;
    } else {
      image.style.visibility = 'hidden';
    }
  };

  // Las fotos con cielos muy azules o colores intensos reciben la variante "calm".
  const gradeClass = colorGrade === 'editorial' ? (needsCalmTone(src) ? 'img-grade-calm' : 'img-grade-editorial') : '';

  const image = (
    <img
      src={resolveImage(src)}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={handleError}
      className={[className, gradeClass].filter(Boolean).join(' ')}
      {...rest}
    />
  );

  if (colorGrade !== 'editorial' || !warmOverlay) return image;

  return (
    <>
      {image}
      <span aria-hidden="true" className="img-grade-overlay pointer-events-none absolute inset-0" />
    </>
  );
}
