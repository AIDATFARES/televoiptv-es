import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Guías de instalación: Xtream, M3U y MAG';
const description =
  'Televo IPTV, guías de instalación para 10 dispositivos: Firestick, teles Samsung y LG, Apple TV, MAG, móviles y ordenadores, con pasos de Xtream y M3U.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Instalación', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Guías de instalación"
        title="Instala Televo IPTV en tu dispositivo"
        lead="Elige el aparato en el que ves la tele y sigue su guía, desde descargar un reproductor hasta abrir el primer canal. La mayoría de instalaciones llevan unos minutos. Si tu pantalla es distinta de los pasos, el equipo te acompaña por WhatsApp a cualquier hora, y el [centro de ayuda](/support/) cubre los errores habituales."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} pasos · {gd.device.store ? gd.device.store : 'Dirección de portal, sin app'}</p>
                        <span className="text-link">Leer la guía <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Antes de empezar" title="Ten tres cosas a mano" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Tu acceso</h3>
              <p>Te llega cuando empieza tu plan o tu prueba: un <Link href="/support/getting-started/#login-types">acceso Xtream Codes o un enlace M3U</Link>, o la dirección de un portal MAG.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Una conexión estable</h3>
              <p>
                Cuenta con unos 10 Mbps por pantalla en Full HD y 25 Mbps o más para 4K. Un cable de red es más estable que el wifi, como muestra la <Link href="/blog/fix-iptv-buffering/">guía de cortes</Link>.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>Una app de reproductor</h3>
              <p>Cuando haces un <Link href="/order/">pedido</Link> o pides una <Link href="/free-trial/">prueba gratis</Link>, te indicamos un reproductor que encaje con tu aparato.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Quieres una mano con la instalación?"
        text="Envía el modelo de tu aparato desde la [página de contacto](/contact/) y alguien del equipo repasa contigo cada pantalla."
        primary={{ href: '/pricing/', label: 'Ver los planes' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Pedir ayuda con la instalación"
      />
    </>
  );
}
