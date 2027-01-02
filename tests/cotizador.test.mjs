import test from 'node:test'
import assert from 'node:assert/strict'
import { AGENTE, MENSUALIDAD, cotizar, enLista, enlaceWhatsApp, mensaje, pesos, DOLORES, MENSAJE_GENERAL, MENSAJE_GRANDE, NEGOCIOS, OTRO_NEGOCIO, TODO_A_MANO } from '../lib/cotizador.ts'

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

test('otro negocio usa lo que escribe el visitante', () => {
  assert.equal(DOLORES[TODO_A_MANO], null)
  assert.equal(
    mensaje('una ferretería', TODO_A_MANO, NEGOCIOS[OTRO_NEGOCIO].piezas),
    'Hola, tengo una ferretería y quiero dejar de hacer todo a mano. Armé una app con pagos e inventario. ¿Me dan el precio cerrado?',
  )
})

test('el agente es opcional y solo se menciona si lo eligen', () => {
  const armar = (...extra) => mensaje('una tienda', 'copiar pedidos', ['ped', 'inv'], ...extra)
  assert.ok(!armar().includes('agente'))
  assert.equal(
    armar(true),
    'Hola, tengo una tienda y quiero dejar de copiar pedidos. Armé una app con pedidos e inventario. También me interesa el agente. ¿Me dan el precio cerrado?',
  )
  assert.equal(mensaje('una tienda', 'perseguir gente', ['rec'], true), 'Hola, tengo una tienda y quiero dejar de perseguir gente. También me interesa el agente. ¿Me ayudan?')
})

test('un proyecto grande llega con su propio mensaje', () => {
  assert.notEqual(MENSAJE_GRANDE, MENSAJE_GENERAL)
  assert.equal(new URL(enlaceWhatsApp(MENSAJE_GRANDE)).searchParams.get('text'), MENSAJE_GRANDE)
})

test('elegir el agente sube el pago único, el mes y el plazo', () => {
  const sin = cotizar(['ped', 'pag'])
  const con = cotizar(['ped', 'pag'], true)
  assert.equal(con.desde - sin.desde, AGENTE.instalacion)
  assert.equal(con.mensual, MENSUALIDAD + AGENTE.mensual)
  assert.equal(con.semanas - sin.semanas, AGENTE.semanas)
  assert.equal(cotizar(['rec'], true), null)
})

test('el mensaje general no nombra ningún tipo de negocio', () => {
  for (const n of Object.keys(NEGOCIOS)) assert.ok(!MENSAJE_GENERAL.includes(n))
})
