/** Pantallas de ejemplo de cada página: una por punto, en el mismo orden. */
export type Fila = {
  texto: string
  sub?: string
  dato?: string
  /** Lo que decía antes del cambio; la pantalla muestra el paso de uno a otro. */
  antes?: string
  /** Resalta lo que la app acaba de hacer. */
  nuevo?: boolean
  /** En vez de una fila, un mensaje de chat. */
  voz?: 'mio' | 'suyo'
}
export type Pantalla = { titulo: string; grande?: string; filas: Fila[]; boton?: string }

export const DEMOS: Record<string, Pantalla[]> = {
  'apps-para-restaurantes': [
    {
      titulo: 'La carta', grande: 'Mesa 4',
      filas: [
        { texto: 'Ajiaco', dato: '$28.000' },
        { texto: 'Limonada', antes: '$8.000', dato: '$9.000', nuevo: true },
        { texto: 'Mojarra frita', antes: '$34.000', dato: 'Agotada', nuevo: true },
        { texto: 'Natas', dato: '$12.000' },
      ],
    },
    {
      titulo: 'Cocina', grande: 'Mesa 4',
      filas: [
        { texto: '1 Ajiaco', sub: 'Sin alcaparras', dato: 'Listo', antes: 'Nuevo', nuevo: true },
        { texto: '1 Limonada', dato: 'Nuevo' },
        { texto: '1 Natas', dato: 'Nuevo' },
      ],
    },
    {
      titulo: 'Cuenta de la mesa 4', grande: '$49.000',
      filas: [
        { texto: 'Ajiaco', dato: '$28.000' },
        { texto: 'Limonada', dato: '$9.000' },
        { texto: 'Natas', dato: '$12.000' },
        { texto: 'Estado', antes: 'Por pagar', dato: 'Pagada', nuevo: true },
      ],
    },
  ],
  'apps-para-academias': [
    {
      titulo: 'Inscripción', grande: 'Sara',
      filas: [
        { texto: 'Edad', dato: '9 años' },
        { texto: 'Grupo', dato: 'Martes y jueves' },
        { texto: 'Acudiente', dato: 'Paola' },
        { texto: 'Estado', antes: 'Pendiente', dato: 'Inscrita', nuevo: true },
      ],
    },
    {
      titulo: 'Pagos del mes', grande: '3 de 4 al día',
      filas: [
        { texto: 'Ana', dato: 'Al día' },
        { texto: 'Sara', antes: 'Debe', dato: 'Al día', nuevo: true },
        { texto: 'Mateo', dato: 'Al día' },
        { texto: 'Luis', dato: 'Debe' },
      ],
    },
    {
      titulo: 'Recordatorio para Luis',
      filas: [
        { texto: 'Hola, Luis. El viernes vence tu mensualidad. Puedes pagarla aquí.', voz: 'mio' },
        { texto: '¡Listo! Ya pagué.', voz: 'suyo' },
        { texto: 'Mensualidad de Luis', antes: 'Debe', dato: 'Al día', nuevo: true },
      ],
    },
  ],
  'apps-para-tiendas': [
    {
      titulo: 'Pedidos de hoy', grande: '3 pedidos',
      filas: [
        { texto: 'Marta', sub: 'Llegó por WhatsApp', dato: 'Nuevo', nuevo: true },
        { texto: 'Taller Ruiz', sub: 'Llamó por teléfono', dato: 'Nuevo' },
        { texto: 'Don Jorge', sub: 'En el mostrador', dato: 'Nuevo' },
      ],
    },
    {
      titulo: 'Inventario', grande: 'Después de vender',
      filas: [
        { texto: 'Camisetas', antes: '12', dato: '11', nuevo: true },
        { texto: 'Gorras', dato: '8' },
        { texto: 'Medias', antes: '1', dato: 'Se acabó', nuevo: true },
      ],
    },
    {
      titulo: 'Por entregar', grande: 'Queda 1',
      filas: [
        { texto: 'Marta', antes: 'Empacado', dato: 'Entregado', nuevo: true },
        { texto: 'Taller Ruiz', dato: 'Empacado' },
        { texto: 'Don Jorge', dato: 'Entregado' },
      ],
    },
  ],
  'apps-para-consultorios': [
    {
      titulo: 'Escoge tu hora', grande: 'Martes',
      filas: [
        { texto: '9:00', dato: 'Ocupada' },
        { texto: '10:30', antes: 'Libre', dato: 'Tu cita', nuevo: true },
        { texto: '11:00', dato: 'Ocupada' },
        { texto: '3:00', dato: 'Libre' },
      ],
    },
    {
      titulo: 'Tu día', grande: 'Martes',
      filas: [
        { texto: 'Valoración', sub: '9:00 a 10:00', dato: '1 hora' },
        { texto: 'Control', sub: '10:30 a 10:50', dato: '20 min', nuevo: true },
        { texto: 'Valoración', sub: '11:00 a 12:00', dato: '1 hora' },
      ],
    },
    {
      titulo: 'Recordatorio para Ana',
      filas: [
        { texto: 'Hola, Ana. Mañana tienes control a las 10:30. ¿Vienes?', voz: 'mio' },
        { texto: 'Sí, allá estaré.', voz: 'suyo' },
        { texto: 'Cita de Ana', antes: 'Sin confirmar', dato: 'Confirmada', nuevo: true },
      ],
    },
  ],
  'desarrollo-de-software-facatativa': [
    {
      titulo: 'CReality',
      filas: [
        { texto: 'Hola, así llevo los pedidos de la ferretería. Te mando la foto del cuaderno.', voz: 'suyo' },
        { texto: 'cuaderno.jpg', voz: 'suyo' },
        { texto: 'Se entiende perfecto. Hoy mismo te mandamos algo para probar.', voz: 'mio' },
      ],
    },
    {
      titulo: 'Primera versión', grande: 'Mi ferretería',
      filas: [
        { texto: 'Tornillo de 2"', sub: 'Se vende por caja', dato: '40' },
        { texto: 'Cable calibre 12', sub: 'Se vende por metro', dato: '85' },
        { texto: 'Pintura blanca', sub: 'Se vende por galón', antes: '7', dato: '6', nuevo: true },
      ],
    },
    {
      titulo: 'Antes de empezar',
      filas: [
        { texto: 'Precio', antes: 'Desde', dato: 'Cerrado', nuevo: true },
        { texto: 'Tus datos', dato: 'Cargados' },
        { texto: 'Tu equipo', dato: 'Videollamada' },
      ],
    },
  ],
}

/** Dibujos que los artículos pueden citar en su texto con ![descripción](#nombre). */
export const DIBUJOS_DE_ARTICULO = ['versiones', 'copias', 'una-persona', 'conteo', 'celular', 'privado', 'cuenta'] as const
export type DibujoDeArticulo = (typeof DIBUJOS_DE_ARTICULO)[number]

/** Horas al mes que se van en trabajo repetido, redondeadas. */
export const horasAlMes = (minutosAlDia: number, diasAlMes = 26) => Math.round((minutosAlDia * diasAlMes) / 60)
