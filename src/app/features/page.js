import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features, screenSize } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV: ventajas del IPTV en 4K, guía de TV y VOD';
const description =
  'Televo IPTV, la mejor suscripción IPTV en detalle: más de 50.000 canales, más de 200.000 VOD en 4K, guía de TV, acceso Xtream, M3U o MAG y soporte 24 h.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Televisión en directo',
    title: 'Canales en directo que se recorren en segundos',
    text: 'Cada canal está en un grupo por género o por país y muestra su nombre junto con lo que se emite ahora. Salta entre deporte, noticias y entretenimiento con el mando y deja tus favoritos arriba del todo.',
    points: ['Más de 50.000 canales en directo', 'Ahora y a continuación de cada canal en la guía', 'Favoritos y canales recientes en la mayoría de reproductores'],
    image: '/images/player/tv-futbol.webp',
    alt: 'Reproductor de Televo IPTV con un partido de fútbol en directo en la vista previa y una lista de canales deportivos al lado',
    raw: true,
  },
  {
    eyebrow: 'A la carta',
    title: 'Más de 200.000 títulos VOD para cuando la tele en directo puede esperar',
    text: 'Las películas y las series tienen sus propias secciones, con carátulas y notas. Los episodios se dividen por temporadas y la mayoría de reproductores retoman justo donde lo dejaste.',
    points: ['Películas y series completas', 'Carátulas, notas y sinopsis breves', 'Reanudar la reproducción en casi todas las apps'],
    image: '/images/player/tv-peliculas.webp',
    alt: 'Reproductor de Televo IPTV con filas de carátulas de películas de la biblioteca a la carta',
    raw: true,
  },
  {
    eyebrow: 'Todas las pantallas',
    title: 'Un solo acceso para la tele, el portátil y el móvil',
    text: 'Instala el reproductor en todos los aparatos de casa. Tu plan fija cuántos ven a la vez, así que un partido, una serie y unos dibujos animados pueden sonar al mismo tiempo.',
    points: ['1, 2 o 3 pantallas a la vez', 'Smart TV, sticks, MAG, móviles y ordenadores', 'Una guía de instalación por dispositivo'],
    image: '/images/player/tv-nba.webp',
    alt: 'Reproductor de Televo IPTV con un paquete de baloncesto de canales numerados, uno por partido',
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Ventajas', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Ventajas"
        title="Qué incluye una suscripción a Televo IPTV"
        lead="Televo IPTV reúne canales en directo, una biblioteca de más de 200.000 títulos VOD, una guía de TV y tres tipos de acceso en una sola suscripción. Esta página explica qué significa cada parte en el día a día, para que sepas qué compras antes de abrir los [planes](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="De un vistazo" title="Ocho cosas que incluye cada plan de Televo IPTV" id="all-features-title">
            Todas forman parte de cada [plan](/pricing/), sea cual sea su duración o su número de pantallas.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={screenSize(d.image)[0]} height={screenSize(d.image)[1]} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Tipos de acceso" title="Tres formas de iniciar sesión" id="login-title">
            Te enviamos el acceso que mejor encaja con tu aparato. La [respuesta sobre los tipos de acceso](/support/getting-started/#login-types) describe cada uno.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>Una dirección de servidor, un usuario y una contraseña. Trae de una vez los grupos de canales, la guía de TV y la biblioteca a la carta, por eso lo prefieren la mayoría de reproductores actuales.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>Lista M3U</h3><p>Un único enlace web que casi cualquier reproductor puede abrir, incluido <Link href="/installation/windows/">VLC en un ordenador</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>Portal MAG</h3><p>Pensado para cajas MAG y vinculado a la dirección MAC de la caja. La <Link href="/installation/mag/">guía MAG</Link> muestra dónde escribirlo.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prueba todas las ventajas en tu propia tele"
        text="Pide una [prueba gratis](/free-trial/) o ve directo a los planes."
        primary={{ href: '/pricing/', label: 'Elegir mi plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Pedir prueba gratis"
      />
    </>
  );
}
