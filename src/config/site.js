/**
 * Televo IPTV: configuración central del negocio.
 *
 * Todo lo que la web afirma sobre el negocio se lee de este archivo (o de ./pricing.js).
 * `null` significa "sin confirmar": la interfaz oculta el valor en lugar de inventarlo.
 */

export const site = {
  name: 'Televo IPTV',
  shortName: 'Televo IPTV',
  /** Otras grafías que la gente escribe en el buscador (datos estructurados, nombre del sitio en Google). */
  alternateNames: ['TelevoIPTV', 'Televo TV', 'Televo', 'Televo IPTV España', 'televoiptv.es'],
  /** Fecha de la última actualización relevante (lastmod del sitemap). */
  contentUpdated: '2026-12-11',
  /** Códigos de verificación de buscadores: pegar solo el valor de content="…". */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // razón social, cuando esté confirmada
  /** www es el host canónico. Nunca mezclarlo con el dominio sin www. */
  url: 'https://www.televoiptv.es',
  locale: 'es',
  ogLocale: 'es_ES',
  tagline: 'Canales en directo, fútbol, cine y series en hasta 4K, en las pantallas que ya tienes en casa.',
  description:
    'Televo IPTV: la mejor suscripción IPTV en España, con más de 50.000 canales y más de 200.000 películas y series en 4K. Prueba gratis y soporte por WhatsApp 24 h.',
  ogImage: '/og/televo-share.png',
  themeColor: '#1d0a10',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // añadir un buzón real cuando exista
  },

  social: [], // solo perfiles reales
};

/** Hechos confirmados. `null` = sin confirmar → oculto. Nunca rellenar con estimaciones. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99,9 %',
  maxQuality: '4K Ultra HD y Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24 h',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // se pide por WhatsApp
  jurisdiction: null,
  servingRegions: ['España', 'Europa'],
};

/** Mensajes de WhatsApp rellenados, por contexto. */
export const whatsappMessages = {
  general: 'Hola Televo IPTV, ¿me podéis explicar vuestros planes de IPTV?',
  header: 'Hola Televo IPTV, tengo una duda antes de pedir.',
  support: 'Hola Televo IPTV, necesito ayuda con la instalación.',
  help: (topic) => `Hola Televo IPTV, he leído "${topic}" en el centro de ayuda y sigo necesitando ayuda.`,
  installation: (device) => `Hola Televo IPTV, ¿me ayudáis a instalar el servicio en mi ${device}?`,
  plan: (planLabel, devices) =>
    `Hola Televo IPTV, quiero el plan de ${planLabel} para ${devices} ${devices > 1 ? 'pantallas' : 'pantalla'}. ¿Cómo seguimos?`,
  planPrice: (planLabel, devices, price) =>
    `Hola Televo IPTV, quiero el plan de ${planLabel} para ${devices} ${devices > 1 ? 'pantallas' : 'pantalla'} por ${price}. ¿Cómo seguimos?`,
  channels: 'Hola Televo IPTV, ¿podéis comprobar si algunos canales que veo están en vuestra lista?',
  category: (name) => `Hola Televo IPTV, quiero saber más sobre vuestra sección de ${name}.`,
  freeTrial: 'Hola Televo IPTV, quiero probar el servicio con una prueba gratis.',
  reseller: (credits, price) =>
    credits
      ? `Hola Televo IPTV, me interesa el paquete de revendedor de ${credits} créditos (${price}).`
      : 'Hola Televo IPTV, quiero información sobre el programa de revendedores.',
  resellerDemo: 'Hola Televo IPTV, ¿puedo ver una demo del panel de revendedor antes de comprar créditos?',
  footer: 'Hola Televo IPTV, tengo una pregunta para el equipo.',
};
