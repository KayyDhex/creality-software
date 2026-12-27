import test from 'node:test'
import assert from 'node:assert/strict'
import { PLATOS, cuenta, masVendidos, minutosDelReloj, momento, ventas } from '../lib/carta.ts'

test('la mesa 4 paga lo que pidió', () => {
  assert.equal(cuenta(PLATOS), 49_000)
})

test('el agente responde con la suma real de lo vendido', () => {
  assert.equal(ventas(PLATOS), 1_312_000)
  assert.equal(masVendidos(PLATOS)[0].nombre, 'Limonada')
  assert.equal(PLATOS[0].nombre, 'Ajiaco', 'ordenar no debe cambiar la carta')
})

test('la noche empieza cuando termina la tarde', () => {
  assert.deepEqual(momento(0, 6), { tarde: 0, noche: 0 })
  assert.deepEqual(momento(5 / 6, 6), { tarde: 1, noche: 0 })
  assert.deepEqual(momento(1, 6), { tarde: 1, noche: 1 })
})

test('el reloj va de las 2:00 a las 6:30 y cierra a las 10:00', () => {
  assert.equal(minutosDelReloj(0, 0), 120)
  assert.equal(minutosDelReloj(1, 0), 390)
  assert.equal(minutosDelReloj(1, 1), 600)
})
