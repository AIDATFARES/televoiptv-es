import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV en Firestick, Smart TV, MAG, móvil y PC';
const description =
  'Televo IPTV funciona en Firestick, teles Samsung y LG, Android TV, Apple TV, cajas MAG, iPhone, Android, Windows y Mac, con acceso Xtream o M3U en 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Dispositivos', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Dispositivos compatibles"
        title="Dispositivos que funcionan con Televo IPTV"
        lead="Televo IPTV se reproduce dentro de aplicaciones, así que casi cualquier tele, stick, caja, móvil, tableta u ordenador reciente puede usarlo. Busca tu dispositivo abajo, mira en qué tienda está su reproductor y abre la [guía de instalación](/installation/) correspondiente. Un plan cubre todos tus aparatos, y el número de pantallas decide cuántos ven a la vez."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            ¿Tu dispositivo no aparece? Cualquier aparato que pueda ejecutar un reproductor que lea Xtream Codes o una lista M3U debería servir. <Link href="/contact/">Pregunta al equipo</Link> antes de pedir o lee{' '}
            <Link href="/support/getting-started/#login-types">la respuesta sobre los tipos de acceso IPTV</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="¿Qué dispositivo te conviene?"
        text="Cuéntale al [equipo](/contact/) qué tienes conectado a la tele y te sugerimos el camino más sencillo. La [respuesta sobre los tipos de acceso](/support/getting-started/#login-types) también compara las opciones."
        primary={{ href: '/installation/', label: 'Abrir las guías de instalación' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
