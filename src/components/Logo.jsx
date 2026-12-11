'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Marca de Televo IPTV: pantalla de televisión con un triángulo de reproducción, sobre un cuadrado dorado redondeado.
 * El mismo dibujo está en public/brand/televo-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ls-logo__mark">
      <rect width="64" height="64" rx="14" fill="#f4c430" />
      <rect x="11" y="15" width="42" height="29" rx="5" fill="#1d0a10" />
      <path d="M28 23l12 6.5-12 6.5z" fill="#f4c430" />
      <path d="M24 50h16" stroke="#1d0a10" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M11 44h42" stroke="#c60b1e" strokeWidth="3" />
    </svg>
  );
}

/** Logotipo de Televo IPTV → inicio (en la portada vuelve arriba). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="ls-logo" aria-label="Televo IPTV, inicio" onClick={onClick}>
      <LogoMark />
      <span className="ls-logo__text">
        <span className="ls-logo__name">Televo</span>
        <span className="ls-logo__sub">&nbsp;IPTV</span>
      </span>
    </Link>
  );
}
