import type { ImgHTMLAttributes, SyntheticEvent } from 'react';
import { getFallbackImage, resolveImage } from '../../data/projects';

interface ProjectImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> {
  /** Ruta del catálogo (p. ej. /assets/projects/torres-de-luca/hero.webp). */
  src: string;
  alt: string;
}

/**
 * Imagen del catálogo: resuelve la ruta local o su respaldo remoto y, si la
 * carga falla, intenta el respaldo antes de ocultarse sin dejar un ícono roto.
 */
export default function ProjectImage({ src, alt, loading = 'lazy', decoding = 'async', ...rest }: ProjectImageProps) {
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    const fallback = getFallbackImage(image.src);
    if (fallback) {
      image.src = fallback;
    } else {
      image.style.visibility = 'hidden';
    }
  };

  return <img src={resolveImage(src)} alt={alt} loading={loading} decoding={decoding} onError={handleError} {...rest} />;
}
