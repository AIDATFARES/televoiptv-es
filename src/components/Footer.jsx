import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">¿Quieres consejo antes de elegir plan?</p>
            <p>Cuéntanos tu dispositivo y los canales que sigues. Alguien del equipo responde por WhatsApp a cualquier hora.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Escribir por WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Televo IPTV</Link> lleva <Link href="/channels/">más de 50.000 canales en directo</Link> y más de 200.000 películas y series a la tele, el stick, el móvil o el portátil que ya tienes. Los <Link href="/pricing/">planes empiezan en {formatMoney(lowestPlanPrice(1))}</Link> y un <Link href="/support/">equipo de soporte</Link> te atiende de día y de noche.
            </p>
            <ul className="footer-region" aria-label="Zonas de servicio">
              <li>España</li>
              <li>Europa</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`Enlaces de ${col.title}`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Televo IPTV. Todos los derechos reservados.</p>
          <p>Los nombres de dispositivos, aplicaciones y canales pertenecen a sus titulares y se citan solo para describir la compatibilidad.</p>
        </div>
      </div>
    </footer>
  );
}
