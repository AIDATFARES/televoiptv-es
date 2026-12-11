/**
 * Televo IPTV: configuración de precios (todos los precios de la web salen de aquí).
 *
 * - `price: null` muestra "Precio a consultar" y el botón abre WhatsApp para ese plan.
 * - `enabled: false` oculta una duración en toda la web (tarjetas, formulario de pedido).
 * - `compareAtPrice` solo se muestra si es un precio anterior real y mayor que `price`.
 * - El ahorro frente al plan más corto se CALCULA, nunca se escribe a mano.
 *
 * Precios en euros para España, fijados según 4-5 vendedores IPTV españoles
 * (3 meses: 24-39 €, 6 meses: 36-49 €, 12 meses: 55-69 €).
 * 2 pantallas = 2 veces el precio de 1 pantalla con un 10 % de descuento en los planes de 3, 6 y 12 meses.
 * 3 pantallas = 3 veces el precio de 1 pantalla.
 * Los planes de 1 mes y 24 meses están desactivados (se conservan los precios).
 */

export const pricingConfig = {
  currency: 'EUR',
  currencySymbol: '€',
  deviceOptions: [1, 2, 3],
  defaultDevices: 1,

  durations: [
    { id: '1-month', months: 1, label: '1 mes', enabled: false },
    { id: '3-months', months: 3, label: '3 meses', enabled: true },
    { id: '6-months', months: 6, label: '6 meses', enabled: true },
    { id: '12-months', months: 12, label: '12 meses', enabled: true },
    { id: '24-months', months: 24, label: '24 meses', enabled: false },
  ],

  /** prices[pantallas][durationId] */
  prices: {
    1: {
      '1-month': { price: 11.99, compareAtPrice: null },
      '3-months': { price: 24.99, compareAtPrice: null },
      '6-months': { price: 39.99, compareAtPrice: null },
      '12-months': { price: 59.99, compareAtPrice: null },
      '24-months': { price: 99.99, compareAtPrice: null },
    },
    2: {
      '1-month': { price: 23.98, compareAtPrice: null },
      '3-months': { price: 44.98, compareAtPrice: 49.98 }, // 2 × 24,99 = 49,98, menos 10 %
      '6-months': { price: 71.98, compareAtPrice: 79.98 }, // 2 × 39,99 = 79,98, menos 10 %
      '12-months': { price: 107.98, compareAtPrice: 119.98 }, // 2 × 59,99 = 119,98, menos 10 %
      '24-months': { price: 199.98, compareAtPrice: null },
    },
    3: {
      '1-month': { price: 35.97, compareAtPrice: null },
      '3-months': { price: 74.97, compareAtPrice: null },
      '6-months': { price: 119.97, compareAtPrice: null },
      '12-months': { price: 179.97, compareAtPrice: null },
      '24-months': { price: 299.97, compareAtPrice: null },
    },
  },

  /** Plan destacado (id de duración) o null. */
  highlightedDuration: '12-months',
  badges: {
    '12-months': 'El más elegido',
  },

  /**
   * Prestaciones incluidas en todos los planes. Las que llevan `requires`
   * solo se muestran si ese hecho de config/site.js está confirmado.
   */
  features: [
    { text: 'Más de 50.000 canales en directo de todo el mundo' },
    { text: 'Más de 200.000 películas y series bajo demanda', requires: 'vodCount' },
    { text: 'Imagen 4K Ultra HD y Full HD', requires: 'maxQuality' },
    { text: 'Guía de programación (EPG) con ahora y a continuación', requires: 'epgAvailable' },
    { text: 'Acceso por Xtream Codes, lista M3U o portal MAG' },
    { text: 'Apps para Smart TV, Fire TV, MAG, móvil y ordenador' },
    { text: 'Atención por WhatsApp con personas, 24 h', requires: 'supportHours' },
    { text: 'Ver en diferido canales seleccionados', requires: 'catchUpAvailable' },
  ],
};

/**
 * Paquetes de créditos para revendedores.
 * 1 crédito = 1 mes de servicio para una conexión de cliente.
 */
export const resellerConfig = {
  enabled: true,
  creditMeaning: '1 crédito = 1 mes de servicio para una conexión de cliente',
  packages: [
    { credits: 120, price: 369 },
    { credits: 240, price: 739 },
    { credits: 360, price: 1109 },
    { credits: 480, price: 1479 },
    { credits: 600, price: 1849 },
  ],
};
