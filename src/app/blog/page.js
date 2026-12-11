import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Blog: elige plan IPTV y evita los cortes';
const description =
  'Televo IPTV, blog con dos guías: cómo elegir la duración y las pantallas de la mejor suscripción IPTV con más de 50.000 canales y cómo evitar los cortes.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="El blog de Televo IPTV"
        lead="Dos artículos largos y prácticos del equipo de Televo IPTV: cómo ajustar la duración del plan y el número de pantallas a tu hogar y cómo averiguar qué hace que una emisión se corte. Para respuestas rápidas usa el [centro de ayuda](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="¿Echas en falta un tema?" text="Cuéntanos qué escribir a continuación desde la [página de contacto](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
