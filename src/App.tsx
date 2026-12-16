import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { usePageMeta } from './hooks/usePageMeta';

/* ------------------------------------------------------------------ */
/* Infraestructura de rutas                                            */
/* ------------------------------------------------------------------ */

/** Lleva la vista al inicio en cada cambio de ruta (respeta anclas #). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

/** Layout global: barra superior, contenido de la página, pie y botón de WhatsApp. */
function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-limestone">
      <a
        href="#contenido"
        className="sr-only z-[70] bg-charcoal px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página 404                                                          */
/* ------------------------------------------------------------------ */

interface PlaceholderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
}

const reveal = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
} as const;

function PagePlaceholder({ eyebrow, title, description, actions }: PlaceholderProps) {
  return (
    <section className="container-editorial flex min-h-[70vh] flex-col justify-center pb-24 pt-40 lg:pt-48">
      <motion.span {...reveal} className="eyebrow">
        {eyebrow}
      </motion.span>
      <motion.h1
        {...reveal}
        transition={{ ...reveal.transition, delay: 0.1 }}
        className="mt-6 max-w-4xl font-display text-display-lg font-light"
      >
        {title}
      </motion.h1>
      <motion.div
        aria-hidden="true"
        className="mt-10 h-px w-24 origin-left bg-bronze"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.p
        {...reveal}
        transition={{ ...reveal.transition, delay: 0.3 }}
        className="mt-10 max-w-prose font-sans text-base leading-relaxed text-slate"
      >
        {description}
      </motion.p>
      {actions && (
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.4 }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          {actions}
        </motion.div>
      )}
    </section>
  );
}

function NotFoundPage() {
  usePageMeta({
    title: 'Página no encontrada',
    description: 'La página que busca no existe. Vuelva al inicio o explore los proyectos de Constructora CATOVI en Cuenca.',
    noIndex: true,
  });

  return (
    <PagePlaceholder
      eyebrow="Error 404"
      title="Esta página no existe"
      description="Es posible que el enlace haya cambiado o que la dirección esté mal escrita. Le invitamos a volver al inicio o explorar nuestros proyectos."
      actions={
        <>
          <Link to="/" className="btn-primary">
            Volver al inicio
          </Link>
          <Link to="/proyectos" className="btn-outline">
            Ver proyectos
          </Link>
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Aplicación                                                          */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="proyectos" element={<ProjectsPage />} />
          <Route path="proyectos/:slug" element={<ProjectDetailPage />} />
          <Route path="nosotros" element={<AboutPage />} />
          <Route path="contacto" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
