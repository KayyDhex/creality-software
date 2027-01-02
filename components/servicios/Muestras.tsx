import type { Servicio } from '@/lib/servicios'
import s from './servicios.module.css'

/** Ejemplos inventados: enseñan cómo se vería, no son trabajos hechos. En ámbar, lo que agrega la IA. */
type Muestra = (p: { ia: boolean }) => React.ReactNode

const Web: Muestra = ({ ia }) => (
  <div className={s.navegador}>
    <p className={s.barra}><i /><i /><i /><span>tupanaderia.com</span></p>
    <div className={s.vitrina}>
      <strong>Pan caliente a las 6</strong>
      <p>Encarga hoy y recoge mañana.</p>
      <em>Hacer un encargo</em>
    </div>
    {ia ? (
      <div className={s.nuevo}>
        <p className={s.mio}>¿Tienen una torta sin azúcar para 10?</p>
        <p className={s.ambar}>Sí, la de zanahoria. Pídela con un día de anticipación. ¿Te la encargo?</p>
      </div>
    ) : (
      <ul className={s.vitrinas}><li>Pan</li><li>Tortas</li><li>Desayunos</li></ul>
    )}
  </div>
)

const CLIENTES = [
  ['Marta R.', 'Pidió precio hace 3 días', 'Escríbele hoy: preguntó dos veces'],
  ['Taller Ruiz', 'Tiene la cotización', 'Espera hasta el viernes, quedó en avisar'],
  ['Colegio San José', 'Compró en noviembre', 'Suele repetir en enero'],
]
const Crm: Muestra = ({ ia }) => (
  <div className={s.tarjeta}>
    <p className={s.encabezado}>Clientes por atender</p>
    <ul className={s.clientes}>
      {CLIENTES.map(([nombre, estado, consejo]) => (
        <li key={nombre}><b>{nombre}</b><span>{estado}</span>{ia && <span className={`${s.ambar} ${s.nuevo}`}>{consejo}</span>}</li>
      ))}
    </ul>
  </div>
)

const Chatbot: Muestra = ({ ia }) => (
  <div className={s.chat}>
    <p className={s.encabezado}>Taller de bicicletas</p>
    {ia ? (
      <div className={s.nuevo}>
        <p className={s.mio}>buenas, si la llevo ahorita me la arreglan pa mañana? son los frenos</p>
        <p className={s.ambar}>¡Hola! Si la traes antes de las 11, mañana a las 4 está lista. Los frenos van desde $25.000. ¿Te aparto el turno?</p>
        <p className={s.mio}>de una</p>
      </div>
    ) : (
      <div>
        <p className={s.suyo}>Hola, escoge una opción:<br />1. Horarios<br />2. Precios<br />3. Hablar con alguien</p>
        <p className={s.mio}>2</p>
        <p className={s.suyo}>Arreglo de frenos: desde $25.000.</p>
      </div>
    )}
  </div>
)

const App: Muestra = ({ ia }) => (
  <div className={s.telefono}>
    <p className={s.encabezado}>{ia ? 'Factura leída' : 'Nueva factura'}</p>
    <dl className={s.factura}>
      {[['Proveedor', 'Lácteos La Sabana'], ['Cajas', '12'], ['Total', '$340.000']].map(([campo, valor]) => (
        <div key={campo}><dt>{campo}</dt><dd className={ia ? `${s.ambar} ${s.nuevo}` : undefined}>{ia ? valor : 'Escríbelo aquí'}</dd></div>
      ))}
    </dl>
    <em>{ia ? 'Revisar y guardar' : 'Guardar'}</em>
  </div>
)

const Agente: Muestra = () => (
  <div className={s.chat}>
    <p className={s.encabezado}>Tu agente, lunes 7:00 a. m.</p>
    <div>
      <p className={s.ambar}>Revisé el inventario. El arroz y el aceite no llegan al jueves.</p>
      <p className={s.ambar}>Dejé listo el pedido al proveedor: 4 bultos y 2 cajas, $612.000. ¿Lo envío?</p>
      <p className={s.mio}>Sí, pero 3 bultos</p>
      <p className={s.ambar}>Cambiado a 3 bultos y enviado. Te aviso cuando confirmen.</p>
    </div>
  </div>
)

export const MUESTRAS: Record<Servicio['id'], Muestra> = { web: Web, crm: Crm, chatbots: Chatbot, apps: App, agentes: Agente }
