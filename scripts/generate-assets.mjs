/**
 * Genera los archivos de marca de Televo IPTV y las ilustraciones planas del blog.
 *   npm run assets
 * Marca: pantalla de televisión con triángulo de reproducción sobre un cuadrado dorado redondeado.
 * Salidas: public/brand/*, src/app/icon.svg, apple-icon.png, favicon.ico, public/og/televo-share.png,
 *          public/images/blog/tv-*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);
const C = { gold: '#f4c430', red: '#c60b1e', page: '#1d0a10', panel: '#301420', panel2: '#3d1a28', line: '#5a2a3c', cream: '#f6ecdc', muted: '#cdb7ad' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `<rect width="64" height="64" rx="14" fill="${C.gold}"/>
  <rect x="11" y="15" width="42" height="29" rx="5" fill="${C.page}"/>
  <path d="M28 23l12 6.5-12 6.5z" fill="${C.gold}"/>
  <path d="M24 50h16" stroke="${C.page}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M11 44h42" stroke="${C.red}" stroke-width="3"/>`;
const markSvg = (s = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markInner()}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64"><rect width="250" height="64" fill="${C.page}"/><g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.cream}">Televo <tspan fill="${C.gold}">IPTV</tspan></text></svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const t = (x, y, s, size = 26, fill = C.cream, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
const frame = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${C.page}"/>${body}</svg>`;
const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>`;

/* ---- Imagen para compartir (OG) ---- */
const heroBuf = await sharp(out('public', 'images', 'player', 'tv-futbol.webp')).resize(544, 270, { fit: 'cover' }).png().toBuffer();
const og = frame(1200, 630, `
  <g transform="translate(70 60) scale(1.1)">${markInner()}</g>
  ${t(155, 108, 'Televo IPTV', 52, C.cream, 700)}
  ${t(70, 250, 'La mejor suscripción IPTV', 48, C.cream, 700)}
  ${t(70, 312, 'para ver en España en 4K', 48, C.gold, 700)}
  ${t(70, 390, 'Más de 50.000 canales · +200.000 películas y series', 25, C.muted, 600)}
  ${t(70, 430, 'Guía de TV · 1 a 3 pantallas · Ayuda 24 h', 25, C.muted, 600)}
  <rect x="70" y="480" width="290" height="60" rx="8" fill="${C.gold}"/>${t(215, 519, 'Planes desde 24,99 €', 26, C.page, 700, 'middle')}
  <rect x="590" y="190" width="544" height="270" rx="10" fill="${C.line}"/>`);

