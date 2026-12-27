export type Pieza = 'ins' | 'pag' | 'cit' | 'ped' | 'inv' | 'rec'

export const PIEZAS: Record<Pieza, string> = {
  ins: 'Inscripciones',
  pag: 'Pagos',
  cit: 'Citas',
  ped: 'Pedidos',
  inv: 'Inventario',
  rec: 'Recordatorios',
}

export const NEGOCIOS: Record<string, { app: string; piezas: Pieza[] }> = {
  'un restaurante': { app: 'Mi restaurante', piezas: ['ped', 'pag'] },
  'una academia': { app: 'Mi academia', piezas: ['ins', 'pag', 'rec'] },
  'una tienda': { app: 'Mi tienda', piezas: ['ped', 'inv'] },
  'un consultorio': { app: 'Mi consultorio', piezas: ['cit', 'rec'] },
  'un salón de belleza': { app: 'Mi salón', piezas: ['cit', 'pag'] },
  'una idea personal': { app: 'Mi app', piezas: ['cit', 'rec'] },
}

export const DOLORES: Record<string, Pieza> = {
  'cobrar a mano': 'pag',
  'anotar en papel': 'ins',
  'cruzar las citas': 'cit',
  'copiar pedidos': 'ped',
  'contar inventario': 'inv',
  'perseguir gente': 'rec',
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

const WHATSAPP = '573138014146'
export const WHATSAPP_VISIBLE = '+57 313 801 4146'

export type Cotizacion = { desde: number; mensual: number; semanas: number }

/**
 * Devuelve null cuando no hay nada que valga la pena construir: sin piezas, o solo
 * recordatorios, que una app de agenda ya hecha resuelve por mucho menos.
 */
export function cotizar(piezas: Pieza[]): Cotizacion | null {
  const semanas = piezas.filter(p => p !== 'rec').length
  if (!semanas) return null
  return {
    desde: piezas.reduce((total, p) => total + PRECIO[p], BASE),
    mensual: MENSUALIDAD,
    semanas,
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

export function mensaje(negocio: string, dolor: string, piezas: Pieza[]): string {
  const saludo = `Hola, tengo ${negocio} y quiero dejar de ${dolor}.`
  if (!cotizar(piezas)) return `${saludo} ¿Me ayudan?`
  return `${saludo} Armé una app con ${enLista(piezas.map(p => PIEZAS[p].toLowerCase()))}. ¿Me dan el precio cerrado?`
}

export function enlaceWhatsApp(texto: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}
