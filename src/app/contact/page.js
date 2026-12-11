import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Contacto por WhatsApp, de día o de noche';
const description =
  'Televo IPTV, contacto: escríbenos por WhatsApp las 24 horas para pedir una prueba gratis, comprobar los más de 50.000 canales o resolver la instalación.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'Tiempos de respuesta', text: `Alguien del equipo está en WhatsApp ${facts.supportHours || 'todo lo posible'}, también fines de semana y festivos.` },
  { icon: 'search', title: 'Respuestas más rápidas', text: 'Muchas soluciones ya están explicadas en el centro de ayuda y en las preguntas frecuentes.', href: '/support/', cta: 'Buscar en los artículos de ayuda' },
  { icon: 'doc', title: 'Qué nos ayuda más', text: 'El modelo de tu aparato, la app de reproductor y una foto del error. Con esos tres datos, una sola respuesta suele bastar.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contacto', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contacto"
        title="Contacta con el equipo de Televo IPTV"
        lead="WhatsApp es la vía más rápida para hablar con nosotros, a cualquier hora. Pregunta por los [planes](/pricing/), comprueba un canal, pide una [prueba gratis](/free-trial/) o recibe ayuda con la [instalación](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Escribir por WhatsApp</h2>
              <p>Sáltate el formulario y abre un chat ahora mismo.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Escribir por WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Correo electrónico</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
