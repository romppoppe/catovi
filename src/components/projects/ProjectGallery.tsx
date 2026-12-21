import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Project } from '../../types';
import ProjectImage from '../ui/ProjectImage';

type GalleryItem = Project['gallery'][number];

const TYPE_LABELS: Readonly<Record<GalleryItem['type'], string>> = {
  exterior: 'Exterior',
  interior: 'Interior',
  amenidades: 'Amenidades',
  avance: 'Avance de obra',
};

interface ProjectGalleryProps {
  projectName: string;
  images: GalleryItem[];
}

const pad = (value: number) => String(value).padStart(2, '0');

interface LightboxProps {
  projectName: string;
  images: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

function Lightbox({ projectName, images, index, onClose, onNavigate }: LightboxProps) {
  const [direction, setDirection] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;
  const current = images[index];

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      onNavigate((index + step + total) % total);
    },
    [index, total, onNavigate],
  );

  // Teclado + bloqueo de scroll + foco inicial.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!current) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${projectName}`}
      className="fixed inset-0 z-[80] flex flex-col bg-charcoal text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        if (Math.abs(delta) > 50) go(delta > 0 ? -1 : 1);
        touchStartX.current = null;
      }}
    >
      {/* Barra superior */}
      <div className="flex items-center justify-between px-5 py-5 sm:px-10">
        <p className="font-sans text-xs uppercase tracking-wide text-white/60">
          <span className="text-white">{pad(index + 1)}</span> / {pad(total)}
          <span className="ml-4 hidden text-bronze-light sm:inline">{TYPE_LABELS[current.type]}</span>
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar galería"
          className="flex h-11 w-11 items-center justify-center text-white/70 transition-colors duration-400 hover:text-white"
        >
          <X className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {/* Imagen */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-24">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            className="flex h-full w-full items-center justify-center"
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectImage
              src={current.url}
              alt={current.caption}
              loading="eager"
              className="max-h-[calc(100svh-11rem)] w-auto max-w-full object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Imagen anterior"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-charcoal/40 text-white/80 backdrop-blur-sm transition-colors duration-400 hover:border-white hover:text-white sm:left-8 sm:h-14 sm:w-14"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Imagen siguiente"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-charcoal/40 text-white/80 backdrop-blur-sm transition-colors duration-400 hover:border-white hover:text-white sm:right-8 sm:h-14 sm:w-14"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </>
        )}
      </div>

      {/* Leyenda */}
      <div className="px-5 py-6 text-center sm:px-10">
        <p className="font-display text-lg italic text-white/85 sm:text-xl">{current.caption}</p>
      </div>
    </motion.div>
  );
}

export default function ProjectGallery({ projectName, images }: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    // Devuelve el foco al elemento que abrió la galería.
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  if (images.length === 0) return null;

  const [main, ...thumbnails] = images;
  const visibleThumbnails = thumbnails.slice(0, 4);
  const hiddenCount = thumbnails.length - visibleThumbnails.length;

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
        {/* Imagen principal */}
        <button
          type="button"
          onClick={(event) => open(0, event.currentTarget)}
          className="group relative block aspect-[4/3] overflow-hidden bg-limestone-dark text-left lg:col-span-8 lg:aspect-auto lg:min-h-[36rem]"
          aria-label={`Ampliar imagen: ${main.caption}`}
        >
          <ProjectImage
            warmOverlay
            src={main.url}
            alt={main.caption}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-105"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/60 to-transparent" />
          <span className="absolute bottom-5 left-5 right-16 font-sans text-xs uppercase tracking-wide text-white/90 sm:bottom-6 sm:left-6">
            {main.caption}
          </span>
          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center bg-white/90 text-charcoal transition-colors duration-400 group-hover:bg-bronze group-hover:text-white sm:bottom-5 sm:right-5">
            <Expand className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </button>

        {/* Miniaturas */}
        {visibleThumbnails.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-rows-2 lg:gap-4">
            {visibleThumbnails.map((image, thumbIndex) => {
              const galleryIndex = thumbIndex + 1;
              const isLast = thumbIndex === visibleThumbnails.length - 1 && hiddenCount > 0;
              return (
                <li key={image.url} className="relative">
                  <button
                    type="button"
                    onClick={(event) => open(galleryIndex, event.currentTarget)}
                    className="group relative block aspect-square w-full overflow-hidden bg-limestone-dark lg:aspect-auto lg:h-full"
                    aria-label={isLast ? `Ver las ${images.length} imágenes de la galería` : `Ampliar imagen: ${image.caption}`}
                  >
                    <ProjectImage
                      warmOverlay
                      src={image.url}
                      alt={image.caption}
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-110"
                    />
                    <span className="absolute left-3 top-3 bg-charcoal/75 px-2 py-1 font-sans text-[0.5625rem] uppercase tracking-wide text-white backdrop-blur-sm">
                      {TYPE_LABELS[image.type]}
                    </span>
                    {isLast && (
                      <span className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/70 text-white transition-colors duration-400 group-hover:bg-charcoal/80">
                        <span className="font-display text-4xl font-light">+{hiddenCount}</span>
                        <span className="mt-1 font-sans text-[0.625rem] uppercase tracking-wide">Ver galería</span>
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            projectName={projectName}
            images={images}
            index={openIndex}
            onClose={close}
            onNavigate={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
