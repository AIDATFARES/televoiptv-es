import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights, screenSize } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Quiénes somos: el equipo de tu IPTV';
const description =
  'Televo IPTV (Televo TV): servicio IPTV con buen precio para España y Europa, con más de 50.000 canales, más de 200.000 VOD, prueba gratis y ayuda 24 h.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Todo a la vista', text: 'Los precios, las guías de instalación y las [políticas](/terms-of-service/) están publicados aquí, para que decidas con toda la información.' },
  { icon: 'devices', title: 'Sin aparatos extra', text: 'Televo IPTV funciona en los [dispositivos que ya tienes en casa](/devices/), desde un Fire TV Stick hasta un MacBook.' },
  { icon: 'guide', title: 'Una guía por dispositivo', text: 'Cada [guía de instalación](/installation/) trata un solo aparato, así que solo lees los pasos que te afectan.' },
  { icon: 'chat', title: 'Te responden personas', text: 'Tu mensaje llega a un miembro del equipo que mira tu instalación real. Empieza desde la [página de contacto](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'Sobre nosotros', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Sobre nosotros"
        title="Sobre Televo IPTV"
        lead="Televo IPTV, que algunos escriben TelevoIPTV o Televo TV, es un [servicio IPTV en 4K](/features/) para quienes quieren ver televisión en directo, deporte y cine a su ritmo, sin contrato de cable, sin parabólica y sin conocimientos técnicos."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tv-peliculas.webp" alt="Reproductor de Televo IPTV con una cuadrícula de carátulas de películas con año y nota" width={screenSize('/images/player/tv-peliculas.webp')[0]} height={screenSize('/images/player/tv-peliculas.webp')[1]} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>Qué recibes con Televo IPTV</h2>
            <p>
              Televo IPTV lleva canales en directo y una biblioteca a la carta por tu conexión a internet, en hasta 4K. Instala un reproductor en un <Link href="/devices/">dispositivo que ya tengas</Link>, escribe el acceso que te enviamos y aparece toda la parrilla, ordenada por género y por país.
            </p>
            <h2>Por qué lo hacemos así</h2>
            <p>
              Ya casi nadie comparte una sola pantalla. El partido está en el salón, una serie suena en una tableta y las noticias corren en un móvil, a menudo a la vez. Televo IPTV se ha hecho pensando en eso: <Link href="/pricing/">planes fáciles de leer</Link>, una <Link href="/free-trial/">prueba gratis</Link> antes de comprometerte y un soporte que nunca da por hecho que sabes qué es un enlace M3U.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Televo IPTV en cifras">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Cómo trabajamos" title="Lo que nos importa" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Pensado para España y Europa</h2>
            <p>
              Televo IPTV atiende a espectadores de España y del resto de Europa, con canales nacionales y regionales de esas zonas junto a paquetes del resto del mundo. ¿Buscas algo concreto? Lee la <Link href="/channels/">página de canales</Link> o envíanos tu lista.
            </p>
            <h2>Para revendedores</h2>
            <p>
              Los vendedores independientes pueden ofrecer Televo IPTV a sus propios clientes con el <Link href="/reseller/">programa de revendedores</Link>, mediante un panel personal y paquetes de créditos.
            </p>
            <h2>Titulares de contenidos</h2>
            <p>
              Nuestra <Link href="/dmca/">política de derechos de autor</Link> es pública y las notificaciones válidas de los titulares de derechos se atienden.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">Ver planes <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Abrir las preguntas frecuentes</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tv-nfl.webp" alt="Reproductor de Televo IPTV con un partido de fútbol americano en directo y una lista de canales deportivos" width={screenSize('/images/player/tv-nfl.webp')[0]} height={screenSize('/images/player/tv-nfl.webp')[1]} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Pregúntanos lo que quieras antes" text="Envía un mensaje de WhatsApp antes de comprar. Muchas respuestas ya están en las [preguntas frecuentes](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
