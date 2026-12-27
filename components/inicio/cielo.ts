/** Paisaje e interpolación de color de la historia. Todo es determinista: servidor y navegador dibujan lo mismo. */

export const limitar = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const mezclar = (a: number, b: number, t: number) => a + (b - a) * t

const canales = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))

export function mezclarColor(a: string, b: string, t: number): string {
  const [ca, cb] = [canales(a), canales(b)]
  return `rgb(${ca.map((v, i) => Math.round(mezclar(v, cb[i], t))).join(',')})`
}

/** Por momento de la tarde: cielo arriba, horizonte, cerro, edificios lejanos y edificios cercanos. */
const CIELO: [number, string[]][] = [
  [0, ['#63b2e2', '#dceefa', '#b0d4e7', '#8abbd6', '#5a93b7']],
  [0.57, ['#82bfe3', '#ffe5ab', '#bccdd3', '#92aabb', '#5c7f9e']],
  [0.65, ['#123a70', '#f0a035', '#3b5784', '#1f406f', '#0b2b5a']],
  [1, ['#00112f', '#0b3270', '#0a2959', '#05204a', '#001739']],
]

/** A partir de aquí el texto azul deja de leerse sobre el cielo y pasa a blanco. */
export const ATARDECER = 0.605

export function coloresDelCielo(p: number): string[] {
  let k = 0
  while (k < CIELO.length - 2 && p > CIELO[k + 1][0]) k++
  const [desde, a] = CIELO[k]
  const [hasta, b] = CIELO[k + 1]
  const t = limitar((p - desde) / (hasta - desde))
  return a.map((color, i) => mezclarColor(color, b[i], t))
}

function azar(semilla: number) {
  let s = semilla
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function paisaje() {
  const r = azar(7)
  const edificios = (base: number, minimo: number, conVentanas: boolean) => {
    let muros = ''
    let ventanas = ''
    for (let x = 0; x < 1440; ) {
      const ancho = Math.round(46 + r() * 74)
      const alto = Math.round(minimo + r() * 130)
      muros += `M${x} ${base - alto}h${ancho + 1}V900h-${ancho + 1}z`
      if (conVentanas)
        for (let i = x + 10; i < x + ancho - 12; i += 17)
          for (let j = base - alto + 14; j < 890; j += 24) if (r() > 0.5) ventanas += `M${i} ${j}h8v12h-8z`
      x += ancho
    }
    return { muros, ventanas }
  }
  const lejos = edificios(800, 10, false).muros
  const cerca = edificios(872, 6, true)
  let estrellas = ''
  for (let i = 0; i < 70; i++) {
    const lado = 2 + Math.round(r() * 2)
    estrellas += `M${Math.round(r() * 1440)} ${Math.round(r() * 430)}h${lado}v${lado}h-${lado}z`
  }
  return { lejos, cerca: cerca.muros, ventanas: cerca.ventanas, estrellas }
}

export const PAISAJE = paisaje()
