import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, PosterStrip, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises, screenSize } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Televo IPTV – Mejor IPTV en España 2027: +50.000 canales';
const description =
  'Televo IPTV, la mejor suscripción IPTV para España: más de 50.000 canales y más de 200.000 películas y series VOD en 4K. Prueba gratis y ayuda 24 h.';

export const metadata = buildMetadata({ title, description, path: '/' });

const poster = (n) => `/images/posters/p${String(n).padStart(2, '0')}.webp`;
const posterRows = [
  Array.from({ length: 12 }, (_, i) => poster(i + 1)),
  Array.from({ length: 12 }, (_, i) => poster(i + 13)),
];

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;
  const introImg = '/images/player/tv-cbs.webp';

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: foto a todo el ancho a la izquierda que se funde con el color de la página, texto a la derecha */}
      <section className="ls-hero" aria-labelledby="hero-title">
        <Image
          className="ls-hero__bg"
          src="/images/sections/televo-hero.webp"
          alt="Madre e hijo viendo la tele juntos en un sofá blanco, con el mando en la mano, disfrutando de Televo IPTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="ls-hero__shade" aria-hidden="true" />
        <div className="container ls-hero__inner">
          <div className="ls-hero__copy">
            <p className="ls-hero__pill">{homeFrom ? `Planes IPTV desde ${homeFrom}` : 'Web oficial de Televo IPTV'}</p>
            <h1 id="hero-title">Televo IPTV: la suscripción IPTV para ver fútbol, cine y series en España</h1>
            <p className="lead">
              Televo IPTV abre <Link href="/channels/">más de 50.000 canales en directo</Link> y una biblioteca de más de 200.000 películas y series en las pantallas que ya tienes en casa. Imagen de hasta 4K desde servidores con un 99,9 % de disponibilidad, con una app gratuita en cualquier <Link href="/devices/">tele, stick, móvil u ordenador</Link> y una <Link href="/installation/">guía de instalación</Link> para cada aparato.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Ver planes y precios <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Pedir prueba gratis
                </WhatsAppButton>
              )}
            </div>
            <ul className="ls-hero__points">
              <li><Icon name="spark" /> 4K y Full HD</li>
              <li><Icon name="screens" /> 1, 2 o 3 pantallas</li>
              <li><Icon name="chat" /> Ayuda de día y de noche</li>
              {lowestMonthly && <li><Icon name="plans" /> Desde {lowestMonthly} al mes</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Datos clave: solo hechos confirmados */}
      <section className="specs" aria-label="Datos clave de Televo IPTV">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Planes */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Planes de suscripción IPTV" title="Elige una duración y después cuántas pantallas necesitas" id="plans-title" center>
            Todos los planes de Televo IPTV incluyen la [lista completa de canales](/channels/), la biblioteca de cine y series, 4K y Full HD, la guía de TV y [ayuda a cualquier hora](/support/). Cuanto más largo es el plan, menos pagas al mes.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Cómo funciona" title="Tres pasos entre tú y el primer canal" id="how-title" center>
            Sin visita de técnico, sin parabólica y sin decodificador de alquiler. Basta un [dispositivo compatible](/devices/) y tu conexión de casa.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categorías */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Dentro de la parrilla" title="Televisión en directo y a la carta, ordenada para encontrarla rápido" id="cats-title">
            Deporte, cine, noticias, programas infantiles y canales del mundo tienen cada uno su rincón, así que el partido de esta noche o el siguiente capítulo quedan a pocos toques.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Tira de carátulas */}
      <section className="section" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="Cine y series a la carta" title="Una biblioteca de más de 200.000 películas y series" id="posters-title">
            Estrenos, clásicos y series completas con carátula, nota y sinopsis. Esta es solo una muestra de lo que verás dentro del [reproductor](/features/).
          </SectionHead>
          <PosterStrip title="En la biblioteca de Televo IPTV" badge="VOD" linkHref="/channels/" linkLabel="Ver la parrilla" rows={posterRows} />
        </div>
      </section>

      {/* Tira de capturas del reproductor */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Capturas reales del reproductor" title="Mira cómo es el reproductor antes de suscribirte" id="gallery-title">
            Capturas sin retocar de una app de reproductor: deporte en directo, noticias, series y estanterías de cine. Todo viene con un [plan de Televo IPTV](/pricing/), y la [página de canales](/channels/) explica cómo se organizan los grupos. Toca una captura para ampliarla.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">¿Quieres verlo en tu propia tele?</p>
              <p>Mira los <Link href="/pricing/">planes</Link>, comprueba tu <Link href="/devices/">dispositivo</Link> o pregunta si tu canal favorito está en la lista.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Ver planes <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Consultar un canal</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Pantallas en casa */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">Un acceso, todas las habitaciones</span>
              <h2 id="home-title">Ajusta las pantallas a tu hogar</h2>
              <p className="lead">
                Con dos o tres pantallas, el partido puede estar en el salón, una serie en el dormitorio y unos dibujos en una tableta, todo a la vez y con un mismo acceso de Televo IPTV.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Dos pantallas cuestan un 10 % menos que dos planes de una pantalla</span></li>
                <li><Icon name="check" /> <span>Instala el reproductor en todos los aparatos que quieras; el plan solo limita las emisiones simultáneas</span></li>
                <li><Icon name="check" /> <span>¿Dudas con la duración? Lee la <Link href="/blog/choose-iptv-plan/">guía para elegir plan</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src={introImg}
                alt="Reproductor de Televo IPTV con una lista de cadenas y una imagen de emisión en directo en la vista previa"
                width={screenSize(introImg)[0]}
                height={screenSize(introImg)[1]}
                sizes="(max-width: 900px) 100vw, 540px"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dispositivos */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Dispositivos" title="Funciona en las pantallas que ya tienes" id="devices-title">
            Televo IPTV funciona en [Fire TV Stick](/installation/firestick/), teles [Samsung](/installation/samsung-tv/) y [LG](/installation/lg-tv/), [Android TV](/installation/android-tv/), Apple TV, cajas MAG, móviles, tabletas y ordenadores, y cada uno tiene su guía paso a paso.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Todos los dispositivos <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Guías de instalación</Link>
          </div>
        </div>
      </section>

      {/* Revendedores */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Para revendedores</span>
              <h2 id="resell-title">Vende IPTV con tu propio nombre gracias a Televo IPTV</h2>
              <p className="lead">
                Compra créditos al por mayor, crea líneas de cliente en tu propio panel y fija tu precio de venta. Un crédito paga un mes de una conexión, y los paquetes empiezan en {packs[0].credits} créditos por {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Programa de revendedores <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Pedir una demo del panel</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Tu propio panel</strong> para crear, renovar y seguir líneas</span></li>
              <li><Icon name="coins" /> <span><strong>Paquetes de créditos</strong> de {packs[0].credits} a {packs[packs.length - 1].credits} créditos</span></li>
              <li><Icon name="calc" /> <span><strong>Una calculadora de margen</strong> en la <Link href="/reseller/">página de revendedores</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Una línea directa de WhatsApp</strong> con el equipo de Televo IPTV</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="Preguntas frecuentes" title="Respuestas rápidas antes de decidir" id="faq-title">
              Las dudas que más nos plantean, respondidas en pocas líneas. Las [preguntas frecuentes completas](/faq/) y el [centro de ayuda](/support/) profundizan más.
            </SectionHead>
            <div className="faq-foot">
              <p>¿Algo más en mente?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Escribir al equipo</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Desde el blog" title="Dos guías prácticas sobre IPTV" id="blog-title">
            Dos artículos largos y con los pies en la tierra del equipo de Televo IPTV. Léelos en el [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Listo para ver con Televo IPTV?"
        text="Elige un plan ahora o [pide una prueba gratis](/free-trial/) y comprueba la imagen en tu propia tele antes."
        primary={{ href: '/pricing/', label: 'Ver los planes de Televo IPTV' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Prueba gratis por WhatsApp"
      />
    </>
  );
}
