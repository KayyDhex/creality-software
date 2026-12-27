import test from 'node:test'
import assert from 'node:assert/strict'
import { ARTICULOS } from '../lib/articulos.ts'
import { PAGINAS } from '../lib/paginas.ts'

test('cada artículo cabe en Google y no repite el título de una página', () => {
  const titulos = new Set(PAGINAS.map(p => p.titulo))
  for (const a of ARTICULOS) {
    assert.ok(a.title.length <= 60, a.slug)
    assert.ok(a.excerpt.length >= 110 && a.excerpt.length <= 160, `${a.slug}: ${a.excerpt.length}`)
    assert.ok(!titulos.has(a.title), a.slug)
  }
})

test('los enlaces internos de los artículos existen', () => {
  const rutas = new Set(['/', '/servicios', '/casos', ...PAGINAS.map(p => `/${p.slug}`), ...ARTICULOS.map(a => `/blog/${a.slug}`)])
  for (const a of ARTICULOS) {
    const internos = [...a.content.matchAll(/\]\((\/[^)]*)\)/g)].map(m => m[1])
    assert.ok(internos.length, a.slug)
    for (const ruta of internos) assert.ok(rutas.has(ruta.split('#')[0]), `${a.slug}: ${ruta}`)
  }
})
