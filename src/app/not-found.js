import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'Televo IPTV | Página no encontrada (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>Este canal no tiene señal</h1>
      <p className="lead">Puede que el enlace esté anticuado o mal escrito. Elige una de estas páginas para volver a la imagen.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Volver al inicio <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Planes</Link>
        <Link href="/support/" className="btn btn--ghost">Centro de ayuda</Link>
      </div>
    </section>
  );
}
