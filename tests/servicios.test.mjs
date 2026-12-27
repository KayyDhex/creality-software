import test from 'node:test'
import assert from 'node:assert/strict'
import { CASOS } from '../lib/casos.ts'
import { SERVICIOS } from '../lib/servicios.ts'
import { PAGINAS } from '../lib/paginas.ts'

test('cada servicio que cita un caso apunta a uno que existe', () => {
  const slugs = CASOS.map(c => c.slug)
  for (const x of SERVICIOS) if (x.caso) assert.ok(slugs.includes(x.caso), x.id)
})

test('los servicios están completos y no repiten mensaje de WhatsApp', () => {
  assert.deepEqual(SERVICIOS.map(x => x.id), ['web', 'crm', 'chatbots', 'apps', 'agentes'])
  assert.equal(new Set(SERVICIOS.map(x => x.mensaje)).size, SERVICIOS.length)
})

test('Dream Sports lleva a su sitio', () => {
  assert.equal(CASOS.find(c => c.slug === 'dream-sports').sitio, 'https://www.dreamsportsinternational.com/')
})

test('la tienda no aparece hasta que exista y Aula no se presenta como cliente', () => {
  assert.doesNotMatch(JSON.stringify(CASOS.find(c => c.slug === 'aula')), /cliente/i)
  assert.ok(!CASOS.some(c => /tienda/i.test(c.nombre)))
})

test('los enlaces de los casos llevan a páginas que existen', () => {
  for (const c of CASOS) if (c.enlace) assert.ok(PAGINAS.some(p => `/${p.slug}` === c.enlace.href), c.slug)
})
