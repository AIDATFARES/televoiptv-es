import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Televo IPTV | Preguntas frecuentes: prueba, 4K y pantallas';
const description =
  'Televo IPTV, preguntas frecuentes: cómo se escribe Televo IPTV o TelevoIPTV, la prueba gratis, más de 50.000 canales, 4K, pantallas, dispositivos y reembolso.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'Preguntas frecuentes', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Preguntas"
        title="Las dudas sobre Televo IPTV, respondidas con claridad"
        lead="Lo que la gente pregunta a Televo IPTV antes y después de suscribirse, ordenado por temas. Las soluciones más largas, paso a paso, están en el [centro de ayuda](/support/)."
      >
        <nav aria-label="Temas de preguntas" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            ¿Buscas los pasos de instalación? Cada dispositivo tiene su propia <Link href="/installation/">guía de instalación</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="¿Tu pregunta no está aquí?"
        text="Escríbenos por WhatsApp y te responde una persona, o usa el [formulario de contacto](/contact/)."
        primary={{ href: '/free-trial/', label: 'Pedir una prueba gratis' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
