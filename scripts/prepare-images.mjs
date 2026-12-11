/**
 * Prepara las fotos de Televo IPTV (ejecutar: node scripts/prepare-images.mjs).
 * Capturas del reproductor (D:/iptv img/player): se recorta la barra de título (48 px), se amplían a 1920 px de ancho
 * (lanczos3 + enfoque suave), WebP q92. Los tamaños van a src/data/screen-sizes.json para next/image.
 * Hero = public/images/sections/televo-hero.webp: foto Pexels 7901682 (licencia libre),
 * https://www.pexels.com/photo/woman-and-a-boy-sitting-on-the-white-couch-while-watching-7901682/ ; 2600 px de ancho, WebP q90.
 * Carátulas = D:/iptv img/filem y D:/iptv img/movie, 24 imágenes a 208x312 (2x), WebP q88.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const DIR = 'D:/iptv img/player';
const list = fs.readdirSync(DIR);

const screens = {
  'tv-peliculas': 0, 'tv-futbol': 2, 'tv-cbs': 3, 'tv-cadenas': 4, 'tv-nfl': 5, 'tv-mlb': 6,
  'tv-nba': 7, 'tv-noticias': 8, 'tv-estreno': 10, 'tv-cine4k': 11,
};
const sizes = {};
for (const [name, idx] of Object.entries(screens)) {
  const src = `${DIR}/${list[idx]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 48, width: meta.width, height: meta.height - 48 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

await sharp(path.join(root, 'tmp-src', 'h2.jpg')).resize({ width: 2600, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(out('sections', 'televo-hero.webp'));

const pool = [
  'filem/bf75b83425cb9b5d998ae005d5ee7147.webp', 'filem/new-movie1-e1736574874664.jpg.webp', 'filem/new-movie12-e1736575004499.jpg.webp',
  'filem/new-movie13-e1736575043741.jpg.webp', 'filem/new-movie18-e1736575106703.jpg.webp', 'filem/new-movie19-e1736575114454.jpg.webp',
  'filem/new-movie2-e1736574891758.jpg.webp', 'filem/new-movie20-e1736575123747.jpg.webp', 'filem/new-movie22-e1736575140704.jpg.webp',
  'filem/new-movie23-e1736575149450.jpg.webp', 'filem/new-movie24-e1736575160161.jpg.webp', 'filem/new-movie3-e1736574911385.jpg.webp',
  'filem/new-movie4-e1736574926107.jpg.webp', 'filem/new-movie5-e1736574938665.jpg.webp', 'filem/new-movie8-e1736574969539.jpg.webp',
  'movie/7R05LaU8Em2zN0LaAqEZMVCx3wb.webp', 'movie/c987gxFjXqYOxZEZKcTkS1ONTWH.webp', 'movie/iLhi3wqsLOdHB61vySJRm7y09XS.webp',
  'movie/hFborW6HmffKL05GIWlkTFdvVpN.webp', 'movie/iwCeOpuBtuTP1kLosqgniey5OvX.webp', 'movie/Lanterns-S01E.jpg',
  'movie/Mutiny-2026.jpg', 'movie/OBX-S05.jpg', 'movie/zqxIT48mWFsC4NSjGEHAcp1pjEo.webp',
];
for (let i = 0; i < pool.length; i++) {
  await sharp(`D:/iptv img/${pool[i]}`).resize(208, 312, { fit: 'cover', kernel: 'lanczos3' }).webp({ quality: 88 }).toFile(out('posters', `p${String(i + 1).padStart(2, '0')}.webp`));
}
console.log('listo');
