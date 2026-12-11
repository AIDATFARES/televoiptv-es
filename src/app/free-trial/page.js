import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV: prueba gratis de IPTV en tu propia tele';
const description =
  'Televo IPTV, prueba gratis de la mejor suscripción IPTV: prueba más de 50.000 canales y más de 200.000 VOD en 4K en tu tele, sin tarjeta ni compromiso.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Responde tres preguntas', text: 'Dinos tu dispositivo, tu reproductor y los canales que quieres comprobar. Lleva aproximadamente un minuto.' },
  { icon: 'whatsapp', title: 'Pulsa enviar en WhatsApp', text: 'El formulario abre WhatsApp con tus respuestas ya escritas.' },
  { icon: 'play', title: 'Mira y luego decide', text: 'Te respondemos con el acceso de prueba y juzgas la imagen en tu pantalla y con tu conexión.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Prueba gratis', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Prueba gratis"
        title="Prueba Televo IPTV en tu propio salón"
        lead="La prueba que cuenta se hace en casa, en tu televisor, con tu línea de internet y con los canales que de verdad ves. Televo IPTV ofrece una prueba gratis a petición, sin tarjeta y sin letra pequeña. Elige un [plan](/pricing/) después solo si te gusta lo que has visto."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="Cómo funciona la prueba gratis">
            <h2 className="heading-style trial-aside__title">Qué ocurre después</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Prepárate: echa un vistazo a la <Link href="/blog/choose-iptv-plan/">guía para elegir plan</Link> y a la <Link href="/installation/">guía de instalación</Link> de tu dispositivo.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Sobre la prueba</span>
            <h2 id="tfaq-title">Preguntas sobre la prueba</h2>
            <p>¿Echas algo en falta? <Link href="/contact/">Escribe al equipo</Link> cuando quieras.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
