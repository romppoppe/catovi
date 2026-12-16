import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_URL = 'https://catovi.com';
export const SITE_NAME = 'Constructora CATOVI';
export const DEFAULT_DESCRIPTION =
  'Constructora CATOVI desarrolla proyectos residenciales en Cuenca, Ecuador, con altos estándares de calidad constructiva. Conozca Torres de Luca y agende su visita.';

interface PageMeta {
  /** Título de la página (se agrega " | Constructora CATOVI" salvo que fullTitle sea true). */
  title: string;
  description?: string;
  /** Imagen para redes sociales (ruta local o URL absoluta). */
  image?: string;
  /** Usa el título tal cual, sin el sufijo de marca. */
  fullTitle?: boolean;
  /** Evita la indexación (páginas 404). */
  noIndex?: boolean;
}

/** Crea o actualiza una etiqueta <meta> o <link> en <head>. */
function upsertHeadTag(tag: 'meta' | 'link', key: 'name' | 'property' | 'rel', keyValue: string, attr: 'content' | 'href', value: string) {
  let element = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(`${tag}[${key}="${keyValue}"]`);
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(key, keyValue);
    document.head.appendChild(element);
  }
  element.setAttribute(attr, value);
}

function toAbsoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/**
 * Actualiza título, descripción, canonical, Open Graph y robots de la página
 * actual en cada navegación.
 */
export function usePageMeta({ title, description = DEFAULT_DESCRIPTION, image, fullTitle = false, noIndex = false }: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const documentTitle = fullTitle ? title : `${title} | ${SITE_NAME}`;
    const canonicalPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = documentTitle;
    upsertHeadTag('meta', 'name', 'description', 'content', description);
    upsertHeadTag('meta', 'name', 'robots', 'content', noIndex ? 'noindex, follow' : 'index, follow');
    upsertHeadTag('link', 'rel', 'canonical', 'href', canonicalUrl);
    upsertHeadTag('meta', 'property', 'og:title', 'content', documentTitle);
    upsertHeadTag('meta', 'property', 'og:description', 'content', description);
    upsertHeadTag('meta', 'property', 'og:url', 'content', canonicalUrl);
    if (image) {
      upsertHeadTag('meta', 'property', 'og:image', 'content', toAbsoluteUrl(image));
    }
  }, [title, description, image, fullTitle, noIndex, pathname]);
}