/* ---- Ilustraciones del blog (planas) ---- */
const figs = {
  'blog/tv-portada-planes': frame(1200, 800, `
    ${[['3 meses', '24,99 €', 0], ['6 meses', '39,99 €', 1], ['12 meses', '59,99 €', 2]].map(([m, p, i]) => `
      <g transform="translate(${100 + i * 340} 190)">
        <rect width="300" height="420" rx="14" fill="${C.panel}" stroke="${i === 2 ? C.gold : C.line}" stroke-width="${i === 2 ? 6 : 2}"/>
        ${t(150, 80, m, 34, C.cream, 700, 'middle')}
        ${t(150, 170, p, 52, i === 2 ? C.gold : C.cream, 700, 'middle')}
        ${bar(50, 220, 200, 14, C.line)}${bar(50, 252, 150, 14, C.line)}${bar(50, 284, 180, 14, C.line)}
        <rect x="50" y="340" width="200" height="48" rx="8" fill="${i === 2 ? C.gold : C.line}"/>
      </g>`).join('')}
    ${t(100, 120, '¿Qué duración te conviene?', 50, C.cream, 700)}`),
  'blog/tv-portada-cortes': frame(1200, 800, `
    <rect x="170" y="130" width="860" height="490" rx="16" fill="#0f0509" stroke="${C.line}" stroke-width="3"/>
    <circle cx="600" cy="375" r="96" fill="none" stroke="${C.line}" stroke-width="18"/>
    <path d="M600 279A96 96 0 0 1 696 375" fill="none" stroke="${C.gold}" stroke-width="18" stroke-linecap="round"/>
    ${bar(480, 540, 240, 14, C.line)}${bar(480, 540, 90, 14, C.red)}
    <rect x="540" y="620" width="120" height="40" fill="${C.line}"/><rect x="450" y="660" width="300" height="18" rx="9" fill="${C.line}"/>
    ${t(600, 740, '¿La emisión se para? Repasa las causas por orden', 32, C.cream, 700, 'middle')}`),
  'blog/tv-fig-coste-mensual': frame(1200, 800, `
    ${t(80, 100, 'Lo que cuesta al mes una pantalla', 42, C.cream, 700)}
    ${t(80, 146, 'Precio del plan dividido entre los meses', 24, C.muted, 500)}
    ${[['3 meses · 24,99 €', 8.33, '8,33'], ['6 meses · 39,99 €', 6.67, '6,67'], ['12 meses · 59,99 €', 5.0, '5,00']].map(([s, v, l], i) => `
      ${t(80, 270 + i * 170, s, 30, C.cream, 700)}
      ${bar(80, 290 + i * 170, v * 80, 62, i === 2 ? C.gold : C.line)}
      ${t(104 + v * 80, 334 + i * 170, `${l} € / mes`, 30, i === 2 ? C.gold : C.cream, 700)}`).join('')}`),
  'blog/tv-fig-pantallas': frame(1200, 800, `
    ${t(80, 100, 'Plan de 12 meses: total según las pantallas', 40, C.cream, 700)}
    ${t(80, 146, 'Dos pantallas cuestan el doble del precio de una, menos un 10 %', 24, C.muted, 500)}
    ${[['1 pantalla', 59.99, '59,99 €'], ['2 pantallas', 107.98, '107,98 €'], ['3 pantallas', 179.97, '179,97 €']].map(([s, v, l], i) => `
      ${bar(170 + i * 320, 700 - v * 2.9, 180, v * 2.9, i === 1 ? C.gold : C.line)}
      ${t(260 + i * 320, 684 - v * 2.9, l, 32, i === 1 ? C.gold : C.cream, 700, 'middle')}
      ${t(260 + i * 320, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
  'blog/tv-fig-velocidad': frame(1200, 800, `
    ${t(80, 100, 'Velocidad de descarga recomendada por pantalla', 40, C.cream, 700)}
    ${t(80, 146, 'Guía aproximada: la necesidad real depende de la emisión y de la app', 24, C.muted, 500)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '5-8 Mbps'], ['Full HD', 12, '10-15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([s, v, l], i) => `
      ${bar(130 + i * 265, 700 - v * 18, 170, v * 18, i === 3 ? C.gold : i === 2 ? C.red : C.line)}
      ${t(215 + i * 265, 688 - v * 18, l, 26, C.cream, 700, 'middle')}
      ${t(215 + i * 265, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
  'blog/tv-fig-recorrido-casa': frame(1200, 800, `
    ${t(80, 100, 'Dónde puede frenarse una emisión en casa', 42, C.cream, 700)}
    ${[['Servidores del proveedor', C.red], ['Tu línea de internet', '#8a6d1a'], ['Router y wifi', C.gold], ['Aparato y reproductor', '#7d3b52']].map(([s, col], i) => `
      <g transform="translate(${70 + i * 280} 300)"><rect width="240" height="220" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>
      <circle cx="120" cy="80" r="40" fill="${col}"/>${t(120, 160, s, 21, C.cream, 700, 'middle')}</g>
      ${i < 3 ? `<path d="M${312 + i * 280} 410h34" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/><path d="M${342 + i * 280} 398l14 12-14 12z" fill="${C.cream}"/>` : ''}`).join('')}
    ${t(600, 640, 'Comprueba de derecha a izquierda: aparato, wifi, línea y, al final, soporte', 25, C.muted, 600, 'middle')}`),
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });
await writeFile(out('public', 'brand', 'televo-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'televo-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'televo-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'televo-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })))));
await sharp(Buffer.from(og)).composite([{ input: heroBuf, left: 592, top: 192 }]).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'televo-share.png'));
for (const [name, svg] of Object.entries(figs)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Recursos generados');
