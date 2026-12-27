/** La carta del restaurante de la historia. Los totales salen de aquí para que las cuentas siempre cuadren. */
export type Plato = { nombre: string; precio: number; tipo: string; pedido: boolean; vendidos: number }

export const PLATOS: Plato[] = [
  { nombre: 'Ajiaco', precio: 28_000, tipo: 'fuerte', pedido: true, vendidos: 14 },
  { nombre: 'Limonada', precio: 9_000, tipo: 'bebida', pedido: true, vendidos: 22 },
  { nombre: 'Mojarra frita', precio: 34_000, tipo: 'fuerte', pedido: false, vendidos: 17 },
  { nombre: 'Natas', precio: 12_000, tipo: 'postre', pedido: true, vendidos: 12 },
]

/** Lo que paga la mesa 4. */
export const cuenta = (platos: Plato[]) => platos.reduce((total, p) => total + (p.pedido ? p.precio : 0), 0)

/** Lo que vendió el restaurante en el día. */
export const ventas = (platos: Plato[]) => platos.reduce((total, p) => total + p.precio * p.vendidos, 0)

/** De mayor a menor por unidades vendidas. */
export const masVendidos = (platos: Plato[]) => [...platos].sort((a, b) => b.vendidos - a.vendidos)

/**
 * Reparte el scroll: los primeros capítulos ocupan la tarde (0 a 1) y el último, la noche (0 a 1).
 * La tarde conserva su ritmo aunque se agregue el cierre.
 */
export function momento(avance: number, capitulos: number): { tarde: number; noche: number } {
  const v = avance * capitulos
  return { tarde: Math.min(1, v / (capitulos - 1)), noche: Math.min(1, Math.max(0, v - (capitulos - 1))) }
}

/** Minutos desde el mediodía: la tarde va de 2:00 a 6:30 y la noche llega a las 10:00. */
export function minutosDelReloj(tarde: number, noche: number): number {
  return Math.round(120 + tarde * 270 + Math.min(1, noche / 0.3) * 210)
}
