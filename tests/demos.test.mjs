import test from 'node:test'
import assert from 'node:assert/strict'
import { ARTICULOS } from '../lib/articulos.ts'
import { DEMOS, DIBUJOS_DE_ARTICULO, horasAlMes } from '../lib/demos.ts'
import { PAGINAS } from '../lib/paginas.ts'

test('cada página de búsqueda acompaña su texto con dibujos', () => {
  for (const p of PAGINAS) assert.ok(p.secciones.filter(s => s.dibujo).length >= 2, p.slug)
})

test('cada demostración tiene una pantalla por punto, y cada local un punto', () => {
  for (const p of PAGINAS)
    for (const s of p.secciones) {
      if (s.dibujo === 'demo') assert.equal(DEMOS[p.slug]?.length, s.puntos.length, p.slug)
      if (s.dibujo === 'locales') assert.equal(s.locales.length, s.puntos.length, p.slug)
    }
})

test('cada artículo tiene dibujos y todos existen', () => {
  for (const a of ARTICULOS) {
    const citados = [...a.content.matchAll(/!\[([^\]]*)\]\(#([^)]*)\)/g)]
    assert.ok(citados.length, a.slug)
    for (const [, alt, nombre] of citados) {
      assert.ok(alt, `${a.slug}: ${nombre} sin descripción`)
      assert.ok(DIBUJOS_DE_ARTICULO.includes(nombre), `${a.slug}: ${nombre}`)
    }
  }
})

test('la calculadora da lo mismo que el ejemplo del artículo', () => {
  assert.equal(horasAlMes(40), 17)
  assert.match(ARTICULOS[0].content, /40 minutos al día, 26 días al mes, son unas 17 horas/)
})
