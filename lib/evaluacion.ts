/** Lo que responde el visitante y las ventas que contamos: la mitad del rango, o el mínimo si no tiene techo. */
export const PERDIDAS: Record<string, number> = { Ninguna: 0, '1 a 3': 2, '4 a 10': 7, 'Más de 10': 10 }
export type Perdida = keyof typeof PERDIDAS
const SIN_TECHO = 'Más de 10'

/** Más allá de esto preferimos decir que tal vez no vale la pena. */
export const MESES_RAZONABLES = 24

export type Estimado = { alMes: number; masDe: boolean }

/** Devuelve null mientras falte algo por responder; «Ninguna» no necesita el valor de la venta. */
export function estimar(perdida: Perdida | null, valor: number): Estimado | null {
  if (perdida === null) return null
  if (!PERDIDAS[perdida]) return { alMes: 0, masDe: false }
  if (!(valor > 0)) return null
  return { alMes: PERDIDAS[perdida] * valor, masDe: perdida === SIN_TECHO }
}

/** En cuántos meses se pierde en ventas lo mismo que cuesta la app. */
export function mesesQueCuesta(desde: number, alMes: number): number | null {
  return alMes > 0 ? Math.ceil(desde / alMes) : null
}

/** Solo las cifras, sin puntos ni signo, y con un tope para que el resultado quepa en pantalla. */
export function leerValor(texto: string): number {
  return Number(texto.replace(/\D/g, '').slice(0, 8))
}
