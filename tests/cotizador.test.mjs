import test from 'node:test'
import assert from 'node:assert/strict'
import { cotizar, enLista, enlaceWhatsApp, mensaje, pesos, NEGOCIOS } from '../lib/cotizador.ts'

test('el restaurante del ejemplo cuesta lo acordado', () => {
  const c = cotizar(NEGOCIOS['un restaurante'].piezas)
  assert.deepEqual(c, { desde: 2_200_000, mensual: 79_900, semanas: 2 })
})

test('no cotiza una app que solo tiene recordatorios', () => {
  assert.equal(cotizar(['rec']), null)
  assert.equal(cotizar([]), null)
})

test('los recordatorios suman precio pero no semanas', () => {
  assert.equal(cotizar(['cit', 'rec']).desde - cotizar(['cit']).desde, 200_000)
  assert.equal(cotizar(['cit', 'rec']).semanas, 1)
})

test('escribe los pesos con puntos', () => {
  assert.equal(pesos(2_200_000), '$2.200.000')
  assert.equal(pesos(79_900), '$79.900')
})

test('usa «e» antes de una palabra que empieza por i', () => {
  assert.equal(enLista(['pedidos', 'pagos', 'inventario']), 'pedidos, pagos e inventario')
  assert.equal(enLista(['citas', 'pagos']), 'citas y pagos')
})

test('el enlace de WhatsApp lleva el número y el mensaje completo', () => {
  const texto = mensaje('un restaurante', 'cobrar a mano', ['ped', 'pag'])
  const url = new URL(enlaceWhatsApp(texto))
  assert.equal(url.pathname, '/573138014146')
  assert.equal(
    url.searchParams.get('text'),
    'Hola, tengo un restaurante y quiero dejar de cobrar a mano. Armé una app con pedidos y pagos. ¿Me dan el precio cerrado?',
  )
})
