import { devices } from './devices';

/**
 * Guías de instalación, una por dispositivo. Los pasos son neutros respecto al reproductor:
 * el equipo de Televo IPTV indica a cada cliente qué tipo de acceso le corresponde
 * (Xtream Codes, M3U o portal MAG) y qué reproductor funciona mejor en su aparato.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Introduce tu acceso de Televo IPTV',
  body: `Usa el [tipo de acceso](${LOGIN}) que te enviamos por WhatsApp: Xtream Codes (dirección del servidor, usuario y contraseña) o un enlace M3U. Rellena casilla por casilla y con calma. Las claves distinguen mayúsculas y minúsculas, y un espacio de más tras la contraseña es la primera causa de un inicio de sesión fallido.`,
};

const firstLoadStep = {
  title: 'Espera a la lista y marca tus favoritos',
  body: 'En el primer acceso el reproductor descarga la lista de canales y la guía de programación, lo que puede tardar uno o dos minutos. Cuando termine, abre un grupo, reproduce un canal y marca con una estrella los que más ves para que suban al principio.',
};

const sharedRequirements = [
  'Un plan o una prueba de Televo IPTV activos, con el acceso que te enviamos por WhatsApp',
  'Una conexión a internet estable (en una tele, el cable de red gana al wifi)',
  'Algo de espacio libre para una aplicación de reproductor',
];

const sharedFixes = [
  {
    q: 'El reproductor rechaza mi acceso',
    a: 'Escribe los datos a mano en lugar de pegarlos. Fíjate en las mayúsculas, en un cero que en realidad es la letra O y en que la dirección del servidor debe empezar por http:// y llevar su puerto. ¿Sigue sin ir? Envíanos una captura desde la [página de contacto](/contact/).',
  },
  {
    q: 'Los canales se congelan o van a tirones',
    a: `Reinicia el aparato y el router, usa cable si puedes y pausa las descargas grandes de la red. Comprueba que no superas las pantallas de [tu plan](/pricing/). La [guía de cortes](${BUFFER}) enumera todas las comprobaciones.`,
  },
  {
    q: 'La guía de programación está vacía',
    a: 'Los datos de la guía pueden tardar unos minutos tras el primer acceso. Si sigue en blanco, elige Actualizar EPG o Actualizar guía en los ajustes del reproductor. La [solución a la guía vacía](/support/troubleshooting/#empty-guide) da más detalles.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `Un Fire TV Stick convierte casi cualquier televisor con HDMI en una pantalla de Televo IPTV. Instala un reproductor de la Amazon Appstore, escribe tu [acceso](${LOGIN}) una sola vez y los canales te esperarán cada vez que enciendas la tele.`,
    requirements: ['Un Fire TV Stick, un Fire TV Cube o un televisor Fire TV con sesión iniciada en una cuenta de Amazon'],
    steps: [
      { title: 'Elige Buscar y luego Búsqueda', body: 'En la pantalla de inicio de Fire TV ve a Buscar y abre Búsqueda. También puedes mantener pulsado el botón del micrófono del mando y decir el nombre del reproductor que te sugerimos.' },
      { title: 'Descarga el reproductor', body: 'En la página de la app pulsa Obtener o Descargar y espera a que el botón diga Abrir. ¿No sabes cuál elegir? [Pregúntanos](/contact/) antes de instalar nada.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'El reproductor va a tirones o se cierra', a: 'Abre Ajustes, Aplicaciones, Administrar aplicaciones instaladas, elige el reproductor y pulsa Borrar caché y Forzar detención. Reinicia el stick en Ajustes, Mi Fire TV. Un stick casi lleno suele ser la causa, así que quita las apps que nunca abres.' },
    ],
  },
  'android-tv': {
    intro: 'Los televisores Android TV y Google TV, Chromecast con Google TV y NVIDIA Shield descargan los reproductores de Google Play. Una vez dentro, Televo IPTV se siente como cualquier app de canales integrada, y el mismo acceso sirve también en [móviles Android](/installation/android/).',
    requirements: ['Un dispositivo Android TV o Google TV con una cuenta de Google iniciada'],
    steps: [
      { title: 'Abre Google Play', body: 'En Google TV abre la pestaña Aplicaciones y elige Buscar aplicaciones. En modelos antiguos de Android TV, abre Play Store desde la fila de apps.' },
      { title: 'Instala el reproductor', body: 'Busca el reproductor que te indicamos o el de la [página de primeros pasos](/support/getting-started/), pulsa Instalar y luego Abrir.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La app se queda colgada en la pantalla de inicio', a: 'Ve a Ajustes, Aplicaciones, elige el reproductor y borra su caché y sus datos. Reinicia desde Ajustes, Sistema, Reiniciar y vuelve a iniciar sesión.' },
    ],
  },
  'samsung-tv': {
    intro: 'Las Smart TV de Samsung usan Tizen y tienen una tienda con varios reproductores IPTV. Algunos aceptan el acceso de Televo IPTV directamente en la tele y otros muestran un código de dispositivo que activas en la web del reproductor que te indicamos.',
    requirements: ['Una Smart TV Samsung (Tizen) conectada a internet y con una cuenta de Samsung iniciada'],
    steps: [
      { title: 'Abre Apps en Smart Hub', body: 'Pulsa Inicio en el mando, elige Apps y usa la lupa para buscar el reproductor que te indicamos.' },
      { title: 'Instala y abre', body: 'Elige Instalar y después Abrir. Si la aplicación muestra un ID de dispositivo o una dirección MAC en lugar de un formulario de acceso, anótalo para el paso siguiente.' },
      { title: 'Activa la tele o inicia sesión', body: 'En las apps con código de dispositivo, entra en la web del reproductor desde un móvil u ordenador, escribe el código y añade tu enlace M3U o tus datos Xtream de Televo IPTV. Si no, escribe el acceso directamente en la tele.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'El reproductor no aparece en la tienda', a: 'El catálogo varía según el país y el año del modelo. Pídenos una alternativa que funcione en tu tele o conecta un [Firestick](/installation/firestick/) al HDMI libre, que cuesta poco y evita el problema.' },
    ],
  },
  'lg-tv': {
    intro: 'Los televisores LG usan webOS y la LG Content Store. Instala un reproductor allí y Televo IPTV se verá en la tele sin cajas extra. Los pasos se parecen a los de las [teles Samsung](/installation/samsung-tv/).',
    requirements: ['Una Smart TV LG (webOS) conectada a internet'],
    steps: [
      { title: 'Abre la LG Content Store', body: 'Pulsa Inicio en el mando Magic Remote y abre la LG Content Store. En algunos modelos se llama Apps.' },
      { title: 'Instala el reproductor', body: 'Busca el reproductor que te sugerimos, elige Instalar y ábrelo desde la barra de inicio cuando termine.' },
      { title: 'Registra la tele o inicia sesión', body: 'Si la app muestra una dirección MAC o una clave de dispositivo, regístrala en la web del reproductor junto con tu lista de Televo IPTV. Si no la muestra, escribe tu acceso y listo.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'El deporte rápido se ve entrecortado', a: `Desactiva TruMotion (suavizado de movimiento) en los ajustes de imagen y usa cable de red si puedes. La [guía de cortes](${BUFFER}) explica por qué una conexión por cable ayuda.` },
    ],
  },
  'apple-tv': {
    intro: 'En Apple TV, Televo IPTV funciona con un reproductor de la App Store y se maneja con el mando Siri Remote, uno de los montajes más ordenados para el salón. Los demás aparatos tienen su propia página entre las [guías de instalación](/installation/).',
    requirements: ['Un Apple TV HD o Apple TV 4K con una versión actual de tvOS'],
    steps: [
      { title: 'Abre la App Store', body: 'Desde la pantalla de inicio abre la App Store y elige Buscar.' },
      { title: 'Descarga el reproductor', body: 'Busca el reproductor que te indicamos, elige Obtener y ábrelo cuando termine la descarga.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La app no arranca tras una actualización de tvOS', a: 'Mantén pulsado el botón TV y elige Reiniciar, o ve a Ajustes, Sistema, Reiniciar. Si no funciona, borra la app y vuelve a instalarla, y [avísanos](/contact/) si se repite.' },
    ],
  },
  mag: {
    intro: `Una caja MAG no necesita aplicaciones. Carga Televo IPTV desde un portal que reconoce la caja por su dirección MAC. Vinculamos la caja a tu plan y te enviamos una [dirección de portal](${LOGIN}) para sus ajustes.`,
    requirements: ['Una caja MAG conectada a la tele y a internet', 'La dirección MAC impresa debajo de la caja (normalmente empieza por 00:1A:79)'],
    steps: [
      { title: 'Envía la dirección MAC', body: 'Copia la dirección MAC de la etiqueta y envíala a Televo IPTV [por WhatsApp](/contact/). La asociamos a tu plan y te respondemos con la dirección del portal.' },
      { title: 'Abre los ajustes del portal', body: 'En la caja ve a Ajustes, Ajustes del sistema, Servidores, Portales.' },
      { title: 'Escribe el portal', body: 'Llama al Portal 1 Televo IPTV, escribe la dirección del portal exactamente como te la enviamos y pulsa OK.' },
      { title: 'Reinicia la caja', body: 'Elige Reiniciar portal o desenchufa la caja diez segundos. La lista de canales de Televo IPTV se carga durante el arranque.' },
    ],
    troubleshooting: [
      { q: 'Al arrancar sale un error de autenticación', a: `Compara la dirección MAC que enviaste con la de la etiqueta carácter a carácter, revisa que la dirección del portal no tenga erratas y reinicia. La respuesta sobre los [tipos de acceso](${LOGIN}) explica los portales.` },
    ],
  },
  iphone: {
    intro: 'Con un reproductor de la App Store, Televo IPTV viaja con tu iPhone o iPad: la cocina, la terraza o un hotel en el extranjero. En casa combina muy bien con [Apple TV](/installation/apple-tv/).',
    requirements: ['Un iPhone o iPad con una versión reciente de iOS o iPadOS'],
    steps: [
      { title: 'Instala un reproductor', body: 'Abre la App Store, busca el reproductor que te sugerimos y toca Obtener.' },
      loginStep,
      firstLoadStep,
      { title: 'Opcional: llévalo a la tele', body: 'La mayoría de reproductores admiten AirPlay. Toca el icono de AirPlay en la app o abre el Centro de control y elige Duplicar pantalla.' },
    ],
    troubleshooting: [
      { q: 'El vídeo se corta con datos móviles', a: `Abre Ajustes, Datos móviles y permite que el reproductor use datos. La tele en directo gasta mucho, y la [guía de cortes](${BUFFER}) explica cómo reducir el consumo.` },
    ],
  },
  android: {
    intro: `Google Play tiene muchos reproductores IPTV para móviles y tabletas Android, así que Televo IPTV puede ir a cualquier sitio donde tengas una [conexión estable](${BUFFER}).`,
    requirements: ['Un móvil o una tableta Android con Google Play'],
    steps: [
      { title: 'Instala un reproductor', body: 'Abre Google Play, busca el reproductor que te recomendamos y toca Instalar.' },
      loginStep,
      firstLoadStep,
      { title: 'Opcional: envíalo a la tele', body: 'Si el reproductor admite Chromecast, toca el icono de enviar mientras ves un canal y elige tu televisor.' },
    ],
    troubleshooting: [
      { q: 'La reproducción se para al apagarse la pantalla', a: 'Abre Ajustes, Aplicaciones, tu reproductor, Batería y permite el uso sin restricciones en segundo plano.' },
    ],
  },
  windows: {
    intro: 'En un PC con Windows puedes usar un reproductor IPTV de la Microsoft Store o abrir tu lista en un reproductor multimedia como VLC. La [guía para Mac](/installation/mac/) es casi idéntica.',
    requirements: ['Un PC con Windows 10 u 11'],
    steps: [
      { title: 'Elige un reproductor', body: 'Instala desde la Microsoft Store el reproductor IPTV que te sugerimos o descarga VLC desde su web oficial.' },
      { title: 'Abre la lista', body: `En un reproductor IPTV, inicia sesión como se explica en el paso siguiente. En VLC elige Medio, Abrir ubicación de red, pega tu [enlace M3U](${LOGIN}) y pulsa Reproducir.` },
      loginStep,
      { title: 'Recorre la parrilla', body: 'En VLC pulsa Ctrl + L para ver la lista completa. Un reproductor IPTV específico añade grupos, favoritos y la guía de programación.' },
    ],
    troubleshooting: [
      { q: 'VLC solo reproduce un canal', a: 'Abre Ver, Lista de reproducción (Ctrl + L) para ver todos los canales y moverte entre ellos.' },
    ],
  },
  mac: {
    intro: 'En un Mac puedes ver Televo IPTV con un reproductor nativo de la Mac App Store o abrir la lista en VLC, igual que en un [PC con Windows](/installation/windows/).',
    requirements: ['Un Mac con una versión reciente de macOS'],
    steps: [
      { title: 'Elige un reproductor', body: 'Instala desde la Mac App Store el reproductor que te recomendamos o descarga VLC desde su web oficial.' },
      { title: 'Abre la lista', body: `En un reproductor IPTV, introduce tu acceso de Televo IPTV. En VLC elige Archivo, Abrir red, pega tu [enlace M3U](${LOGIN}) y pulsa Abrir.` },
      loginStep,
      { title: 'Recorre la parrilla', body: 'En VLC abre Ventana, Lista de reproducción para ver todos los canales. Los reproductores específicos añaden grupos, favoritos y guía.' },
    ],
    troubleshooting: [
      { q: 'macOS bloquea la aplicación', a: 'Las apps de fuera de la App Store pueden requerir aprobación en Ajustes del Sistema, Privacidad y seguridad. Descarga solo desde la App Store o la web del desarrollador y [pregúntanos](/contact/) si dudas de una fuente.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `Cómo instalar IPTV en ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `¿Qué reproductor va mejor en ${d.short}?`,
          a: 'Las apps cambian deprisa, así que el [equipo de Televo IPTV](/contact/) te indica la que mejor funciona hoy en tu modelo exacto. Pregúntanos por WhatsApp cuando quieras.',
        },
        {
          q: `¿Basta un plan para ${d.short} y mis otros dispositivos?`,
          a: 'Sí. Instala el reproductor en todos los aparatos que tengas. Cuántos pueden ver a la vez depende de las [pantallas de tu plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
