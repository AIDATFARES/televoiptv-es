/**
 * Centro de ayuda de Televo IPTV: temas y respuestas breves.
 * Cada tema tiene su propia página (/support/<id>/); las respuestas son secciones
 * ancladas (#<slug>) para que el buscador salte directo a ellas.
 * Los párrafos aceptan enlaces [texto](/ruta/) y **negrita**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Empieza aquí',
    seoTitle: 'Televo IPTV | Primeros pasos: pedido, acceso y primer canal',
    metaDescription: 'Televo IPTV, tu IPTV en España: cómo hacer el pedido por WhatsApp, qué acceso recibes (Xtream, M3U o MAG) y cómo ver tus primeros canales de más de 50.000.',
    intro: 'Todo para el primer día: cómo funciona el pedido, qué acceso recibirás, qué tipo de app instalar y cómo llegar a tu primer canal.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'Cómo funciona el pedido',
        body: [
          'Elige una duración y un número de pantallas en la [página de precios](/pricing/) o en el [formulario de pedido](/order/). Los dos abren WhatsApp con tu elección ya escrita, así que solo tienes que enviarla.',
          'Una persona del equipo de Televo IPTV responde en ese chat, confirma el total y la forma de pago, y después activa tu línea. En esta web nunca se cobra nada.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U o portal MAG: ¿qué acceso voy a recibir?',
        body: [
          'Un acceso **Xtream Codes** se compone de una dirección de servidor, un usuario y una contraseña. A la mayoría de reproductores modernos les gusta porque trae juntos los grupos de canales, la guía, las películas y las series.',
          'Un **enlace M3U** es una única dirección web que contiene toda la lista, útil para VLC, apps antiguas y algunos reproductores de Smart TV. Un **portal MAG** es una dirección que se escribe en una caja MAG, que reconoce tu aparato por su dirección MAC.',
          'Dinos qué dispositivo tienes y te enviamos el acceso que le conviene. Cada [guía de instalación](/installation/) indica dónde se escriben los datos.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Cómo elegir una aplicación de reproductor',
        body: [
          'Televo IPTV se ve dentro de reproductores creados por desarrolladores independientes. El mejor depende de tu aparato, así que el equipo te recomienda uno que ahora mismo funcione bien en tu modelo.',
          'Tras instalarlo, abre la [guía de tu dispositivo](/installation/). El reproductor puede estar en todos los aparatos que quieras; tu plan solo limita cuántos ven a la vez.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Tu primer inicio de sesión',
        body: [
          'Copia los datos tal como te los enviamos. Los usuarios y las contraseñas distinguen mayúsculas y minúsculas, y hasta un espacio al final provoca un error. La primera carga trae la lista de canales y la guía, y puede tardar uno o dos minutos.',
          'Cuando acabe, marca con una estrella los canales que más ves para que suban al principio.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Cómo pedir la prueba gratis',
        body: [
          'Rellena el [formulario de prueba gratis](/free-trial/) con tu dispositivo, tu reproductor y los canales que te importan. WhatsApp se abre con tus respuestas listas para enviar.',
          'El acceso de prueba llega al chat sin coste y solo eliges un plan si te convence. La [guía para elegir plan](/blog/choose-iptv-plan/) enumera lo que merece la pena comprobar.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Solución de problemas',
    seoTitle: 'Televo IPTV | Soluciona cortes, accesos y guía vacía',
    metaDescription: 'Televo IPTV, ayuda para tu suscripción IPTV: arregla cortes de imagen, un acceso rechazado, una guía de TV vacía, un canal caído o una app que se cierra.',
    intro: 'Remedios rápidos para los problemas que más nos cuentan. Si ninguno funciona, el equipo responde por WhatsApp a cualquier hora.',
    articles: [
      {
        slug: 'buffering',
        title: 'La imagen se congela o se corta',
        body: [
          'Reinicia el aparato y el router y cambia el wifi por un cable de red. Mientras pruebas, pausa descargas, actualizaciones de consolas y cualquier otra emisión de la casa.',
          'Cuenta también las pantallas de tu plan: un móvil o una segunda tele que siga reproduciendo en otra habitación ocupa una. La [guía de cortes](/blog/fix-iptv-buffering/) repasa cada comprobación por orden.',
        ],
      },
      {
        slug: 'login-error',
        title: 'La app rechaza mi acceso',
        body: [
          'Escribe los datos a mano en lugar de pegarlos. Busca mayúsculas, un cero que en realidad es la letra O y la falta de http:// o del número de puerto en la dirección del servidor.',
          '¿Sigue fallando? Envía una foto de la pantalla al [equipo](/contact/) y comprobamos la línea y te reenviamos los datos.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'La guía de TV (EPG) está en blanco',
        body: [
          'La guía es una fuente de datos aparte con lo que se emite ahora y a continuación. Suele aparecer unos minutos después del primer acceso. Busca Actualizar EPG o Actualizar guía en los ajustes del reproductor y ejecútalo una vez.',
          'Algunos reproductores solo muestran la guía con un acceso Xtream Codes. Si usas un enlace M3U, pregunta si otro [tipo de acceso](/support/getting-started/#login-types) iría mejor y comprueba que la fecha, la hora y la zona horaria del aparato son correctas.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Un canal no se reproduce',
        body: [
          'Prueba dos o tres canales más. Si funcionan, el problema se limita a ese canal: envíanos su nombre exacto y el grupo en el que está.',
          'Si no funciona ninguno, reinicia el reproductor y el router y repasa los [pasos para los cortes](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'El reproductor se cierra solo',
        body: [
          'Borra la caché de la app en los ajustes del aparato, reinícialo y libera algo de espacio. En un Firestick, un stick casi lleno suele ser el culpable.',
          'Si sigue cerrándose, reinstala el reproductor o pide al equipo otra app que le vaya bien a tu dispositivo.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Planes y pagos',
    seoTitle: 'Televo IPTV | Ayuda con pagos, pantallas y reembolsos',
    metaDescription: 'Televo IPTV, ayuda de facturación: renovaciones, pantallas extra y 5 días de reembolso. Planes desde 24,99 € y sin renovación automática.',
    intro: 'Renovar, añadir pantallas, reembolsos y cómo mantener tu acceso solo para ti.',
    articles: [
      {
        slug: 'renewing',
        title: 'Cómo renovar tu plan',
        body: [
          'Los planes nunca se renuevan solos porque esta web no guarda datos de tarjeta. Escribe al equipo antes de que acabe tu plan y elige la siguiente duración en el chat o en la [página de precios](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Cómo añadir una pantalla',
        body: [
          '¿Necesitas una pantalla más en casa? Envía los datos de tu plan actual al [equipo](/contact/) y te explicamos cómo pasar tu línea a dos o tres pantallas.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Solicitudes de reembolso',
        body: [
          'Cuando un fallo técnico te impide ver y soporte no lo resuelve en los 5 días siguientes a la compra, puedes pedir un reembolso. Las condiciones exactas están en la [política de reembolso](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Cómo mantener tu acceso en privado',
        body: [
          'Tu acceso es para tu propio hogar. No lo publiques en internet ni se lo des a gente de fuera de casa: las líneas compartidas pueden suspenderse y los espectadores extra gastan tus pantallas.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Índice plano para el buscador del centro de ayuda. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
