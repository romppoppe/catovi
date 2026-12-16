import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buildWhatsAppLink, company } from '../../data/company';
import { getProjectBySlug } from '../../data/projects';

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
];

/** Distancia de scroll (px) a partir de la cual la barra se vuelve sólida. */
const SCROLL_THRESHOLD = 48;

/**
 * Rutas cuyo primer bloque es un hero oscuro a pantalla completa: en ellas la
 * barra arranca transparente con texto claro.
 */
function hasDarkHero(pathname: string): boolean {
  if (pathname === '/') return true;
  const match = pathname.match(/^\/proyectos\/([^/]+)\/?$/);
  return Boolean(match && getProjectBySlug(match[1]));
}

function Wordmark({ light }: { light: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-[1.75rem] font-medium tracking-[0.18em] transition-colors duration-600 ease-architectural ${
          light ? 'text-white' : 'text-charcoal'
        }`}
      >
        CATOVI
      </span>
      <span
        className={`mt-1 font-sans text-[0.5625rem] font-medium uppercase tracking-architectural transition-colors duration-600 ease-architectural ${
          light ? 'text-bronze-light' : 'text-bronze'
        }`}
      >
        Constructora
      </span>
    </span>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detecta el scroll para pasar de transparente a sólido.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú móvil al cambiar de ruta.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Bloquea el scroll del documento y habilita Escape mientras el menú está abierto.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const transparent = hasDarkHero(pathname) && !scrolled && !menuOpen;
  const lightText = transparent || menuOpen;

  const headerClasses = menuOpen
    ? 'bg-transparent border-transparent py-4'
    : transparent
      ? 'bg-transparent border-transparent py-7'
      : 'bg-limestone/90 backdrop-blur-md border-hairline py-4';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-600 ease-architectural ${headerClasses}`}
      >
        {/* Velo superior sutil para legibilidad sobre imágenes claras */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/50 to-transparent transition-opacity duration-600 ${
            transparent ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <nav className="container-editorial flex items-center justify-between" aria-label="Navegación principal">
          <Link to="/" aria-label="Constructora CATOVI — Inicio" className="relative z-[60]">
            <Wordmark light={lightText} />
          </Link>

          {/* Navegación de escritorio */}
          <ul className="hidden items-center gap-10 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `link-underline font-sans text-[0.75rem] font-medium uppercase tracking-wide transition-colors duration-400 ${
                      lightText
                        ? isActive
                          ? 'text-white'
                          : 'text-white/75 hover:text-white'
                        : isActive
                          ? 'text-charcoal'
                          : 'text-slate hover:text-charcoal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2 border px-6 py-3 font-sans text-[0.6875rem] font-medium uppercase tracking-wide transition-colors duration-400 ease-architectural lg:inline-flex ${
                lightText
                  ? 'border-white/40 text-white hover:border-white hover:bg-white hover:text-charcoal'
                  : 'border-charcoal bg-charcoal text-limestone hover:border-bronze hover:bg-bronze'
              }`}
            >
              Agendar visita
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>

            {/* Botón de menú móvil */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className={`relative z-[60] flex h-11 w-11 items-center justify-center transition-colors duration-400 lg:hidden ${
                lightText ? 'text-white' : 'text-charcoal'
              }`}
            >
              {menuOpen ? <X className="h-6 w-6" strokeWidth={1.25} /> : <Menu className="h-6 w-6" strokeWidth={1.25} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-movil"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="fixed inset-0 z-40 flex flex-col bg-charcoal lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-editorial flex flex-1 flex-col justify-center pt-24">
              <motion.span
                className="eyebrow mb-10 text-bronze-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.6 }}
              >
                Menú
              </motion.span>

              <ul className="space-y-2">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: 0.25 + index * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `group flex items-baseline gap-5 border-b border-hairline-light py-4 transition-colors duration-400 ${
                          isActive ? 'text-white' : 'text-white/60 hover:text-white'
                        }`
                      }
                    >
                      <span className="font-sans text-[0.6875rem] tracking-wide text-bronze-light">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-display-sm font-light">{item.label}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mt-12"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 bg-bronze px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide text-white transition-colors duration-400 hover:bg-bronze-light hover:text-charcoal"
                >
                  Agendar visita por WhatsApp
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </motion.div>
            </div>

            <motion.div
              className="container-editorial space-y-1 pb-10 font-sans text-xs text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <p>
                <a href={`mailto:${company.contact.emailSales}`} className="hover:text-white">
                  {company.contact.emailSales}
                </a>
              </p>
              <p>
                {company.city}, {company.region}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
