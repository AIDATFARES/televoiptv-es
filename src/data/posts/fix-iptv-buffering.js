import { parseArticle } from '@/lib/article';

const body = `
Nada estropea un partido como la ruedita de carga girando en el minuto 89. Los cortes de imagen son la queja más habitual de cualquier servicio de televisión por internet y también la peor entendida, porque la causa casi nunca está donde se mira primero. La gente culpa al proveedor, reinicia la aplicación dos veces y se rinde. En la mayoría de los hogares el corte nace en algún punto entre el router y la pantalla, y una revisión tranquila y ordenada lo encuentra en menos de una hora.

Esta guía recoge cómo el equipo de soporte de Televo IPTV, que algunos clientes escriben TelevoIPTV o Televo TV, atiende un aviso de cortes. Empieza por las pruebas más baratas, avanza un eslabón cada vez y te dice cuándo es momento de pasar el problema a una persona. No necesitas herramientas especiales: bastan un móvil y unos minutos.

## Qué es realmente un corte de imagen

Una emisión en directo llega como un flujo continuo de trozos pequeños. Tu reproductor guarda una pequeña reserva de esos trozos en memoria, normalmente unos segundos, para que los retrasos mínimos del camino no se noten. El corte es simplemente que esa reserva se agota: los trozos llegan más despacio de lo que el reproductor los necesita y la imagen se detiene hasta que se acumulan suficientes.

Esa definición importa porque te dice que solo hay tres familias de causas. O los trozos salen del servidor demasiado despacio, o viajan despacio por tu casa, o el aparato no puede desempaquetarlos a tiempo. Son tres sitios, y se pueden probar por separado.

![Esquema de los cuatro puntos donde una emisión puede ralentizarse en casa: servidores del proveedor, tu línea de internet, el router y el wifi, y el aparato con su reproductor](/images/blog/tv-fig-recorrido-casa.webp)

El esquema de arriba es el mapa que usamos. Trabaja de derecha a izquierda, desde el aparato hacia los servidores. Los eslabones más cercanos a ti son los más fáciles de probar y los más probables culpables.

## Dos preguntas que ahorran una hora

Antes de cambiar ningún ajuste, responde a estas dos.

**¿Ocurre en todos los canales o solo en uno?** Si fallan tres canales sin relación entre sí, el problema está de tu lado de la conexión. Si solo se porta mal uno y los demás van bien, el problema es esa emisión concreta y ningún ajuste del router lo arreglará. En ese caso salta a la sección de canales sueltos, al final.

**¿Pasa a todas horas o solo por la noche?** Un corte constante apunta a un eslabón débil, como un wifi pobre o un aparato saturado. Si los problemas solo aparecen entre las 20:00 y las 23:00, lo normal es una congestión en tu propia red o en la de tu operador, porque es la hora en la que calles enteras están viendo vídeo a la vez.

Apunta las dos respuestas. Decidirán cuál de los pasos siguientes importa más.

## Cuánta velocidad necesita una pantalla

Mucha gente dice que tiene internet rápido y aun así sufre cortes. La cifra grande del contrato no es la que llega a la tele. Abajo tienes una guía aproximada de lo que pide una sola emisión. Son cifras para planificar y no promesas, porque las necesidades reales dependen del canal, de la aplicación y de cómo esté codificada la imagen.

![Gráfico de barras con la velocidad de descarga recomendada por pantalla: unos 3 Mbps en definición estándar, de 5 a 8 Mbps en 720p, de 10 a 15 Mbps en Full HD y 25 Mbps o más en 4K](/images/blog/tv-fig-velocidad.webp)

Multiplica por el número de pantallas que funcionan a la vez. Un hogar con un partido en 4K en el salón, un drama en Full HD arriba y un móvil en la escalera necesita unos 45 o 50 Mbps de velocidad real y estable antes de que nadie abra una videollamada. Si tu resultado se acerca a esa cifra, la causa puede ser sencillamente que la línea no da más.

Mide la velocidad con una prueba de velocidad desde el propio aparato de la tele, no desde el móvil pegado al router. Hazla a la hora a la que ves, no a las tres de la tarde. Dos o tres mediciones valen más que una sola.

## Paso 1: reinicia en orden

Parece un consejo de manual, pero resuelve más casos de los que crees, siempre que se haga en orden. Cierra el reproductor. Apaga el aparato de la tele. Apaga el router y espera diez segundos completos. Enciende primero el router, espera a que todas sus luces se estabilicen y solo entonces enciende el aparato.

El orden importa porque el aparato pide una dirección de red nueva al router al arrancar. Si lo enciendes antes de que el router esté listo, puede quedarse con una conexión mala que parece funcionar pero va a trompicones.

## Paso 2: cambia el wifi por un cable

El wifi es el eslabón más débil de la mayoría de casas. Paredes, espejos, microondas e incluso el wifi de los vecinos le quitan velocidad, y la tele suele estar en la habitación más alejada del router. Si el aparato tiene puerto de red, conecta un cable. Es la prueba más rápida que existe: si con cable desaparecen los cortes, ya sabes que el culpable es el wifi.

Si no puedes tirar un cable, hay alternativas: acercar el router, usar la banda de 5 GHz en lugar de la de 2,4 GHz, o instalar un repetidor o un sistema mesh en un punto intermedio. Los adaptadores de red por la instalación eléctrica funcionan bien en muchas viviendas, aunque dependen del estado del cableado.

## Paso 3: libera la línea

Mientras ves un partido, otras cosas pueden estar usando la misma conexión: una descarga de la consola, copias de seguridad de fotos en el móvil, una videollamada, otra tele con una plataforma de series. Pausa todo eso unos minutos y observa si los cortes desaparecen.

Cuenta también las pantallas de tu plan. Un móvil o una segunda tele que siga reproduciendo en otra habitación ocupa una pantalla aunque nadie la esté mirando. Si superas el número de pantallas de tu [plan](/pricing/), la emisión puede cortarse aunque la línea sea excelente.

## Paso 4: revisa el aparato y el reproductor

Un aparato viejo o lleno puede tardar demasiado en procesar la imagen y provocar cortes aunque la red sea perfecta. En un Firestick, por ejemplo, un stick casi lleno se vuelve lento. Estas comprobaciones suelen bastar:

- Borra la caché de la aplicación de reproductor en los ajustes del aparato.
- Libera espacio: desinstala las apps que nunca abres.
- Actualiza el reproductor y el sistema del aparato a su última versión.
- Si el reproductor permite elegir el decodificador, prueba el otro (hardware o software) y quédate con el que vaya mejor.
- Reduce el tamaño de la reserva de imagen solo si el reproductor lo permite y has probado todo lo anterior; una reserva más grande suele ayudar con una línea inestable.

Si tu aparato es muy antiguo, prueba el mismo canal en otro más moderno, como el móvil, para saber si el problema es el aparato. Una [guía de instalación](/installation/) para otro dispositivo puede ser la solución más barata.

## Paso 5: ajusta la calidad

El 4K es precioso, pero pide mucho. Si una emisión en 4K se corta y la misma en Full HD va bien, la solución es sencilla: ve en Full HD las noches de mucha carga. En la parrilla muchos canales tienen una copia en Full HD junto a la de 4K precisamente para estos casos.

También puedes limitar la calidad dentro del reproductor, si ofrece esa opción. Una imagen un poco menos nítida pero estable es mejor que una impecable que se para cada minuto.

## Paso 6: descarta el operador y el DNS

Si cada noche a la misma hora los cortes se repiten con cable y con la línea libre, puede que la congestión esté en la red de tu operador. Pregúntale por incidencias en tu zona. A veces ayuda cambiar los servidores DNS del router por otros públicos conocidos, y en algunos casos una conexión por un puerto o un router diferentes mejora el trayecto. No es una solución universal, pero cuesta poco probarla.

Si tu router es el que te dio el operador hace muchos años, considera pedir uno nuevo. Los routers antiguos se ahogan con varios aparatos conectados a la vez.

## Paso 7: cuándo hablar con una persona

Si has seguido los pasos y los cortes continúan, es el momento de escribir al [equipo de soporte](/support/) por WhatsApp. Para que podamos ayudarte rápido, envía estos datos:

1. El aparato que usas y el reproductor.
2. Si lo has probado con cable.
3. A qué horas pasa y en cuántos canales.
4. El resultado de una prueba de velocidad hecha en ese aparato.
5. Una captura de pantalla del error si aparece alguno.

Con esos datos, en lugar de preguntas genéricas, recibes una solución concreta, como cambiar de servidor, recomendar otro reproductor o revisar tu acceso desde nuestro lado.

## Canales sueltos que fallan

Si solo un canal falla y los demás van bien, no pierdas tiempo con el router. Envía al equipo el nombre exacto del canal y el grupo donde está. Puede ser una emisión caída en origen, algo que se arregla desde nuestro lado, y a veces existe una copia alternativa del mismo canal en otro grupo que puedes usar mientras tanto.

## Prevenir en lugar de curar

Una vez resuelto el problema, hay costumbres que lo evitan. Mantén la tele y el router actualizados. Si puedes, deja la tele conectada por cable. No pongas el router detrás de la tele ni dentro de un mueble cerrado. Reinicia el router una vez al mes. Y antes de contratar una duración larga, aprovecha la [prueba gratis](/free-trial/): te deja probar las emisiones en tu propia conexión a las horas en las que de verdad ves, que es la única prueba que cuenta.

## Preguntas frecuentes

**¿Por qué solo falla por la noche?** Porque es la hora de mayor tráfico. Prueba con cable, libera la línea y, si sigue igual, pregunta a tu operador.

**¿Ayuda tener más megas contratados?** Solo si tu línea real, medida en la tele, no llega a lo que necesitas. Muchas veces el cuello de botella es el wifi y no la velocidad contratada.

**¿Sirve una VPN?** No es la solución habitual y puede empeorar el trayecto. Úsala solo si tienes una razón concreta.

**¿Cuántas pantallas puedo tener a la vez?** Las que incluya tu plan. Consulta la [página de precios](/pricing/) o la guía para [elegir plan](/blog/choose-iptv-plan/).

## Resumen

El corte de imagen es una reserva que se agota, y la causa casi siempre está en los últimos metros: el wifi, una red saturada, demasiadas pantallas o un aparato sobrecargado. Reinicia en orden, cierra pantallas de más, usa cable, quita otro tráfico de la línea, ajusta el reproductor y solo después mira hacia fuera. Toma notas, porque las mediciones convierten una queja vaga en una solución rápida.

:::cta Prueba Televo IPTV en tu propia tele y con tu conexión antes de pagar, con una persona en WhatsApp si algo se corta. | /free-trial/ | Pedir una prueba gratis
`;

export default {
  slug: 'fix-iptv-buffering',
  title: 'Cortes en IPTV: de dónde vienen y cómo arreglarlos paso a paso',
  seoTitle: 'Televo IPTV | Cortes en IPTV: cómo arreglarlos paso a paso',
  metaDescription: 'Televo IPTV: por qué se corta el IPTV, cuánta velocidad necesita el 4K y 7 soluciones por orden, desde reiniciar y usar cable hasta ajustar el reproductor.',
  description:
    '¿El IPTV se congela en el peor momento? Descubre qué es un corte de imagen, cuánta velocidad necesita cada pantalla y siete comprobaciones por orden, del router a la aplicación.',
  category: 'Solución de problemas',
  date: '2026-12-05',
  updated: '2026-12-11',
  image: '/images/blog/tv-portada-cortes.webp',
  imageAlt: 'Un televisor con una rueda de carga girando y el texto emisión parada, repasa las comprobaciones por orden',
  body: parseArticle(body),
};
