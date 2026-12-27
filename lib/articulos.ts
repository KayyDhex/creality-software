import type { Post } from './posts'

/**
 * Artículos que viven en el código: se revisan en la vista previa antes de salir
 * y no dependen de que la base del blog esté encendida.
 */
export const ARTICULOS: (Post & { content: string; published_at: string })[] = [
  {
    id: 'cuando-pasar-de-excel-a-una-app',
    slug: 'cuando-pasar-de-excel-a-una-app',
    title: 'Cuándo pasar de Excel a una app: 6 señales',
    excerpt:
      'Excel sirve más de lo que muchos vendedores de software admiten. Mira cuándo te alcanza, cuándo ya no y cómo cambiarte sin perder tus datos.',
    cover_image: null,
    author: 'CReality Software',
    tags: ['Excel', 'Pymes'],
    reading_time: 4,
    published_at: '2026-12-27T17:00:00Z',
    content: `
Casi todo negocio pequeño empieza en Excel, y está bien. Es barato, ya lo conoces y se acomoda a lo que sea. Vendemos apps y aun así te lo decimos: hay negocios que no necesitan nada más.

El problema es que Excel no avisa cuando se quedó corto. Lo notas después, en un pedido que se perdió o en un cliente al que le cobraste dos veces.

## Cuándo Excel todavía te alcanza

Quédate con tu hoja de cálculo si se cumplen estas tres cosas:

- La maneja una sola persona, o dos que se ponen de acuerdo fácil.
- La abres para revisar o sumar, y no mientras atiendes a un cliente.
- Si se daña hoy, puedes rehacerla en una tarde.

Si ese es tu caso, guárdala en la nube, haz una copia cada semana y sigue vendiendo.

## 6 señales de que ya se quedó corto

### 1. Hay más de una versión del archivo

![Tres versiones del mismo archivo: dos hojas y la del celular de tu socio](#versiones)

«Ventas_final», «Ventas_final_2» y la que tiene tu socio en el celular. Antes de comprar nada, prueba con un solo archivo en la nube: Excel permite que [varias personas lo editen a la vez](https://support.microsoft.com/es-es/Excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring). Si aun así aparecen copias, el problema ya es otro.

### 2. Escribes lo mismo dos veces

![Un pedido de 3 cajas pasa del chat al cuaderno y llega a la hoja como 8 cajas](#copias)

El pedido llega por WhatsApp, lo pasas al cuaderno y en la noche al Excel. Cada copia es una oportunidad de equivocarse, y es tiempo que nadie te paga.

### 3. Solo una persona lo entiende

![Una persona con la hoja en la mano y cuatro a su lado con dudas](#una-persona)

Si esa persona se enferma, el negocio trabaja a ciegas. Un sistema debería poder usarlo alguien que entró esta semana.

### 4. No sabes cuánto tienes sin ir a contar

![La hoja dice 12 y en el estante hay 7](#conteo)

La hoja dice que quedan doce y en el estante hay siete. Cuando nadie le cree al archivo, la gente deja de llenarlo y empeora más rápido.

### 5. Lo necesitas en el celular, frente al cliente

![Un pulgar tapa las celdas de una hoja en el celular mientras un cliente espera](#celular)

Buscar una celda en una pantalla pequeña mientras alguien espera no funciona. Aquí es donde más se nota la diferencia con una app.

### 6. Hay datos que no todos deberían ver

![Una hoja con las columnas de sueldos y deudas bajo candado](#privado)

En una hoja compartida es difícil que cada quien vea solo lo suyo. Si ahí están los sueldos, las deudas o los datos de tus clientes, conviene separarlos.

**¿Cuántas tienes?** Con una o dos, ordena primero el archivo. Con tres o más, vale la pena mirar otra opción.

## Haz esta cuenta antes de pagar por algo

Durante una semana, anota cuántos minutos al día se van en copiar datos, buscar información y corregir errores. Por ejemplo, 40 minutos al día, 26 días al mes, son unas 17 horas mensuales.

Multiplica tus horas por lo que vale una hora de quien hace ese trabajo. Ese es el gasto que ya tienes. Compáralo con lo que cuesta cambiarte: si el cambio sale más caro que el problema, espera.

![Calculadora de horas y pesos al mes](#cuenta)

## ¿Un programa ya hecho o uno a la medida?

Empieza siempre por buscar uno ya hecho. Para contabilidad, factura electrónica o una agenda sencilla hay buenos programas por una mensualidad, y te van a salir mejor.

Uno a la medida tiene sentido cuando tu forma de trabajar no cabe en ellos: vendes por peso y por caja, cobras distinto a cada cliente, o terminas usando el programa y además un Excel para lo que le falta. Esa última es la señal más clara de todas.

Si quieres comparar, aquí está [cuánto cuesta una app a la medida](/cuanto-cuesta-una-app), con ejemplos en pesos.

## Cómo cambiarte sin perder nada

1. **Escoge un solo proceso.** El que más tiempo te quita, como los pedidos o las citas. Lo demás se queda en Excel por ahora.
2. **Limpia la hoja.** Borra las columnas que nadie llena y unifica los nombres repetidos. Es mucho más fácil antes que después.
3. **Usa los dos a la vez unos días.** Si los números coinciden, ya puedes soltar el archivo.
4. **Guarda el Excel viejo.** Déjalo quieto, solo para consultar.

[Dream Sports](/casos#dream-sports) empezó así, con sus inscripciones en hojas de cálculo. Hoy sus inscripciones, usuarios y deportistas están en una plataforma propia.
`.trim(),
  },
]
