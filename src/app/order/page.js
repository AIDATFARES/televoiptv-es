import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Pide tu suscripción IPTV en pocos toques';
const description =
  'Televo IPTV, formulario de pedido de la mejor suscripción IPTV: elige 3, 6 o 12 meses y 1 a 3 pantallas, indica tu aparato y confirma por WhatsApp.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Precios', path: '/pricing/' },
    { name: 'Pedido', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pedido"
        title="Pide tu suscripción a Televo IPTV"
        lead="Elige un plan, las pantallas y tu dispositivo, y este formulario escribe el mensaje de WhatsApp por ti. Después, alguien del equipo confirma en el chat el total, el pago y la activación. ¿Prefieres comparar antes? Mira los [precios](/pricing/) o lee la [política de reembolso](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
