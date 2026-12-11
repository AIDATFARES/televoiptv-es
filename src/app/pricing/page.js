import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV: precios de suscripción IPTV desde 24,99 €';
const description =
  'Televo IPTV, precios de la mejor suscripción IPTV desde 24,99 €: más de 50.000 canales, más de 200.000 VOD en 4K, 1 a 3 pantallas y prueba gratis.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Precios', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Precios"
        title="Precios de Televo IPTV: elige 3, 6 o 12 meses"
        lead="Un plan de Televo IPTV es un solo pago por un número fijo de meses. Cada tarjeta detalla lo que recibes: más de 50.000 [canales en directo](/channels/), más de 200.000 películas y series VOD, 4K y Full HD, guía de TV, prueba gratis y ayuda a cualquier hora. Fija primero el número de pantallas y luego la duración."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Planes" title="Una tarjeta por duración y un selector de pantallas" id="all-title" center>
            Usa el selector para ver los precios de una, dos o tres pantallas. Dos pantallas cuestan un 10 % menos que dos planes de una pantalla, y la tarjeta de 12 meses tiene el precio mensual más bajo.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Prueba Televo IPTV antes de gastar un euro</h2>
              <p>Dinos tu dispositivo y algunos canales que sigues y te devolvemos un acceso de prueba por WhatsApp, para que juzgues la imagen en tu tele y con tu fibra antes de pagar. Si tras contratar queda un fallo sin resolver, la <Link href="/refund-policy/">política de reembolso</Link> explica tus opciones.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Pedir prueba gratis <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Preguntar por WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            ¿Prefieres vender a tus propios clientes? El <Link href="/reseller/">programa de revendedores</Link> funciona con paquetes de créditos desde {formatMoney(resellerConfig.packages[0].price)} en lugar de planes al público.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="Preguntas" title="Dudas sobre planes y pagos" id="pfaq-title">
            ¿Quieres más? Las [preguntas frecuentes](/faq/) también tratan dispositivos, instalación y cómo se escribe el nombre de la marca.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="¿No sabes qué tarjeta te conviene?"
        text="Cuéntanos quién ve la tele y cuántas pantallas funcionan a la vez, y te indicamos el plan adecuado. O empieza con una [prueba gratis](/free-trial/)."
        primary={{ href: '/order/', label: 'Abrir el formulario de pedido' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
