import { useSearchParams } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/contact/ContactForm';
import Reveal from '../components/ui/Reveal';
import { WhatsAppIcon } from '../components/layout/WhatsAppFloat';
import { buildPhoneLink, buildWhatsAppLink, company, getGoogleRatingLabel, OFFICE_LOCATION } from '../data/company';
import { getProjectBySlug } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const projectSlug = searchParams.get('proyecto') ?? undefined;
  const typologyId = searchParams.get('tipologia') ?? undefined;
  const project = projectSlug ? getProjectBySlug(projectSlug) : undefined;

  usePageMeta({
    title: project ? `Cotizar en ${project.name}` : 'Contacto y cotizaciones',
    description:
      'Solicite asesoría o cotice su departamento con Constructora CATOVI en Cuenca. Escríbanos por WhatsApp o complete el formulario y un asesor le contactará.',
  });

  const ratingLabel = getGoogleRatingLabel();

  const contactItems = [
    {
      label: 'Oficina',
      Icon: MapPin,
      content: <span>{company.contact.officeAddress}</span>,
    },
    {
      label: 'Horario de atención',
      Icon: Clock,
      content: (
        <span className="flex flex-col gap-1">
          {(company.contact.officeHoursDetail ?? [company.contact.officeHours]).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      ),
    },
    {
      label: 'Teléfonos / WhatsApp',
      Icon: Phone,
      content: (
        <span className="flex flex-col gap-1">
          <a href={buildPhoneLink()} className="transition-colors hover:text-bronze">
            <span className="text-slate-light">Celular · </span>
            {company.contact.phoneDisplay}
          </a>
          {company.contact.landlines?.map((line) => (
            <a key={line.tel} href={`tel:${line.tel}`} className="transition-colors hover:text-bronze">
              <span className="text-slate-light">Fijo · </span>
              {line.display}
            </a>
          ))}
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wide text-bronze transition-colors hover:text-charcoal"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Escribir por WhatsApp
          </a>
        </span>
      ),
    },
    {
      label: 'Correo',
      Icon: Mail,
      content: (
        <span className="flex flex-col gap-2">
          <a href={`mailto:${company.contact.emailPrimary}`} className="transition-colors hover:text-bronze">
            {company.contact.emailPrimary}
          </a>
          <a href={`mailto:${company.contact.emailSales}`} className="text-slate transition-colors hover:text-bronze">
            <span className="text-slate-light">Ventas · </span>
            {company.contact.emailSales}
          </a>
          {company.contact.emailAdmin && (
            <a href={`mailto:${company.contact.emailAdmin}`} className="text-slate transition-colors hover:text-bronze">
              <span className="text-slate-light">Administración · </span>
              {company.contact.emailAdmin}
            </a>
          )}
        </span>
      ),
    },
  ];

  return (
    <>
      {/* Cabecera */}
      <section className="container-editorial pb-16 pt-40 lg:pb-20 lg:pt-48" aria-labelledby="contacto-titulo">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Contacto · {company.city}</span>
            <h1 id="contacto-titulo" className="mt-6 font-display text-display-lg font-light">
              {project ? (
                <>
                  Cotice su hogar en <em className="italic text-bronze">{project.name}</em>
                </>
              ) : (
                <>
                  Hablemos de su <em className="italic text-bronze">próximo hogar</em>
                </>
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="font-sans text-base leading-relaxed text-slate">
              Complete el formulario y un asesor comercial le contactará con información de precios, disponibilidad y
              formas de pago. Si lo prefiere, escríbanos directamente por WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Formulario + tarjeta institucional */}
      <section className="border-t border-hairline" aria-label="Formulario y datos de contacto">
        <div className="container-editorial grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Solicitud de asesoría</span>
            <h2 className="mb-12 mt-6 font-display text-display-sm font-light">Cuéntenos qué está buscando</h2>
            <ContactForm
              key={`${projectSlug ?? ''}-${typologyId ?? ''}`}
              initialProjectSlug={projectSlug}
              initialTypologyId={typologyId}
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <aside className="lg:sticky lg:top-28" aria-label="Datos de la oficina">
              <div className="border border-hairline bg-surface">
                <div className="border-b border-hairline p-8">
                  <span className="eyebrow">Oficina {company.city}</span>
                  <p className="mt-5 font-display text-3xl font-light leading-tight">{company.legalName}</p>
                  <p className="mt-2 font-sans text-sm text-slate">{company.region}</p>
                  {ratingLabel && (
                    <p className="mt-5 inline-flex items-center gap-2 border border-hairline px-3 py-1.5 font-sans text-xs text-charcoal">
                      <span className="text-bronze" aria-hidden="true">
                        ★
                      </span>
                      {ratingLabel}
                    </p>
                  )}
                </div>

                <ul className="divide-y divide-hairline">
                  {contactItems.map(({ label, Icon, content }) => (
                    <li key={label} className="flex gap-4 px-8 py-5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                      <div className="min-w-0 font-sans text-sm text-charcoal">
                        <p className="mb-1 text-eyebrow uppercase text-slate">{label}</p>
                        {content}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-hairline">
                  <div className="aspect-[4/3] overflow-hidden bg-limestone-dark">
                    <iframe
                      src={OFFICE_LOCATION.mapsEmbedUrl}
                      title={`Ubicación de la oficina de ${company.brandName} en ${company.city}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full grayscale-[70%] contrast-[1.05]"
                    />
                  </div>
                  <a
                    href={OFFICE_LOCATION.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-8 py-5 font-sans text-xs font-medium uppercase tracking-wide text-charcoal transition-colors duration-400 hover:bg-charcoal hover:text-white"
                  >
                    Abrir en Google Maps
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
