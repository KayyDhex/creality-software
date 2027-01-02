export type Pieza = 'ins' | 'pag' | 'cit' | 'ped' | 'inv' | 'rec'

export const PIEZAS: Record<Pieza, string> = {
  ins: 'Inscripciones',
  pag: 'Pagos',
  cit: 'Citas',
  ped: 'Pedidos',
  inv: 'Inventario',
  rec: 'Recordatorios',
}

export const OTRO_NEGOCIO = 'otro negocio'

export const NEGOCIOS: Record<string, { app: string; piezas: Pieza[] }> = {
  'un restaurante': { app: 'Mi restaurante', piezas: ['ped', 'pag'] },
  'una academia': { app: 'Mi academia', piezas: ['ins', 'pag', 'rec'] },
  'una tienda': { app: 'Mi tienda', piezas: ['ped', 'inv'] },
  'un consultorio': { app: 'Mi consultorio', piezas: ['cit', 'rec'] },
  'un salón de belleza': { app: 'Mi salón', piezas: ['cit', 'pag'] },
  'una idea personal': { app: 'Mi app', piezas: ['cit', 'rec'] },
  [OTRO_NEGOCIO]: { app: 'Mi negocio', piezas: ['pag', 'inv'] },
}

export const TODO_A_MANO = 'hacer todo a mano'

/** Lo que el visitante quiere dejar de hacer y la pieza que lo resuelve; null si es general. */
export const DOLORES: Record<string, Pieza | null> = {
  'cobrar a mano': 'pag',
  'anotar en papel': 'ins',
  'cruzar las citas': 'cit',
  'copiar pedidos': 'ped',
  'contar inventario': 'inv',
  'perseguir gente': 'rec',
  [TODO_A_MANO]: null,
}

/** Precios en pesos colombianos: una base fija más lo que suma cada pieza. */
const BASE = 400_000
const PRECIO: Record<Pieza, number> = {
  ins: 500_000,
  cit: 600_000,
  inv: 700_000,
  ped: 900_000,
  pag: 900_000,
  rec: 200_000,
}
export const MENSUALIDAD = 79_900

/**
 * Lo que suma el agente a la app, con la gestión incluida. Los negocios comparten servidor, cada uno en su
 * espacio separado: no prometer un servidor propio. Los topes de `preguntas` y ajustes sostienen el precio.
 */
export const AGENTE = { instalacion: 600_000, mensual: 129_900, semanas: 1, preguntas: 15 }

const WHATSAPP = '573138014146'
export const WHATSAPP_VISIBLE = '+57 313 801 4146'

export type Cotizacion = { desde: number; mensual: number; semanas: number }

/**
 * Devuelve null cuando no hay nada que valga la pena construir: sin piezas, o solo
 * recordatorios, que una app de agenda ya hecha resuelve por mucho menos.
 */
export function cotizar(piezas: Pieza[], conAgente = false): Cotizacion | null {
  const semanas = piezas.filter(p => p !== 'rec').length
  if (!semanas) return null
  return {
    desde: piezas.reduce((total, p) => total + PRECIO[p], BASE) + (conAgente ? AGENTE.instalacion : 0),
    mensual: MENSUALIDAD + (conAgente ? AGENTE.mensual : 0),
    semanas: semanas + (conAgente ? AGENTE.semanas : 0),
  }
}

/** Separa los miles a mano para que el servidor y el navegador escriban lo mismo. */
export function pesos(valor: number): string {
  return '$' + String(valor).replace(/\B(?=(\d{3})+$)/g, '.')
}

export function enLista(nombres: string[]): string {
  if (nombres.length < 2) return nombres.join('')
  const ultimo = nombres[nombres.length - 1]
  return nombres.slice(0, -1).join(', ') + (/^h?i/i.test(ultimo) ? ' e ' : ' y ') + ultimo
}

/** Para quien escribe sin haber armado nada: sirve para cualquier negocio. */
export const MENSAJE_GENERAL = 'Hola, vi su página y quiero una app para mi negocio. ¿Me ayudan?'

/** Para proyectos que no caben en el armador; distinto del general para reconocerlos al recibirlos. */
export const MENSAJE_GRANDE = 'Hola, vi su página y tengo algo más grande en mente. ¿Revisamos mi caso?'

/** El agente es opcional: el mensaje solo lo menciona si lo eligieron. `alMes` es lo que calculó en la evaluación. */
export function mensaje(negocio: string, dolor: string, piezas: Pieza[], conAgente = false, alMes = 0): string {
  const perdida = alMes ? ` Calculé que se me van unos ${pesos(alMes)} al mes en ventas.` : ''
  const saludo = `Hola, tengo ${negocio} y quiero dejar de ${dolor}.${perdida}`
  const agente = conAgente ? ' También me interesa el agente.' : ''
  if (!cotizar(piezas)) return `${saludo}${agente} ¿Me ayudan?`
  return `${saludo} Armé una app con ${enLista(piezas.map(p => PIEZAS[p].toLowerCase()))}.${agente} ¿Me dan el precio cerrado?`
}

export function enlaceWhatsApp(texto: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}
