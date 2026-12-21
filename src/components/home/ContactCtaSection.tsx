import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { WhatsAppIcon } from '../layout/WhatsAppFloat';
import { buildPhoneLink, buildWhatsAppLink, company } from '../../data/company';

export default function ContactCtaSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-section text-white" aria-labelledby="cta-titulo">
      {/* Filete de bronce y retícula arquitectónica de fondo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze-light/60 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      <div className="container-editorial relative grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow text-bronze-light">Información comercial en {company.city}</span>
          <h2 id="cta-titulo" className="mt-8 font-display text-display-lg font-light text-white">
            Su próximo hogar <em className="italic text-bronze-light">empieza aquí</em>
          </h2>
          <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-white/70">
            Agende una visita a nuestros proyectos o solicite información de disponibilidad, tipologías y formas de
            pago. Un asesor de CATOVI le acompañará personalmente en cada paso.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-3 bg-bronze px-8 py-4 font-sans text-xs font-medium uppercase tracking-wide text-white transition-colors duration-400 ease-architectural hover:bg-bronze-light hover:text-charcoal"
            >
              Solicitar información
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <WhatsAppIcon className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <address className="not-italic">
            <ul className="divide-y divide-white/10 border-y border-hairline-light font-sans text-sm">
              <li className="flex gap-4 py-5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-eyebrow uppercase text-white/45">Teléfonos</p>
                  <a href={buildPhoneLink()} className="mt-1 block text-white/85 transition-colors hover:text-white">
                    {company.contact.phoneDisplay}
                  </a>
                  {company.contact.landlines?.map((line) => (
                    <a
                      key={line.tel}
                      href={`tel:${line.tel}`}
                      className="mt-1 block text-white/85 transition-colors hover:text-white"
                    >
                      {line.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-eyebrow uppercase text-white/45">Ventas</p>
                  <a
                    href={`mailto:${company.contact.emailSales}`}
                    className="mt-1 block text-white/85 transition-colors hover:text-white"
                  >
                    {company.contact.emailSales}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-eyebrow uppercase text-white/45">Oficina</p>
                  <p className="mt-1 text-white/85">{company.contact.officeAddress}</p>
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-eyebrow uppercase text-white/45">Horario</p>
                  {(company.contact.officeHoursDetail ?? [company.contact.officeHours]).map((line) => (
                    <p key={line} className="mt-1 text-white/85">
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
