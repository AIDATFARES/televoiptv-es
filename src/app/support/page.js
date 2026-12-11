import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Soporte: instalación, cortes y acceso';
const description =
  'Televo IPTV, soporte de la mejor suscripción IPTV: soluciones con buscador para instalación, acceso Xtream y M3U, cortes, guía de TV y reembolsos, 24 h.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Ayuda', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Centro de ayuda"
        title="Centro de ayuda de Televo IPTV: respuestas a cualquier hora"
        lead="Busca todas las respuestas de Televo IPTV sobre instalación, inicio de sesión, reproducción y pagos. ¿Sigues atascado? Una persona responde por WhatsApp las 24 horas."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Temas" title="Encuentra ayuda por temas" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/support/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} artículos <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Guías de instalación" title="Una guía de instalación para cada dispositivo" id="guides-title">
            Cada dispositivo compatible tiene su propio recorrido, desde instalar el reproductor hasta abrir tu primer canal.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/installation/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">¿Sigue sin arreglarse?</h2>
              <p>
                Mira las <Link href="/faq/">preguntas frecuentes</Link>, lee las <Link href="/blog/">guías largas del blog</Link> o escríbenos con el modelo de tu aparato y una foto de la pantalla. Con esos dos datos la solución suele ser rápida.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Escribir al equipo de ayuda</WhatsAppButton>
              <Link href="/contact/" className="btn btn--secondary">Usar el formulario de contacto</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
