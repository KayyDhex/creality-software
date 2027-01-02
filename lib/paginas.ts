import type { Pieza } from './cotizador'

/** Lo que acompaña al texto de una sección. «demo» usa las pantallas de `lib/demos.ts`. */
export type Dibujo = 'demo' | 'locales' | 'encaje' | 'crecer' | 'mensualidad' | 'dream-sports'

/** Páginas que responden búsquedas concretas. Cada una nace de una pregunta real, no de cambiar una palabra. */
export type Pagina = {
  slug: string
  /** Texto de los enlaces que llevan a la página. */
  enlace: string
  /** Lo que muestra Google; la plantilla le agrega « | CReality Software». */
  titulo: string
  descripcion: string
  h1: string
  intro: string
  /** Piezas del ejemplo con precio. Sin ellas, la página compara todos los ejemplos. */
  piezas?: Pieza[]
  secciones: { titulo: string; texto?: string; puntos?: [string, string][]; enlace?: [string, string]; dibujo?: Dibujo; /** Para «locales»: un local por punto. */ locales?: string[] }[]
  preguntas: [string, string][]
  mensaje: string
}

export const PAGINAS: Pagina[] = [
  {
    slug: 'apps-para-restaurantes',
    enlace: 'Apps para restaurantes',
    titulo: 'Apps a la medida para restaurantes',
    descripcion:
      'App para que tus clientes pidan y paguen desde la mesa escaneando un código, sin descargar nada. Mira qué incluye y desde cuánto cuesta en Colombia.',
    h1: 'Una app para que tu restaurante cobre sin correr',
    intro:
      'El comensal escanea el código de su mesa, pide y paga desde el celular. El pedido llega a la cocina y a ti te llega el aviso del pago.',
    piezas: ['ped', 'pag'],
    secciones: [
      {
        titulo: 'Qué cambia en un viernes lleno',
        dibujo: 'demo',
        puntos: [
          ['La carta vive en un código', 'Cambias un precio o quitas un plato agotado una sola vez, y todas las mesas lo ven.'],
          ['El pedido no se copia', 'Lo que el cliente escoge llega a la cocina tal cual, con el número de la mesa.'],
          ['La cuenta se suma sola', 'Nadie espera el datáfono ni la calculadora: se paga desde la silla.'],
        ],
      },
      {
        titulo: 'Cuándo te conviene una app ya hecha',
        dibujo: 'encaje',
        texto:
          'Si solo quieres una carta digital con pedidos, hay programas para restaurantes por mensualidad que ya lo resuelven y te salen mejor. Una app a la medida vale la pena cuando tu forma de atender no cabe en ellos: combos raros, varias sedes con cartas distintas, eventos, o pedidos que mezclan mesa, mostrador y domicilio.',
      },
    ],
    preguntas: [
      ['¿Mis clientes tienen que descargar algo?', 'No. Escanean el código y la carta se abre en el navegador de su celular.'],
      ['¿Quién cobra la comisión de los pagos?', 'La pasarela de pagos cobra su comisión por cada venta y la asume el restaurante. No está incluida en nuestra mensualidad.'],
      ['¿Incluye factura electrónica?', 'No. El precio de esta página no cubre factura electrónica. Si la necesitas, cuéntanos qué usas hoy y lo revisamos antes de darte el precio cerrado.'],
    ],
    mensaje: 'Hola, tengo un restaurante y quiero una app para pedidos y pagos. ¿Me ayudan?',
  },
  {
    slug: 'apps-para-academias',
    enlace: 'Apps para academias',
    titulo: 'Apps para academias y escuelas deportivas',
    descripcion:
      'Inscripciones, pagos y recordatorios de tu academia en un solo lugar, sin hojas de cálculo. Mira qué incluye la app y desde cuánto cuesta en Colombia.',
    h1: 'Una app para que tu academia deje de vivir en un Excel',
    intro:
      'Los alumnos se inscriben desde el celular, tú ves quién pagó y quién no, y los recordatorios salen solos.',
    piezas: ['ins', 'pag', 'rec'],
    secciones: [
      {
        titulo: 'Lo que deja de hacerse a mano',
        dibujo: 'demo',
        puntos: [
          ['Inscripciones', 'Cada alumno llena sus datos una vez. No hay que pasar formularios de papel a una hoja de cálculo.'],
          ['Pagos', 'Ves en una lista quién está al día y quién debe el mes, sin revisar pantallazos de transferencias.'],
          ['Recordatorios', 'El aviso del pago o de la próxima clase llega sin que nadie tenga que escribir uno por uno.'],
        ],
      },
      {
        titulo: 'Dream Sports ya pasó por esto',
        dibujo: 'dream-sports',
        texto:
          'Manejaba sus inscripciones con hojas de cálculo. Hoy sus inscripciones, usuarios y deportistas están en una plataforma propia que hicimos con ellos.',
        enlace: ['Mira el caso de Dream Sports', '/casos#dream-sports'],
      },
    ],
    preguntas: [
      ['¿Sirve para danza, música o idiomas?', 'Sí. Cambian los grupos, los horarios y los datos que pides a cada alumno, y por eso se hace a la medida.'],
      ['¿Qué pasa con los alumnos que ya tengo en Excel?', 'Los cargamos nosotros. Está incluido en el precio, igual que una videollamada para enseñarle a tu equipo.'],
      ['¿Puedo empezar solo con las inscripciones?', 'Sí. Puedes empezar con una pieza y sumar pagos o recordatorios después.'],
    ],
    mensaje: 'Hola, tengo una academia y quiero una app para inscripciones y pagos. ¿Me ayudan?',
  },
  {
    slug: 'apps-para-tiendas',
    enlace: 'Apps para tiendas',
    titulo: 'Apps de pedidos e inventario para tiendas',
    descripcion:
      'Pedidos e inventario de tu tienda conectados: cada venta descuenta lo que hay. Mira qué incluye la app a la medida y desde cuánto cuesta en Colombia.',
    h1: 'Una app para saber qué te queda sin ir a contar',
    intro:
      'Cada pedido descuenta del inventario. Sabes qué hay, qué se está acabando y qué falta por entregar, desde el celular.',
    piezas: ['ped', 'inv'],
    secciones: [
      {
        titulo: 'Pedidos e inventario en la misma cuenta',
        dibujo: 'demo',
        puntos: [
          ['Un solo lugar para los pedidos', 'Los que llegan por WhatsApp, por teléfono o en el mostrador quedan en la misma lista.'],
          ['Existencias al día', 'Al registrar la venta, el producto se descuenta. Nadie promete algo que ya se acabó.'],
          ['Lo que falta por entregar', 'Cada pedido tiene su estado, así no hay que buscarlo entre los chats.'],
        ],
      },
      {
        titulo: '¿Tienda en línea o app a la medida?',
        dibujo: 'encaje',
        texto:
          'Si lo que buscas es vender por internet con carrito y envíos, empieza por una plataforma de tienda en línea: es más barata y está lista hoy. Nosotros ayudamos cuando el enredo está por dentro: productos por peso o por medida, precios distintos para mayoristas, varias bodegas o pedidos por encargo.',
      },
    ],
    preguntas: [
      ['¿Reemplaza mi programa de facturación?', 'No. La app maneja pedidos e inventario, y el precio no incluye factura electrónica.'],
      ['¿Pueden cargar mi lista de productos?', 'Sí. Nos mandas tu Excel y lo dejamos cargado. Está incluido en el precio.'],
      ['¿Sirve para una ferretería o una distribuidora?', 'Sí, son justo los negocios con medidas, cajas y precios especiales que no caben bien en un programa general.'],
    ],
    mensaje: 'Hola, tengo una tienda y quiero una app para pedidos e inventario. ¿Me ayudan?',
  },
  {
    slug: 'apps-para-consultorios',
    enlace: 'Apps para consultorios',
    titulo: 'Apps de citas para consultorios',
    descripcion:
      'Citas que no se cruzan y recordatorios para que tus pacientes lleguen. Mira qué incluye una app a la medida para tu consultorio y desde cuánto cuesta.',
    h1: 'Una app para que las citas no se crucen',
    intro:
      'El paciente escoge un espacio libre, tú ves el día completo y el recordatorio sale antes de la cita.',
    piezas: ['cit', 'rec'],
    secciones: [
      {
        titulo: 'Una agenda que se cuida sola',
        dibujo: 'demo',
        puntos: [
          ['Solo se ofrece lo que está libre', 'Dos personas no pueden quedarse con la misma hora.'],
          ['Cada servicio dura lo suyo', 'Una valoración y un control no ocupan el mismo tiempo, y la agenda lo sabe.'],
          ['Menos sillas vacías', 'El recordatorio llega a tiempo para confirmar o para liberar el espacio.'],
        ],
      },
      {
        titulo: 'Si solo necesitas una agenda, no nos contrates',
        dibujo: 'encaje',
        texto:
          'Para un profesional con un solo horario, una app de agenda ya hecha cuesta mucho menos y hace bien el trabajo. A la medida tiene sentido cuando compartes consultorios, equipos o asistentes entre varios profesionales, o cuando la cita depende de algo que esas apps no manejan.',
      },
    ],
    preguntas: [
      ['¿Sirve para un salón de belleza o una veterinaria?', 'Sí. El problema es el mismo: varios servicios, varias personas y horas que no se pueden cruzar.'],
      ['¿Puedo cobrar la cita por adelantado?', 'Sí, agregando la pieza de pagos. Puedes sumarla en la página de inicio y ver cómo cambia el precio.'],
    ],
    mensaje: 'Hola, tengo un consultorio y quiero una app para mis citas. ¿Me ayudan?',
  },
  {
    slug: 'cuanto-cuesta-una-app',
    enlace: 'Cuánto cuesta una app',
    titulo: 'Cuánto cuesta una app para tu negocio',
    descripcion:
      'Precios de apps a la medida para negocios pequeños en Colombia, con ejemplos en pesos: cuánto vale hacerla, cuánto cuesta al mes y qué no está incluido.',
    h1: 'Cuánto cuesta hacer una app para tu negocio',
    intro:
      'Depende de lo que tenga que hacer. Estos son nuestros precios en pesos colombianos, con el pago único y la mensualidad por separado.',
    secciones: [
      {
        titulo: 'De qué depende el precio',
        puntos: [
          ['De las piezas', 'Inscripciones, citas, inventario, pedidos y pagos suman distinto. Los pagos y los pedidos son los que más trabajo llevan.'],
          ['De tus reglas', 'Dos tiendas no cobran igual. Las excepciones de tu negocio son las que mueven el precio dentro del «desde».'],
          ['De tus datos', 'Cargar un Excel ordenado es rápido y está incluido. Si está repartido en varios archivos, nos lo cuentas y lo vemos antes.'],
        ],
      },
      {
        titulo: 'Qué pagas cada mes',
        dibujo: 'mensualidad',
        texto:
          'La mensualidad es la misma para todas las apps y mantiene la tuya funcionando.',
      },
      {
        titulo: 'Cómo gastar menos',
        dibujo: 'crecer',
        texto:
          'Empieza por la pieza que más tiempo te quita y úsala unas semanas. Lo que falta se ve solo, y muchas veces es menos de lo que imaginabas. Y si una app ya hecha te resuelve el problema por menos, te lo decimos.',
      },
    ],
    preguntas: [
      ['¿Por qué dice «desde»?', 'Porque el precio final depende de tu caso. Te damos el precio cerrado antes de empezar.'],
      ['¿Cuánto se demora?', 'Una semana por cada pieza principal. La primera versión para probar la tienes el mismo día.'],
      ['¿Qué incluye el pago único?', 'La app con las piezas que elijas, tus datos ya cargados y una videollamada para enseñarle a tu equipo.'],
    ],
    mensaje: 'Hola, quiero saber cuánto costaría una app para mi negocio. ¿Me ayudan?',
  },
  {
    slug: 'desarrollo-de-software-facatativa',
    enlace: 'Desarrollo a la medida en Facatativá',
    titulo: 'Desarrollo de software a la medida en Facatativá',
    descripcion:
      'Desarrollo de software y apps a la medida en Facatativá, para negocios de la Sabana de Occidente. Precios a la vista y una primera versión el mismo día.',
    h1: 'Desarrollo de software a la medida en Facatativá',
    intro:
      'Somos de Facatativá y hacemos apps a la medida para negocios que hoy se manejan con Excel, papel y WhatsApp.',
    secciones: [
      {
        titulo: 'Cómo trabajamos',
        dibujo: 'demo',
        puntos: [
          ['Nos cuentas por WhatsApp', 'Una foto del cuaderno o el Excel que usas hoy sirve más que un documento largo.'],
          ['Pruebas algo el mismo día', 'Te mandamos una primera versión para que la uses y nos digas qué cambiar.'],
          ['Cerramos el precio y la terminamos', 'Sabes cuánto cuesta antes de empezar. Cargamos tus datos y le enseñamos a tu equipo por videollamada.'],
        ],
      },
      {
        titulo: 'Qué es el desarrollo a la medida',
        dibujo: 'encaje',
        texto:
          'Es hacer el programa a partir de cómo trabaja tu negocio, y no al revés. Un programa ya hecho trae funciones para todos y te pide acomodarte. Uno a la medida trae solo lo que usas, con tus nombres, tus precios y tus reglas.',
      },
      {
        titulo: 'Qué software hacemos',
        dibujo: 'locales',
        locales: ['apps-para-restaurantes', 'apps-para-consultorios', 'apps-para-tiendas'],
        puntos: [
          ['Pedidos y pagos', 'Para restaurantes y tiendas que hoy anotan en papel o copian mensajes de WhatsApp.'],
          ['Citas e inscripciones', 'Para consultorios, salones y academias que manejan cupos, horarios y pagos mensuales.'],
          ['Inventario', 'Para negocios que necesitan saber qué queda sin ir a contar a la bodega.'],
        ],
      },
      {
        titulo: 'Para quién es',
        texto:
          'Restaurantes, academias, tiendas, consultorios y salones de Facatativá, Madrid, Mosquera, Funza y el resto de la Sabana de Occidente. Si estás cerca, podemos ir a tu negocio y ver cómo trabajas. Con pequeñas y medianas empresas de otras partes de Colombia trabajamos por WhatsApp y videollamada.',
      },
    ],
    preguntas: [
      ['¿Nos podemos ver en persona?', 'Sí. Si tu negocio está en Facatativá o cerca, escríbenos por WhatsApp y cuadramos una visita.'],
      ['¿Cuánto cuesta un software a la medida?', 'Depende de las piezas que necesites. En la página de precios hay ejemplos en pesos, con el pago único y la mensualidad por separado.'],
      ['¿Hacen páginas web?', 'Sí. Hacemos desarrollo web y también apps móviles, además de las apps que ordenan un negocio por dentro: pedidos, pagos, citas, inventario e inscripciones.'],
      ['¿Tengo que saber de tecnología?', 'No. Tú nos explicas cómo trabajas hoy y nosotros lo convertimos en algo fácil de usar desde el celular.'],
      ['¿Son la marca de impresoras 3D?', 'No. Creality fabrica impresoras 3D. Nosotros somos CReality Software y hacemos apps a la medida en Colombia.'],
    ],
    mensaje: 'Hola, tengo un negocio en la Sabana de Occidente y quiero una app. ¿Me ayudan?',
  },
]
