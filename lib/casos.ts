/** Un caso solo dice lo que ya pasó. Lo que aún no está hecho no se publica. */
export type Caso = {
  slug: string
  nombre: string
  /** Qué se hizo, en palabras que alguien buscaría. */
  tipo: string
  titulo: string
  antes: string
  hicimos: string
  /** Lo que se puede hacer con el sistema. */
  puntos: string[]
  /** Página de búsqueda relacionada, si la hay. */
  enlace?: { href: string; texto: string }
  /** Sitio público del proyecto. */
  sitio?: string
}

export const CASOS: Caso[] = [
  {
    slug: 'dream-sports',
    nombre: 'Dream Sports',
    tipo: 'Página y plataforma web',
    titulo: 'Dream Sports dejó las hojas de cálculo',
    antes: 'Las inscripciones a sus eventos deportivos se llevaban a mano, en hojas de cálculo.',
    hicimos: 'Su página web y, por dentro, una plataforma para que su equipo maneje todo desde un solo lugar.',
    puntos: ['Inscripciones en línea', 'Usuarios y deportistas', 'Correos a todos los inscritos'],
    enlace: { href: '/apps-para-academias', texto: 'Mira cómo sería para tu academia' },
    sitio: 'https://www.dreamsportsinternational.com/',
  },
  {
    slug: 'tracktech',
    nombre: 'Tracktech',
    tipo: 'App para iPhone',
    titulo: 'Tracktech ve sus camiones desde el celular',
    antes: 'Para saber dónde iba cada camión había que llamar o esperar el reporte del final del día.',
    hicimos: 'Una app para iPhone que muestra la flota en el mapa.',
    puntos: ['Ubicación de cada vehículo', 'Historial de rutas', 'Manejo de conductores'],
  },
  {
    slug: 'aula',
    nombre: 'Aula',
    tipo: 'Plataforma para clases',
    titulo: 'Aula pone toda la clase en un solo lugar',
    antes: 'Las notas en un Excel, las diapositivas en otra parte y la asistencia en una lista de papel.',
    hicimos: 'Una plataforma donde el profesor y los estudiantes ven lo mismo. Se puede adaptar a una universidad, un colegio o una academia.',
    puntos: ['Actividades y entregas', 'Notas y promedios', 'Material de cada clase', 'Asistencia'],
  },
]
