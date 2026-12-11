import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { screenSize, categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV: lista de canales, +50.000 en directo y VOD';
const description =
  'Televo IPTV, lista de canales de la mejor suscripción IPTV: deporte, noticias, infantil y TV del mundo, con más de 50.000 canales y 200.000 VOD en 4K.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Canales', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Canales y biblioteca"
        title="Lista de canales de Televo IPTV: más de 50.000 en directo y 200.000 a la carta"
        lead="La parrilla de Televo IPTV se agrupa por género y por país, de modo que el deporte en directo, las noticias, la tele infantil y los paquetes del mundo quedan a mano. Todo forma parte de cada [plan](/pricing/), en 4K o Full HD y con guía de TV incluida."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Capturas reales del reproductor" title="Así se ve la parrilla dentro del reproductor" id="gallery-title">
            Cada imagen viene de una app de reproductor con la sesión iniciada: partidos en directo junto a la lista de canales, noticias, series y las estanterías a la carta. Filtra por tipo y abre cualquier captura a tamaño completo.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery filters />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">¿Quieres estos canales en casa?</p>
              <p>Elige un <Link href="/pricing/">plan</Link> o comprueba primero tu <Link href="/devices/">dispositivo</Link>.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Comparar planes <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Consultar un canal</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="Cómo está organizada" title="Cinco áreas y un solo acceso" id="groups-title">
            Los nombres y paquetes de canales cambian, así que en lugar de una lista que se queda anticuada esta página explica cómo está ordenada la parrilla. ¿Buscas un canal concreto? [Pregúntanos](/contact/) o búscalo durante una [prueba gratis](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tv-noticias.webp" alt="Reproductor de Televo IPTV con una serie dramática en pantalla junto a una columna de cadenas de noticias" width={screenSize('/images/player/tv-noticias.webp')[0]} height={screenSize('/images/player/tv-noticias.webp')[1]} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Imagen y guía" title="Lo que aparece en tu pantalla" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K y Full HD.</strong> Muchos canales y títulos se ven en 4K y el resto en Full HD. Tu conexión y tu aparato fijan el techo, como explica la <Link href="/blog/fix-iptv-buffering/">guía de cortes</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>Una guía de TV que funciona.</strong> Los reproductores con EPG muestran lo que se emite ahora y a continuación. Si la tuya sigue vacía, prueba la <Link href="/support/troubleshooting/#empty-guide">solución de la guía</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99,9 % de disponibilidad de servidores.</strong> La capacidad se planifica pensando en las noches de más audiencia y en los grandes eventos. Si un solo canal falla, la <Link href="/support/troubleshooting/">página de solución de problemas</Link> indica qué revisar.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Está tu canal favorito?"
        text="Pregunta antes de comprar o compruébalo tú mismo durante una [prueba gratis](/free-trial/)."
        primary={{ href: '/pricing/', label: 'Ver los planes de Televo IPTV' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Consultar un canal"
      />
    </>
  );
}
