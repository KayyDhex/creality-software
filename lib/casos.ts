/** Un caso solo dice lo que ya pasó. Lo que está en camino se anuncia como tal, sin resultados. */
export type Estado = 'Cliente' | 'Proyecto propio' | 'En camino'

export type Caso = {
  slug: string
  nombre: string
  estado: Estado
  /** Qué se hizo, en palabras que alguien buscaría. */
  tipo: string
  titulo: string
  antes: string
  hicimos: string
  /** Lo que se puede hacer con el sistema. */
  puntos: string[]
  /** Página de búsqueda relacionada, si la hay. */
  enlace?: { href: string; texto: string }
}

export const CASOS: Caso[] = [
  {
    slug: 'dream-sports',
    nombre: 'Dream Sports',
    estado: 'Cliente',
    tipo: 'Página y plataforma web',
    titulo: 'Dream Sports dejó las hojas de cálculo',
    antes: 'Las inscripciones a sus eventos deportivos se llevaban a mano, en hojas de cálculo.',
    hicimos: 'Su página web y, por dentro, una plataforma para que su equipo maneje todo desde un solo lugar.',
    puntos: ['Inscripciones en línea', 'Usuarios y deportistas', 'Correos a todos los inscritos'],
    enlace: { href: '/apps-para-academias', texto: 'Mira cómo sería para tu academia' },
  },
  {
    slug: 'tracktech',
    nombre: 'Tracktech',
    estado: 'Cliente',
    tipo: 'App para iPhone',
    titulo: 'Tracktech ve sus camiones desde el celular',
    antes: 'Para saber dónde iba cada camión había que llamar o esperar el reporte del final del día.',
    hicimos: 'Una app para iPhone que muestra la flota en el mapa.',
    puntos: ['Ubicación de cada vehículo', 'Historial de rutas', 'Manejo de conductores'],
  },
  {
    slug: 'aula',
    nombre: 'Aula',
    estado: 'Proyecto propio',
    tipo: 'Plataforma web',
    titulo: 'Aula ordena las clases que dictamos',
    antes: 'Nadie nos la encargó. La hicimos para nuestras propias clases en la universidad.',
    hicimos: 'Una plataforma donde el profesor y los estudiantes ven lo mismo, sin perseguir archivos ni correos.',
    puntos: ['Actividades y entregas', 'Notas y promedios', 'Material de cada clase', 'Asistencia'],
  },
  {
    slug: 'tienda-de-barrio',
    nombre: 'Una tienda de barrio',
    estado: 'En camino',
    tipo: 'Plataforma a la medida con agente',
    titulo: 'Lo próximo: una tienda de barrio con su propio agente',
    antes: 'Estamos preparando una prueba para llevar las cuentas del día sin cuaderno.',
    hicimos: 'Cuando termine, contaremos aquí qué funcionó y qué no.',
    puntos: ['Cierre de caja', 'Reportes en Excel', 'Preguntas por chat'],
  },
]
