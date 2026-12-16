import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { buildPhoneLink, buildWhatsAppLink, company } from '../../data/company';
import { projects, PROJECT_STATUS_LABELS } from '../../data/projects';
import { NAV_ITEMS } from './Navbar';
import { WhatsAppIcon } from './WhatsAppFloat';

interface IconProps {
  className?: string;
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.89v2.17H7.92v2.94h2.54V21h3.04z" />
    </svg>
  );
}

function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3A1.97 1.97 0 1 0 5.25 6.94 1.97 1.97 0 0 0 5.25 3zM20.44 13.3c0-3.09-1.65-4.53-3.85-4.53a3.32 3.32 0 0 0-3 1.65V8.5h-3.38V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.71 1.85 3.05V20h3.38l-.52-6.7z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  // Las páginas con su propio bloque de cierre no repiten la franja de llamado a la acción.
  const PAGES_WITH_OWN_CTA = ['/', '/proyectos', '/nosotros', '/contacto'];
  const showCtaBand = !PAGES_WITH_OWN_CTA.includes(useLocation().pathname.replace(/\/$/, '') || '/');

  const socialLinks = [
    { label: 'Instagram', href: company.socials.instagram, Icon: InstagramIcon },
    { label: 'Facebook', href: company.socials.facebook, Icon: FacebookIcon },
    { label: 'LinkedIn', href: company.socials.linkedin, Icon: LinkedinIcon },
  ].filter((social): social is { label: string; href: string; Icon: typeof InstagramIcon } => Boolean(social.href));

  return (
    <footer className="bg-charcoal text-white/70" aria-labelledby="footer-titulo">
      <h2 id="footer-titulo" className="sr-only">
        Información institucional de Constructora CATOVI
      </h2>

      {/* Banda de llamado a la acción (oculta en páginas con cierre propio) */}
      {showCtaBand && (
        <div className="border-b border-hairline-light">
          <div className="container-editorial flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
            <div className="max-w-2xl">
              <span className="eyebrow text-bronze-light">Asesoría personalizada</span>
              <p className="mt-6 font-display text-display-md font-light text-white">
                Construyamos juntos <em className="italic text-bronze-light">su próximo hogar</em> en Cuenca.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/contacto" className="btn-outline-light">
                Agendar una visita
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-bronze px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide text-white transition-colors duration-400 ease-architectural hover:bg-bronze-light hover:text-charcoal"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cuerpo institucional */}
      <div className="container-editorial grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {/* Marca y reseña */}
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Constructora CATOVI — Inicio" className="inline-flex flex-col leading-none">
            <span className="font-display text-[2rem] font-medium tracking-[0.18em] text-white">CATOVI</span>
            <span className="mt-1 font-sans text-[0.5625rem] font-medium uppercase tracking-architectural text-bronze-light">
              Constructora
            </span>
          </Link>
          <p className="mt-8 max-w-sm font-sans text-sm leading-relaxed">{company.aboutSummary}</p>

          {socialLinks.length > 0 && (
            <ul className="mt-8 flex gap-3" aria-label="Redes sociales">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center border border-hairline-light text-white/70 transition-colors duration-400 hover:border-bronze-light hover:text-bronze-light"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Navegación */}
        <nav className="lg:col-span-2" aria-label="Navegación del pie de página">
          <h3 className="font-sans text-eyebrow font-medium uppercase text-bronze-light">Navegación</h3>
          <ul className="mt-6 space-y-3 font-sans text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-underline transition-colors duration-400 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Proyectos */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-eyebrow font-medium uppercase text-bronze-light">Proyectos</h3>
          <ul className="mt-6 space-y-4 font-sans text-sm">
            {projects.map((project) => (
              <li key={project.id}>
                <Link to={`/proyectos/${project.slug}`} className="group block">
                  <span className="block font-display text-xl text-white transition-colors duration-400 group-hover:text-bronze-light">
                    {project.name}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-wide text-white/50">
                    {PROJECT_STATUS_LABELS[project.status]} · {project.location.city}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wide text-white/70 transition-colors duration-400 hover:text-white"
              >
                Ver portafolio completo
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <address className="not-italic lg:col-span-3">
          <h3 className="font-sans text-eyebrow font-medium uppercase text-bronze-light">Oficina en Cuenca</h3>
          <ul className="mt-6 space-y-4 font-sans text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} />
              <span>{company.contact.officeAddress}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} />
              <a href={buildPhoneLink()} className="transition-colors duration-400 hover:text-white">
                {company.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} />
              <span className="flex flex-col gap-1">
                <a href={`mailto:${company.contact.emailSales}`} className="transition-colors duration-400 hover:text-white">
                  {company.contact.emailSales}
                </a>
                <a href={`mailto:${company.contact.emailPrimary}`} className="transition-colors duration-400 hover:text-white">
                  {company.contact.emailPrimary}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} />
              <span>{company.contact.officeHours}</span>
            </li>
          </ul>
        </address>
      </div>

      {/* Barra legal */}
      <div className="border-t border-hairline-light">
        <div className="container-editorial flex flex-col gap-3 py-8 font-sans text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}. Todos los derechos reservados.
          </p>
          <p>
            {company.city}, {company.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
