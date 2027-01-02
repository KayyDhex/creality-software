import test from 'node:test'
import assert from 'node:assert/strict'
import { mensaje } from '../lib/cotizador.ts'
import { estimar, leerValor, mesesQueCuesta } from '../lib/evaluacion.ts'

test('multiplica las ventas perdidas por lo que vale una', () => {
  assert.deepEqual(estimar('4 a 10', 80_000), { alMes: 560_000, masDe: false })
  assert.deepEqual(estimar('Más de 10', 80_000), { alMes: 800_000, masDe: true })
})

test('no muestra un resultado hasta tener las respuestas', () => {
  assert.equal(estimar(null, 80_000), null)
  assert.equal(estimar('1 a 3', 0), null)
})

test('quien no pierde ventas no necesita decir cuánto valen', () => {
  assert.deepEqual(estimar('Ninguna', 0), { alMes: 0, masDe: false })
})

test('compara con el precio de la app', () => {
  assert.equal(mesesQueCuesta(2_200_000, 560_000), 4)
  assert.equal(mesesQueCuesta(2_200_000, 0), null)
})

test('lee el valor con puntos, signo o letras', () => {
  assert.equal(leerValor('$80.000'), 80_000)
  assert.equal(leerValor('nada'), 0)
})

test('el mensaje cuenta el estimado solo si lo hay', () => {
  const armar = alMes => mensaje('una tienda', 'copiar pedidos', ['ped'], false, alMes)
  assert.equal(armar(560_000), 'Hola, tengo una tienda y quiero dejar de copiar pedidos. Calculé que se me van unos $560.000 al mes en ventas. Armé una app con pedidos. ¿Me dan el precio cerrado?')
  assert.ok(!armar(0).includes('Calculé'))
})
