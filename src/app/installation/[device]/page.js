import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Televo IPTV en Firestick y Fire TV: descarga un reproductor de la Amazon Appstore, escribe tu acceso Xtream o M3U y abre más de 50.000 canales en hasta 4K.',
  'android-tv': 'Televo IPTV en Android TV y Google TV: añade un reproductor de Google Play, inicia sesión una vez y disfruta de canales y más de 200.000 títulos VOD.',
  'samsung-tv': 'Televo IPTV en una Smart TV Samsung sin aparatos extra: elige un reproductor Tizen en Samsung Apps, enlaza tu lista y disfruta del 4K con guía de TV.',
  'lg-tv': 'Televo IPTV en una Smart TV LG: instala un reproductor webOS desde la LG Content Store, conecta tu lista y ve deporte, noticias y cine, con soluciones.',
  'apple-tv': 'Televo IPTV en Apple TV: descarga un reproductor tvOS de la App Store, inicia sesión con el mando Siri Remote y ve canales en directo y cine en 4K.',
  mag: 'Televo IPTV en una caja MAG: envía la dirección MAC, escribe la URL del portal, reinicia y se carga la lista de canales con su guía. Ayuda por WhatsApp 24 h.',
  iphone: 'Televo IPTV en iPhone y iPad: instala un reproductor de la App Store, inicia sesión y lleva contigo la tele y las series, o envíalas a la tele por AirPlay.',
  android: 'Televo IPTV en móviles y tabletas Android: añade un reproductor de Google Play, inicia sesión y mira canales y películas donde quieras o envíalos a la tele.',
  windows: 'Televo IPTV en un PC con Windows: ve canales en directo y películas en 4K con un reproductor de la Microsoft Store o con VLC y tu enlace M3U, paso a paso.',
  mac: 'Televo IPTV en un Mac: convierte tu MacBook o iMac en una tele con un reproductor nativo o VLC, más de 50.000 canales y más de 200.000 títulos. Pasos sencillos.',
};

const guideTitle = (name) => {
  const long = `Televo IPTV | Cómo instalar IPTV en ${name}`;
  return long.length <= 60 ? long : `Televo IPTV | IPTV en ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Televo IPTV, guía de instalación para ${g.device.seoName || g.device.name}: añade un reproductor, escribe tu acceso y ve más de 50.000 canales, con ayuda por WhatsApp 24 h.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Instalación', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Guía de instalación" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Ir a los pasos</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Que me lo expliquen paso a paso
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Qué necesitas antes de empezar</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Instalar Televo IPTV en {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Soluciones a problemas en {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Preguntas frecuentes sobre {g.device.short}</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Navegación de la guía">
            <div className="card">
              <p className="heading-style guide-aside__title">¿Te has atascado en un paso?</p>
              <p style={{ marginBottom: 16 }}>Envía el modelo del aparato y una foto de la pantalla o mira el <Link href="/support/">centro de ayuda</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Escribir por WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Dispositivos relacionados</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Más enlaces</p>
              <ul>
                <li><Link href="/devices/">Todos los dispositivos</Link></li>
                <li><Link href="/pricing/">Precios</Link></li>
                <li><Link href="/faq/">Preguntas frecuentes</Link></li>
                <li><Link href="/support/getting-started/#login-types">¿Xtream, M3U o MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`¿Listo para ver en ${g.device.short}?`}
        text="Elige un [plan de Televo IPTV](/pricing/) o [pide una prueba gratis](/free-trial/). Tu acceso llega por WhatsApp en cuanto la línea está activa."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Preguntar al equipo"
      />
    </>
  );
}
