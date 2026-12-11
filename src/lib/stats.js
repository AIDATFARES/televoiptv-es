import { facts } from '@/config/site';


/** Cifras principales del servicio: solo hechos confirmados de config/site.js; se oculta una cifra si su valor es null. */
export function serviceStats() {
  const num = (n) => n.toLocaleString('es-ES', { useGrouping: 'always' });
  return [
    facts.maxQuality && { value: '4K y FHD', label: 'Emisiones en alta definición' },
    facts.channelCount && { value: `${num(facts.channelCount)}+`, label: 'Canales de TV en directo' },
    facts.vodCount && { value: `${num(facts.vodCount)}+`, label: 'Películas y series a la carta' },
    facts.serverUptime && { value: facts.serverUptime, label: 'Disponibilidad de los servidores' },
  ].filter(Boolean);
}
