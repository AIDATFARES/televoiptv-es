import { site, facts } from '@/config/site';

/**
 * Páginas legales: borradores que describen cómo funciona de verdad esta web (sin cuentas de
 * cliente, sin cookies de seguimiento, sin pagos en el sitio; los formularios solo preparan un
 * mensaje de WhatsApp). Los corchetes marcan datos que el titular aún debe añadir.
 * Mientras `legalReviewed` sea false cada página muestra un aviso de borrador.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-11';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} («Televo IPTV», «nosotros»)` : 'Televo IPTV («nosotros»)';
const emailLine = site.contact.email ? ` o por correo en ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, que facilitará el titular]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Condiciones del servicio',
    seoTitle: 'Televo IPTV | Condiciones del servicio y uso doméstico',
    metaDescription: 'Televo IPTV, condiciones del servicio en lenguaje claro: pedido de planes IPTV de 3, 6 y 12 meses, límite de 1 a 3 pantallas, uso doméstico y reembolsos.',
    description: 'Las normas que se aplican cuando navegas por esta web o contratas un plan de Televo IPTV.',
    sections: [
      { h: '1. A quién se aplican estas condiciones', p: [`Estas condiciones cubren cada visita a ${domain} y cada suscripción prestada por ${operator}. Al hacer un pedido aceptas estas condiciones.`, `Titular: ${site.legalName || placeholder('Razón social y dirección')}.`] },
      { h: '2. Qué ofrecemos', p: ['Televo IPTV es un servicio de televisión por internet. Cuando se confirma tu pedido te enviamos unos datos de acceso, que introduces en una app de reproductor compatible creada por un tercero. No fabricamos, vendemos ni controlamos esas apps.', 'La lista de canales y títulos cambia con el tiempo. Si un canal es muy importante para ti, pregunta al [equipo](/contact/) antes de pagar o pide una [prueba gratis](/free-trial/).'] },
      { h: '3. Pedido y pago', p: ['Haces el pedido escribiéndonos por WhatsApp, directamente o a través de la [página de precios](/pricing/) y del [formulario de pedido](/order/), que solo preparan ese mensaje. Esta web no cobra ningún pago.', facts.paymentMethods.length ? `Formas de pago admitidas: ${facts.paymentMethods.join(', ')}.` : 'El equipo te explica las opciones de pago en el chat cuando haces el pedido.'] },
      { h: '4. Pantallas y uso en el hogar', p: ['Cada plan permite un número fijo de pantallas viendo a la vez. Puedes instalar el reproductor en más aparatos, pero solo ese número puede reproducir al mismo tiempo.', 'Tu acceso es para tu propio hogar. No se permite compartirlo fuera de casa, revenderlo ni publicarlo en internet, y las líneas usadas así pueden suspenderse. La reventa solo es posible mediante el [programa de revendedores](/reseller/) oficial.'] },
      { h: '5. Uso justo', p: ['Te comprometes a no usar el servicio de forma ilegal, a no perturbarlo, a no grabar ni redistribuir las emisiones y a no saltarte sus límites técnicos.'] },
      { h: '6. Reembolsos', p: ['Las solicitudes de reembolso siguen nuestra [política de reembolso](/refund-policy/).'] },
      { h: '7. Disponibilidad', p: ['Trabajamos para mantener el servicio estable, pero lo que experimentas depende también de cosas que no controlamos, como tu línea de internet, tu dispositivo y las apps de terceros. No podemos prometer un acceso ininterrumpido.'] },
      { h: '8. Derechos de autor', p: ['Respetamos a los titulares de contenidos. La [política de derechos de autor y DMCA](/dmca/) explica cómo plantear una reclamación.'] },
      { h: '9. Responsabilidad', p: ['En la medida en que la ley lo permita, Televo IPTV no responde de pérdidas indirectas o consecuentes vinculadas al servicio. Nada de lo aquí dicho limita tus derechos legales como consumidor.'] },
      { h: '10. Cambios en estas condiciones', p: ['Podemos revisar estas condiciones. La fecha de arriba indica la versión en vigor.'] },
      { h: '11. Ley aplicable', p: [facts.jurisdiction ? `Estas condiciones se rigen por las leyes de ${facts.jurisdiction}.` : `Ley aplicable: ${placeholder('Jurisdicción')}.`] },
      { h: '12. Contacto', p: [`¿Dudas sobre estas condiciones? Escríbenos por [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Política de privacidad',
    seoTitle: 'Televo IPTV | Política de privacidad: qué datos guardamos',
    metaDescription: 'Televo IPTV, política de privacidad: sin cuentas de usuario ni cookies de seguimiento, formularios que solo abren WhatsApp, pocos datos y tus derechos.',
    description: 'Qué datos recogen esta web y el equipo de Televo IPTV, para qué y qué opciones tienes.',
    sections: [
      { h: '1. Quién es el responsable', p: [`Esta política describe cómo ${operator} trata los datos personales cuando visitas ${domain} o contactas con nosotros. Titular: ${site.legalName || placeholder('Razón social y dirección')}.`] },
      { h: '2. La web', p: ['El sitio no tiene cuentas de cliente y no guarda lo que escribes en sus formularios. Los formularios de [prueba gratis](/free-trial/), [contacto](/contact/) y [pedido](/order/) funcionan dentro de tu navegador y abren WhatsApp con un mensaje preparado. Nada sale de tu dispositivo hasta que pulsas enviar en WhatsApp.', 'Nuestro proveedor de alojamiento puede tratar datos técnicos habituales, como la dirección IP, el tipo de navegador y las páginas solicitadas, para servir el sitio de forma segura.'] },
      { h: '3. Cookies y almacenamiento local', p: ['No usamos cookies de publicidad ni de analítica. Un único valor de sesión permanece en tu navegador para que el aviso de WhatsApp siga cerrado una vez que lo descartas. Si esto cambia, actualizaremos esta política y pediremos consentimiento cuando la ley lo exija.'] },
      { h: '4. Chats de WhatsApp', p: ['Cuando nos escribes por WhatsApp podemos ver tu número de teléfono, tu nombre de perfil y los mensajes. Los usamos para responder, gestionar pedidos y dar soporte. WhatsApp pertenece a WhatsApp LLC / Meta, cuya propia política regula cómo se tratan los mensajes.'] },
      { h: '5. Registros de suscripción', p: ['Para gestionar tu suscripción guardamos solo lo necesario: tu número de contacto, tu plan con sus fechas de inicio y fin y, en las cajas MAG, la dirección MAC del aparato.'] },
      { h: '6. Conservación', p: ['Los registros de suscripción y de soporte se conservan mientras hacen falta para prestar el servicio y cumplir obligaciones legales, y después se eliminan.'] },
      { h: '7. Comunicación a terceros', p: ['Nunca vendemos datos personales. Solo se comunican a los proveedores necesarios para operar el servicio o cuando la ley lo exige.'] },
      { h: '8. Tus derechos', p: [`Para acceder a tus datos, rectificarlos o suprimirlos, contacta con nosotros por [WhatsApp](/contact/)${emailLine}. Como residente en España y en la Unión Europea, el Reglamento General de Protección de Datos te reconoce además los derechos de oposición, limitación y portabilidad, y puedes reclamar ante la Agencia Española de Protección de Datos.`] },
      { h: '9. Cambios', p: ['Esta política puede actualizarse. La fecha de «última actualización» de arriba indica la versión vigente.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Política de reembolso',
    seoTitle: 'Televo IPTV | Política de reembolso: garantía de 5 días',
    metaDescription: 'Televo IPTV, política de reembolso: comunica un fallo técnico en los 5 días siguientes a la compra y, si soporte no lo arregla, pide la devolución del dinero.',
    description: 'Cuándo una suscripción de Televo IPTV tiene derecho a reembolso y cómo pedirlo.',
    sections: [
      { h: '1. Antes de comprar', p: ['Lee la [guía de instalación](/installation/) de tu dispositivo y pregunta al equipo por la compatibilidad o por canales concretos antes de pagar. Una [prueba gratis](/free-trial/) a petición elimina casi todas las dudas.'] },
      { h: `2. ${facts.refundWindowDays ? `El plazo de ${facts.refundWindowDays} días` : 'Plazo de resolución'}`, p: [facts.refundWindowDays ? `Si un fallo técnico te impide usar el servicio tras la activación, avisa al equipo en los ${facts.refundWindowDays} días siguientes a la compra. Si pasado ese tiempo sigue sin resolverse, puedes pedir el reembolso.` : 'El equipo confirma por escrito el plazo de reembolso cuando haces el pedido.', 'Para pedir un reembolso, escríbenos por [WhatsApp](/contact/) con los datos de tu pedido y una breve descripción del problema.'] },
      { h: '3. Cuándo no se aplica un reembolso', p: ['Los reembolsos cubren fallos de nuestra parte que soporte no puede reparar. Normalmente no se conceden cuando la causa es una línea de internet por debajo de la velocidad recomendada, un aparato que no puede ejecutar un reproductor adecuado o un cambio de opinión una vez que el servicio funcionó como se describe.'] },
      { h: '4. Déjanos intentar arreglarlo primero', p: ['La mayoría de incidencias, como los [errores de acceso](/support/troubleshooting/#login-error), la elección de reproductor o los [cortes de imagen](/blog/fix-iptv-buffering/), se resuelven rápido. Deja que el equipo te ayude antes de tramitar un reembolso.'] },
      { h: '5. Cómo se devuelve el dinero', p: ['Los reembolsos aprobados se devuelven por el mismo medio de pago siempre que sea posible. El plazo depende de ese medio.'] },
      { h: '6. Tus derechos legales', p: ['Esta política no reduce ningún derecho que tengas según la normativa de protección de los consumidores.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'Derechos de autor y DMCA',
    seoTitle: 'Televo IPTV | Derechos de autor y DMCA: notificaciones',
    metaDescription: 'Televo IPTV, derechos de autor y DMCA: cómo presenta un titular una notificación, los 6 datos que debe incluir, las contranotificaciones y las reincidencias.',
    description: 'Cómo pueden los titulares de derechos comunicar una reclamación de copyright a Televo IPTV y cómo funcionan las contranotificaciones.',
    sections: [
      { h: '1. Cómo lo vemos', p: ['Televo IPTV respeta los derechos de los titulares de contenidos y espera lo mismo de sus clientes. Revisamos cada notificación de copyright y actuamos ante las válidas, lo que puede suponer retirar o bloquear el acceso al material.'] },
      { h: '2. Cómo enviar una notificación', p: [`Envíanos las notificaciones por [WhatsApp](/contact/)${emailLine}. Agente designado y dirección postal: ${placeholder('Nombre y dirección del agente de copyright')}. Incluye por favor:`], list: ['La firma física o electrónica del titular de los derechos o de alguien autorizado para actuar en su nombre', 'Una descripción de la obra protegida que consideras infringida', 'El material o canal afectado, descrito con la precisión suficiente para que podamos localizarlo', 'Tu nombre completo, dirección postal, teléfono y correo electrónico', 'Una declaración de buena fe de que el uso no está autorizado por el titular, su agente ni la ley', 'Una declaración, bajo pena de perjurio, de que la notificación es exacta y de que puedes actuar en nombre del titular'] },
      { h: '3. Contranotificaciones', p: ['Si crees que se retiró material por error, puedes enviar una contranotificación con tus datos de contacto, una descripción del material, una declaración bajo pena de perjurio de que se retiró por equivocación y tu consentimiento a la jurisdicción del tribunal competente.'] },
      { h: '4. Reincidencias', p: ['Podemos suspender o dar de baja las suscripciones de los usuarios que infrinjan repetidamente los derechos de autor.'] },
      { h: '5. Marcas', p: ['Los nombres de dispositivos, apps y canales que aparecen en esta web pertenecen a sus titulares y se citan solo para describir la [compatibilidad](/devices/). Mencionarlos no implica aval alguno.'] },
    ],
  },
};
