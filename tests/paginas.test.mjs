import test from 'node:test'
import assert from 'node:assert/strict'
import { cotizar } from '../lib/cotizador.ts'
import { PAGINAS } from '../lib/paginas.ts'

const unicos = campo => new Set(PAGINAS.map(p => p[campo])).size

test('hay página para cada búsqueda que nos interesa', () => {
  assert.deepEqual(PAGINAS.map(p => p.slug), [
    'apps-para-restaurantes', 'apps-para-academias', 'apps-para-tiendas', 'apps-para-consultorios',
    'cuanto-cuesta-una-app', 'desarrollo-de-software-facatativa',
  ])
})

test('ninguna página repite título, descripción ni encabezado', () => {
  for (const campo of ['titulo', 'descripcion', 'h1', 'intro']) assert.equal(unicos(campo), PAGINAS.length, campo)
})

test('título y descripción caben en el resultado de Google', () => {
  for (const p of PAGINAS) {
    // Lo que se puede cortar es la marca, nunca lo que la gente busca.
    assert.ok(p.titulo.length <= 50, p.slug)
    assert.ok(p.descripcion.length >= 110 && p.descripcion.length <= 160, `${p.slug}: ${p.descripcion.length}`)
  }
})

test('cada ejemplo con piezas tiene precio', () => {
  for (const p of PAGINAS) if (p.piezas) assert.ok(cotizar(p.piezas), p.slug)
})

test('la página local dice qué hacemos y dónde', () => {
  const local = PAGINAS.find(p => p.slug === 'desarrollo-de-software-facatativa')
  for (const campo of ['titulo', 'h1']) assert.match(local[campo], /software a la medida en Facatativá/)
})
