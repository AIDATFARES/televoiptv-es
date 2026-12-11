import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV revendedores: créditos IPTV desde 369 €';
const description =
  'Televo IPTV, programa de revendedores: créditos IPTV desde 369 €, tu panel de clientes y tus precios. Revende más de 50.000 canales y 200.000 VOD en 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Crea líneas de cliente', text: 'Añade un cliente con unos pocos clics, elige la duración y las pantallas y entrégale el acceso.' },
  { icon: 'clock', title: 'Renueva con antelación', text: 'Amplía las líneas activas antes de que caduquen para que ningún cliente pierda un canal.' },
  { icon: 'doc', title: 'Todos los tipos de acceso', text: 'Emite Xtream Codes, una lista M3U o un portal MAG, según el aparato del cliente.' },
  { icon: 'coins', title: 'Un saldo visible', text: 'Consulta los créditos restantes y el coste de una línea nueva antes de crearla.' },
  { icon: 'gift', title: 'Líneas de prueba', text: 'Deja que los posibles clientes prueben antes de pagar, como hace Televo IPTV con sus propios espectadores.' },
  { icon: 'chat', title: 'El equipo detrás de ti', text: 'Escribe al equipo de Televo IPTV por WhatsApp a cualquier hora para lo que el panel no pueda resolver.' },
];

const creditTable = [
  { months: 3, label: '3 meses' },
  { months: 6, label: '6 meses' },
  { months: 12, label: '12 meses' },
];

const startSteps = [
  { title: 'Mira una demo', text: 'Ve el panel en funcionamiento y haz tus preguntas antes de gastar nada.' },
  { title: 'Elige un paquete', text: 'Escoge un paquete de créditos arriba y envía la solicitud por WhatsApp.' },
  { title: 'Recibe el acceso al panel', text: 'Confirmamos el pago y te enviamos tu acceso de revendedor.' },
  { title: 'Crea tu primera línea', text: 'Prepara una línea de cliente, entrega el acceso y remítele a las guías de instalación gratuitas.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Revendedores', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Programa de revendedores"
        title="Revende Televo IPTV con tu propio nombre"
        lead="Un revendedor de Televo IPTV recibe un panel personal y un saldo de créditos. Tú creas las líneas de tus clientes, las renuevas y pones tus propios precios. Tus clientes ven los mismos más de 50.000 canales y emisiones en 4K, con las mismas [guías de instalación](/installation/) que los espectadores directos."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">Ver paquetes de créditos <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Pedir una demo del panel</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Cómo funciona" title="Cómo se convierten los créditos en líneas de cliente" id="how-title">
            {resellerConfig.creditMeaning}. Los créditos salen de tu saldo al crear o renovar una línea, así que conoces tu coste antes de cada venta.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>Una línea de {r.label} cuesta</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span>{n} {n > 1 ? 'pantallas' : 'pantalla'}: <strong>{r.months * n} créditos</strong></span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Paquetes de créditos" title="Elige tu saldo inicial" id="packs-title">
            Los paquetes grandes bajan el precio de cada crédito. Cada paquete se confirma y se paga en el chat de WhatsApp.
          </SectionHead>
          <PackPicker />
          <ul className="pack-cards" aria-label="Todos los paquetes de créditos">
            {packs.map((p) => (
              <li key={p.credits} className="card pack-card">
                <h3>{p.credits} créditos</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} por crédito</p>
                <a className="btn btn--secondary btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Pedir por WhatsApp<span className="sr-only">: {p.credits} créditos (se abre en una pestaña nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Calculadora de beneficio" title="Calcula tu margen" id="calc-title">
            Introduce cuántos clientes de una pantalla esperas y el precio mensual que piensas cobrar. Las cifras se actualizan mientras escribes.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Tu panel" title="Qué puedes hacer en el panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Primeros pasos" title="Cuatro pasos de la demo al primer cliente" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Tus clientes pueden usar sin coste las <Link href="/installation/">guías de instalación</Link> públicas y el <Link href="/support/">centro de ayuda</Link>. ¿Compras solo para tu casa? Los <Link href="/pricing/">planes estándar</Link> te convienen más.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Preguntas de revendedores" title="Lo que preguntan los revendedores" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Hazte revendedor de Televo IPTV"
        text="Pide una demo o tu primer paquete de créditos por WhatsApp. Respondemos de día y de noche."
        primary={{ href: '#packs', label: 'Elegir un paquete de créditos' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Hablar con el equipo"
      />
    </>
  );
}
