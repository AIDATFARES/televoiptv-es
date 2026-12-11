/** Bloques de marketing. Cada afirmación de este archivo debe seguir siendo cierta para Televo IPTV. */
import SIZE from './screen-sizes.json'; // tamaño en píxeles de cada captura procesada (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Secciones de la parrilla (inicio + /channels/). Solo se publican los totales confirmados, nunca cifras por sección. */
export const categoryTabs = [
  { id: 'all', label: 'Todas las secciones' },
  { id: 'sport', label: 'Deportes' },
  { id: 'screen', label: 'Cine y series' },
  { id: 'live', label: 'Noticias y cadenas' },
  { id: 'family', label: 'Infantil y familia' },
  { id: 'world', label: 'TV del mundo' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Fútbol en cada jornada', text: 'Ligas nacionales, eliminatorias europeas y torneos internacionales, con cada partido anotado en la guía para que lo veas venir.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, MLB y NHL', text: 'Las grandes ligas americanas en cadenas deportivas, con canales extra partido a partido que aparecen en los días de competición.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motor y deportes de combate', text: 'Fines de semana de Gran Premio, boxeo y carteleras de MMA en carpetas propias, para no buscar a ciegas un sábado por la noche.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Cine de una biblioteca de más de 200.000 títulos', text: 'Estrenos y clásicos de siempre, cada uno con su carátula, su nota y una sinopsis corta antes de darle al play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, temporada a temporada', text: 'Las series se organizan por temporadas y episodios: empiezas por el piloto o saltas al capítulo siguiente al último que viste.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Un apartado propio en 4K', text: 'Los canales y títulos en Ultra HD están reunidos en un grupo, con copias en Full HD al lado para conexiones lentas y televisores antiguos.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Informativos a todas horas', text: 'Boletines nacionales e internacionales desde primera hora hasta la noche, y cobertura en directo cuando salta una noticia.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Cadenas nacionales y autonómicas', text: 'Las cadenas principales y las emisoras regionales ordenadas por grupos, cada una con lo que emiten ahora y lo siguiente.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentales, música y estilo de vida', text: 'Naturaleza, viajes, cocina, telerrealidad y música para las noches en las que no hay partido importante.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Canales infantiles', text: 'Los dibujos animados y los canales para niños viven en una carpeta aparte, y la mayoría de reproductores permiten separarla de los grupos de adultos.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Noches de cine en familia', text: 'Películas de animación y para todos los públicos en la biblioteca a la carta, listas para una tarde de lluvia.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Canales de otros países', text: 'Paquetes de Europa, Latinoamérica, África, Oriente Medio y Asia, útiles en casas donde se habla más de un idioma.' },
];

export const steps = [
  { n: 1, title: 'Elige un plan', text: 'Escoge 1, 2 o 3 pantallas y una tarjeta de 3, 6 o 12 meses en la [página de precios](/pricing/), o pide antes una [prueba gratis](/free-trial/).', href: '/pricing/', cta: 'Comparar los planes' },
  { n: 2, title: 'Envía el mensaje por WhatsApp', text: `El formulario escribe el mensaje por ti. Cuando se acuerda el pago, tu [acceso Xtream, M3U o MAG](${LOGIN}) llega en el mismo chat.`, href: '/order/', cta: 'Abrir el formulario de pedido' },
  { n: 3, title: 'Entra y empieza a ver', text: 'Sigue la [guía de tu dispositivo](/installation/), introduce los datos y la lista de canales se carga. Si te atascas, alguien responde por WhatsApp.', href: '/installation/', cta: 'Buscar tu guía de instalación' },
];

/** Solo opiniones reales de clientes. Vacío hasta que existan opiniones reales y con permiso. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'Todas las capturas' },
  { id: 'sport', label: 'Deporte en directo' },
  { id: 'live', label: 'Noticias y TV' },
  { id: 'vod', label: 'Cine y series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Capturas reales del reproductor (barra de título recortada, ampliadas a 1920 px). Los textos describen solo lo que se ve. */
export const screens = [
  { id: 'peliculas-grid', cat: 'vod', tag: 'Cine', image: S('tv-peliculas'), title: 'Estantería de películas con carátulas', text: 'Una cuadrícula de carátulas con título, año y nota, dentro de una carpeta de cine a la carta, con más categorías en la columna izquierda.' },
  { id: 'futbol-directo', cat: 'sport', tag: 'Fútbol', image: S('tv-futbol'), title: 'Un partido de fútbol en directo', text: 'Un encuentro en la ventana de vista previa junto a una lista de canales deportivos con su programación actual.' },
  { id: 'nbc-cadena', cat: 'live', tag: 'Cadenas', image: S('tv-cadenas'), title: 'Grupo de cadenas con guía de programación', text: 'Una lista de emisoras con la hora y el programa de cada una, y la emisión seleccionada en la vista previa.' },
  { id: 'nfl-paquete', cat: 'sport', tag: 'Fútbol americano', image: S('tv-nfl'), title: 'Un paquete NFL con un canal por partido', text: 'Un grupo de fútbol americano donde cada encuentro tiene su propio canal numerado, con una jugada en directo en la vista previa.' },
  { id: 'mlb-paquete', cat: 'sport', tag: 'Béisbol', image: S('tv-mlb'), title: 'Béisbol con un canal para cada partido', text: 'Un paquete MLB con un lanzador en plena acción y cada partido como una entrada distinta de la lista.' },
  { id: 'nba-paquete', cat: 'sport', tag: 'Baloncesto', image: S('tv-nba'), title: 'Un paquete NBA con canales numerados', text: 'Baloncesto en la vista previa grande y, a la izquierda, una lista de canales con cada encuentro por separado.' },
  { id: 'noticias-red', cat: 'live', tag: 'Noticias', image: S('tv-noticias'), title: 'Un grupo de canales de noticias', text: 'Una serie dramática en pantalla y una columna de cadenas informativas con su programa en emisión.' },
  { id: 'estreno-accion', cat: 'vod', tag: 'Estrenos', image: S('tv-estreno'), title: 'Una película reproduciéndose en el reproductor', text: 'Una película de acción abierta en el reproductor integrado, con los controles de pausa, avance y volumen debajo.' },
  { id: 'peli-4k', cat: 'vod', tag: 'Cine 4K', image: S('tv-cine4k'), title: 'Una película de la carpeta 4K', text: 'Una película reproduciéndose desde una carpeta de películas en 4K, con las categorías a la carta a la izquierda.' },
];

/** Cifras destacadas (solo hechos confirmados; ver config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50.000+', label: 'canales en directo' },
  { icon: 'film', value: '200.000+', label: 'películas y series' },
  { icon: 'spark', value: '4K y FHD', label: 'calidad de imagen' },
  { icon: 'shield', value: '99,9 %', label: 'disponibilidad de servidores' },
  { icon: 'epg', value: 'EPG', label: 'guía de TV integrada' },
  { icon: 'screens', value: '1–3', label: 'pantallas por plan' },
  { icon: 'chat', value: '24 h', label: 'ayuda por WhatsApp' },
  { icon: 'globe', value: 'España y Europa', label: 'zonas de servicio' },
];

export const features = [
  { icon: 'spark', title: '4K cuando la señal lo permite', text: 'Muchos canales y títulos llegan en 4K Ultra HD y el resto en Full HD. Lo que veas al final depende también del origen, de tu pantalla y de [tu conexión](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'Una guía dentro del reproductor', text: 'En los reproductores compatibles, la [guía EPG](/support/troubleshooting/#empty-guide) muestra ahora y a continuación de un vistazo, y dejas de zapear para encontrar el partido.' },
  { icon: 'devices', title: 'Sin comprar aparatos nuevos', text: 'Instala un reproductor en un [dispositivo que ya tienes](/devices/): Fire TV, Smart TV, Apple TV, MAG, móvil, tableta u ordenador.' },
  { icon: 'doc', title: 'Xtream, M3U o portal MAG', text: `Usa el acceso que prefiera tu aplicación. La respuesta sobre los [tipos de acceso](${LOGIN}) explica los tres con palabras sencillas.` },
  { icon: 'grid', title: 'Una lista que se lee de un vistazo', text: 'Deporte, noticias, cine, infantil y TV del mundo se agrupan por tipo y país, así que la [lista de canales](/channels/) se recorre rápido.' },
  { icon: 'screens', title: 'De una a tres pantallas', text: 'Elige cuántas pantallas ven a la vez. El reproductor puede estar en más dispositivos; tu [plan](/pricing/) solo limita las emisiones simultáneas.' },
  { icon: 'chat', title: 'Te atiende una persona', text: 'Escribe al [equipo de soporte](/support/) por WhatsApp a cualquier hora. Alguien revisa tu instalación y responde con una solución, no con una plantilla.' },
  { icon: 'gift', title: 'Prueba antes de pagar', text: 'Pide una [prueba gratis](/free-trial/) y juzga la imagen en tu propia tele y con tu fibra antes de gastar nada.' },
];

/** Garantías breves junto a los planes. */
export const promises = [
  { icon: 'gift', title: 'Prueba gratis a petición', text: 'Una [prueba gratis](/free-trial/) te deja probar Televo IPTV en tu pantalla antes de pedir.' },
  { icon: 'plans', title: 'El total está en la tarjeta', text: '[Cada plan](/pricing/) muestra duración, pantallas y precio completo. Sin permanencia y sin extras después.' },
  { icon: 'shield', title: '5 días de reembolso', text: 'Si un fallo técnico impide ver y soporte no logra arreglarlo, la [política de reembolso](/refund-policy/) cubre tus primeros 5 días.' },
  { icon: 'globe', title: 'Pensado para España', text: 'Hecho para espectadores de España y Europa, con canales de todo el mundo y la parrilla ordenada en castellano.' },
];
