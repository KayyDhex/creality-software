export type Servicio = {
  id: 'web' | 'crm' | 'chatbots' | 'apps' | 'agentes'
  nombre: string
  /** Una línea para el adelanto del inicio. */
  corto: string
  titulo: string
  texto: string
  /** Lo que la IA le suma. Siempre es opcional, menos en los agentes. */
  ia: string
  /** Slug del caso que lo demuestra; sin caso real, no se promete uno. */
  caso?: string
  mensaje: string
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'web',
    nombre: 'Desarrollo web',
    corto: 'Páginas y plataformas que tus clientes usan desde el navegador.',
    titulo: 'Una página que atiende, no solo que se ve',
    texto: 'Desde la página de tu negocio hasta una plataforma con usuarios, inscripciones o pagos.',
    ia: 'El visitante pregunta con sus palabras y la página le responde con tu información.',
    caso: 'dream-sports',
    mensaje: 'Hola, vi su página y necesito desarrollo web. ¿Me ayudan?',
  },
  {
    id: 'crm',
    nombre: 'CRM a la medida',
    corto: 'Tus clientes y lo que quedó pendiente con cada uno.',
    titulo: 'Un CRM para que ningún cliente se enfríe',
    texto: 'Un CRM es la lista de tus clientes con su historia: quién preguntó, quién compró y a quién hay que volver a escribirle. El tuyo lleva solo los pasos que tú usas.',
    ia: 'Lee cada conversación, te dice a quién escribirle hoy y te deja el mensaje listo para revisar.',
    mensaje: 'Hola, vi su página y quiero un CRM para mi negocio. ¿Me ayudan?',
  },
  {
    id: 'chatbots',
    nombre: 'Chatbots para WhatsApp',
    corto: 'Respuestas a tus clientes a cualquier hora, en WhatsApp o en tu página.',
    titulo: 'Un chatbot de WhatsApp que contesta mientras duermes',
    texto: 'Responde horarios, precios y pedidos en WhatsApp o en tu página. Cuando no sabe, te pasa la conversación.',
    ia: 'Tu cliente escribe como habla, sin escoger números de un menú.',
    mensaje: 'Hola, vi su página y quiero un chatbot de WhatsApp para mi negocio. ¿Me ayudan?',
  },
  {
    id: 'apps',
    nombre: 'Apps móviles',
    corto: 'Para tu equipo o tus clientes, con cámara, mapa y avisos.',
    titulo: 'Una app móvil para cuando el trabajo está en la calle',
    texto: 'Sirve cuando necesitas la cámara, la ubicación o avisos en el celular. Si te basta con una web que abra bien en el teléfono, te lo decimos, porque cuesta menos.',
    ia: 'Le tomas una foto a la factura y la app llena los datos por ti.',
    caso: 'tracktech',
    mensaje: 'Hola, vi su página y quiero una app móvil. ¿Me ayudan?',
  },
  {
    id: 'agentes',
    nombre: 'Agentes con IA',
    corto: 'Un ayudante que hace tareas completas y te pide permiso.',
    titulo: 'Un agente con IA que adelanta trabajo y te pide permiso',
    texto: 'Un chatbot contesta. Un agente, además, hace: revisa tus datos, arma el pedido o el reporte y espera tu visto bueno antes de enviarlo.',
    ia: 'Tú decides qué puede ver y qué puede hacer.',
    caso: 'tienda-de-barrio',
    mensaje: 'Hola, vi su página y me interesa un agente con IA para mi negocio. ¿Me ayudan?',
  },
]
