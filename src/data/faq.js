export const faqCategories = [
  {
    id: 'basics',
    title: 'Sobre Televo IPTV',
    items: [
      { q: '¿Qué es exactamente Televo IPTV?', a: 'Televo IPTV es una suscripción IPTV: televisión, cine y series que llegan por tu conexión a internet en lugar de por antena, parabólica o decodificador. Instalas una app de reproductor en una tele, un stick, un móvil o un ordenador e inicias sesión con el acceso que te enviamos. Cada dispositivo habitual tiene su [guía de instalación](/installation/).' },
      { q: '¿Se escribe Televo IPTV, TelevoIPTV o Televo TV?', a: 'La gente lo escribe de todas esas formas: Televo IPTV, TelevoIPTV, Televo TV o simplemente Televo. Todas se refieren al mismo servicio, y estás en su web oficial para España, televoiptv.es.' },
      { q: '¿Qué incluye una suscripción?', a: 'Todos los planes abren más de 50.000 canales en directo, más de 200.000 películas y series, emisiones en 4K y Full HD y una guía de programación. Los planes solo se diferencian en la duración y en cuántas pantallas pueden ver a la vez. La [página de canales](/channels/) muestra cómo está organizada la parrilla.' },
      { q: '¿Puedo probar Televo IPTV antes de pagar?', a: 'Sí. Envía una [solicitud de prueba gratis](/free-trial/) y el equipo responde por WhatsApp con un acceso de prueba para que veas la imagen en tu tele y con tu fibra.' },
      { q: '¿Para qué países está pensado?', a: 'El servicio está pensado para hogares de España y del resto de Europa, y la parrilla incluye también canales de muchas otras partes del mundo. ¿Vives en otro sitio? [Pregúntanos antes](/contact/) para confirmar que funciona bien en tu zona.' },
    ],
  },
  {
    id: 'plans',
    title: 'Planes y pantallas',
    items: [
      { q: '¿Qué duraciones y precios hay?', a: 'Hay planes de 3, 6 y 12 meses, y cuanto más largo es el plan, menos pagas al mes. Los precios completos de 1, 2 y 3 pantallas están en la [página de precios](/pricing/), en euros y sin cargos ocultos.' },
      { q: '¿Qué significan las pantallas de un plan?', a: 'Son las emisiones que pueden ver a la vez con el mismo acceso. Puedes instalar el reproductor en todos los aparatos que quieras; el plan solo limita cuántos reproducen al mismo tiempo. Dos pantallas cuestan un 10 % menos que dos planes de una pantalla.' },
      { q: '¿Hay permanencia o renovación automática?', a: 'No. Cada plan es un pago por la duración elegida y no se renueva solo, porque esta web no guarda datos de tarjeta. Antes de que acabe, escribes al equipo y eliges la siguiente duración.' },
      { q: '¿Puedo cambiar de plan más adelante?', a: 'Sí. Escribe al [equipo](/contact/) con tu plan actual y te explica cómo pasar a más pantallas o a una duración distinta.' },
      { q: '¿Qué plan me conviene?', a: 'Si es tu primera vez, empieza por la prueba gratis y después elige 3 meses; si ya sabes que te gusta, el de 12 meses sale más barato al mes. La [guía para elegir plan](/blog/choose-iptv-plan/) hace las cuentas paso a paso.' },
    ],
  },
  {
    id: 'devices',
    title: 'Dispositivos y reproductores',
    items: [
      { q: '¿En qué dispositivos funciona?', a: 'En Fire TV y Firestick, Android TV y Google TV, Smart TV Samsung y LG, Apple TV, cajas MAG, iPhone, iPad, móviles y tabletas Android, y ordenadores con Windows o Mac. Mira la [lista de dispositivos](/devices/) para ver cada uno.' },
      { q: '¿Necesito comprar alguna caja o decodificador?', a: 'No. Con una tele que ya tenga apps, o con un Firestick barato, basta. No hay antena, parabólica ni técnico a domicilio.' },
      { q: '¿Qué reproductor debo usar?', a: 'Depende de tu aparato. Cuando pides tu acceso, el equipo te indica un reproductor que funciona bien hoy en tu modelo, y la [guía de instalación](/installation/) te lleva paso a paso.' },
    ],
  },
  {
    id: 'setup',
    title: 'Instalación y acceso',
    items: [
      { q: '¿Qué tipo de acceso recibiré?', a: 'Según tu aparato, un acceso Xtream Codes (servidor, usuario y contraseña), un enlace M3U o un portal MAG. La explicación completa está en la [respuesta sobre los tipos de acceso](/support/getting-started/#login-types).' },
      { q: '¿Cuánto tarda la instalación?', a: 'Instalar el reproductor y escribir el acceso suele llevar unos minutos. La primera carga de la lista de canales y de la guía puede tardar uno o dos minutos más.' },
      { q: '¿Y si no consigo instalarlo?', a: 'Escribe al [equipo de soporte](/support/) por WhatsApp. Una persona te ayuda paso a paso con tu aparato, a cualquier hora.' },
    ],
  },
  {
    id: 'payment',
    title: 'Pagos y reembolsos',
    items: [
      { q: '¿Cómo se paga?', a: 'Haces el pedido por WhatsApp y el equipo te confirma el total y la forma de pago en ese chat. En esta web no se introducen datos de pago.' },
      { q: '¿Puedo pedir un reembolso?', a: 'Si un fallo técnico te impide ver y soporte no logra arreglarlo, tienes 5 días desde la compra para pedirlo. Las condiciones están en la [política de reembolso](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Problemas de reproducción',
    items: [
      { q: 'La imagen se corta o se congela. ¿Qué hago?', a: 'Reinicia el aparato y el router, usa cable en lugar de wifi y pausa otras descargas. La [guía de cortes](/blog/fix-iptv-buffering/) repasa cada comprobación en orden.' },
      { q: 'Un canal concreto no funciona', a: 'Prueba otros canales para saber si el fallo es solo de ese. Si lo es, envíanos su nombre exacto por WhatsApp y lo revisamos. Más soluciones en el [centro de ayuda](/support/troubleshooting/).' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: '¿La prueba es gratis de verdad?', a: 'Sí. No se cobra nada ni se pide tarjeta. Solo pagas si después decides contratar un [plan](/pricing/).' },
  { q: '¿Qué puedo usar durante la prueba?', a: 'Un acceso de prueba a la misma parrilla que tiene un cliente de pago, para que compruebes los canales en directo, la guía de programación y el 4K en tu tele y con tu conexión.' },
  { q: '¿Cuánto dura?', a: 'El equipo te indica la duración exacta en el chat de WhatsApp cuando envía el acceso. Es suficiente para probar tus canales favoritos y tu fibra.' },
  { q: '¿Qué debería comprobar?', a: 'Abre los canales que más ves, reproduce un título en 4K, mira la guía de programación y usa la app en el aparato donde vas a ver de verdad. Si algo va a tirones, la [guía de cortes](/blog/fix-iptv-buffering/) te ayuda.' },
  { q: '¿Cómo la pido?', a: 'Rellena el formulario breve de esta página. Abre WhatsApp con tus respuestas ya escritas y solo tienes que enviarlas.' },
];

export const resellerFaq = [
  { q: '¿Cuánto vale un crédito?', a: 'Un crédito cubre un mes de una conexión de cliente. Una línea de 12 meses y una pantalla gasta 12 créditos; una de 3 meses y dos pantallas, 6.' },
  { q: '¿Quién fija el precio de venta?', a: 'Tú, según tu propio mercado. La [calculadora de beneficio](/reseller/#calculator) da una idea rápida de tu margen.' },
  { q: '¿Cómo entro en el panel?', a: 'Elige un paquete de créditos y envía la solicitud por WhatsApp. Cuando se confirma el pago, el equipo abre tu panel de revendedor.' },
  { q: '¿Puedo ver el panel antes?', a: 'Sí. Pide una demo por WhatsApp y el equipo te enseña cómo se crean y se renuevan las líneas.' },
  { q: '¿Quién atiende a mis clientes?', a: 'Tú eres su primer contacto. Televo IPTV te atiende a ti, como revendedor, por WhatsApp a todas horas, y tus clientes pueden usar las [guías de instalación](/installation/) públicas.' },
];
