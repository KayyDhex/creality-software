# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños de negocios pequeños y medianos en Colombia que llevan su operación en Excel, papel y WhatsApp: restaurantes, academias, tiendas, consultorios y salones. También personas con una idea propia. No son técnicos y casi siempre llegan desde el celular.

## Product Purpose

CReality Software hace software pequeño a la medida, rápido y a un precio que un negocio pequeño puede pagar. La página busca que el visitante arme su app y escriba por WhatsApp.

## Positioning

Lo que ya no cabe en un Excel y no encaja en una app hecha. Si una app ya hecha resuelve el problema por menos, lo decimos.

## Capabilities and Constraints

- Piezas que se combinan: inscripciones, pagos, citas, pedidos, inventario y recordatorios.
- Servicios: desarrollo web, CRM, chatbots para WhatsApp, apps móviles y agentes con IA (`lib/servicios.ts`). La IA es opcional en todos menos en los agentes.
- Precios, plazos y mensualidad: `lib/cotizador.ts` es la única fuente. Son un «desde»; el precio cerrado se da al ver el caso.
- La mensualidad cubre servidor, copias de seguridad y arreglos. No cubre cambios nuevos, la comisión de la pasarela ni la factura electrónica.
- Promesa confirmada: una primera versión para probar el mismo día.
- Contacto: WhatsApp +57 313 801 4146. No hay correo propio todavía; `creality.co` es de otra empresa.
- Stack: Next.js App Router, TypeScript, CSS Modules, Supabase para el blog.
- Dominio: crealitysoft.com.

## Brand Commitments

- **Logo:** los SVG de `/public/logos/` son definitivos.
- **Nombre:** CReality Software, con C y R en mayúscula.
- **Paleta:** azul marino `#001d4a`, ámbar `#ffb71b`, celeste `#dceefa` y blanco. El cielo de la historia es lo único que cambia de color.
- **Tipografía:** Archivo en todo el sitio. Condensada en el reloj, firme en los títulos, normal en el texto.
- **Lugar:** Facatativá, Colombia. Las rocas del paisaje son las Piedras del Tunjo.
- **Voz:** frases cortas, de tú, sin jerga técnica.

## Evidence on Hand

- Dream Sports: plataforma de inscripciones y deportistas que reemplazó hojas de cálculo. Imágenes en `/public/projects/`.
- Tracktech: app iOS de rastreo de vehículos. Está en la página de casos.
- Aula: plataforma propia para clases universitarias. No es un cliente.
- Tienda de barrio: piloto en preparación. No se muestran resultados hasta tenerlos.
- Los casos viven en `lib/casos.ts`; cada uno dice si es cliente, proyecto propio o está en camino.

## Product Principles

1. **Mostrar antes que explicar.** La historia y el armador hacen el trabajo que harían tres párrafos.
2. **Precio a la vista.** Nadie debería escribir solo para saber si le alcanza.
3. **Honestidad.** No prometemos lo que no podemos cumplir ni vendemos lo que no hace falta.
