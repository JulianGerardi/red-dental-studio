import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppointmentRow, ChipsTurno, NombreTurno, TaskRow } from './DashboardRows'
import { DIAS } from './dashboard-data'
import type { AccionTurno } from './AppointmentCard'
import { Bloque, Lienzo, Muestra, Tabla, TablaPartes, Token, useMedidas } from '@/design-system/kit'
import { TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'

/* Los datos del día de la demo, los mismos de las cards. */
const DIA = DIAS['28-02-2026']!
const TURNO = DIA.appointments[0]!
const CHECK_IN = { ...DIA.appointments[1]!, accion: 'Check in' as const }
const CANCEL = { ...DIA.waiting[0]!, accion: 'Cancel' as const }
const TAREA = DIA.tasks[0]!

/* Una lista como la de ListGroup: cada fila en su card interna. */
const Caja = ({ ancho, children }: { ancho?: number; children: React.ReactNode }) => (
  <div className={cn(TARJETA_PANEL, 'max-w-full p-3')} style={ancho ? { width: ancho } : undefined}>
    <ul className="flex flex-col gap-3 [&>li]:rounded-lg [&>li]:bg-white [&>li]:shadow-inner-card">{children}</ul>
  </div>
)

type Args = { piece: 'Appointment row' | 'Task row'; action: AccionTurno; width: number; selected: boolean }

const meta = {
  title: 'Modules/Dashboard/Dashboard rows',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Las filas del Dashboard (`@/components/dashboard/DashboardRows`, 2026-10-12): **lo mismo que cada card del Figma, en menos alto**. El turno trae la hora, las iniciales, el nombre, *Check In*, provider y operatorio, los chips **TR** y **CC**, **Check In**, **Check Out** o **Cancel** (cada uno con su color: verde, azul y rojo, 2026-10-13; en el Dashboard, Appointments dice siempre Check In y Waiting Room siempre Check Out) y el kebab con *Edit appointment*; la tarea trae el tipo, *Requested*, el paciente, el documento, *Expired date*, *Register*, *Expiration date* y **Complete this Task**. No hay datos ni acciones nuevas.',
          '',
          '**Dónde:** Appointments, Waiting Room y Pending tasks del Dashboard, y Pending tasks y Pending documents de la ficha, adentro de *List group*: cada fila en su card interna (línea fina y sombra suave, como las salas), con tope y "Show N more" con scroll.',
          '',
          '**Se adaptan al ancho de su lista**, no al de la pantalla (`@container`): en angosto, en renglones (lo que no entra baja a su propio renglón en vez de cortarse); en columnas, como una tabla, desde 896px de lista el turno y desde 1024px la tarea, que tiene más partes. Con Appointments y Waiting Room a la par, una fila de 1440 o de 1920 queda en renglones: así no se corta el provider (2026-10-13).',
          '',
          '**`ocultarOperatorio`** (2026-10-19): saca el operatorio de la fila cuando la lista ya está filtrada por sala y lo dice el chip del título (la Waiting Room del Dashboard); el resto de `donde` (el provider) sigue igual. Ver *States → Operatory hidden*.',
          '',
          '**Probalo:** en *Playground* cambiá la pieza, la acción y el ancho desde *Controls*; tocá la fila, el botón y el kebab: hacen lo mismo que en la card (la fila abre la ficha rápida; el botón y el kebab, lo suyo).',
        ].join('\n'),
      },
    },
  },
  args: { piece: 'Appointment row', action: 'Check out', width: 400, selected: false },
  argTypes: {
    piece: { control: 'inline-radio', options: ['Appointment row', 'Task row'], description: 'Qué fila se ve.' },
    action: { control: 'inline-radio', options: ['Check in', 'Check out', 'Cancel'], description: 'El botón del turno, el mismo de la card: verde, azul o rojo.' },
    width: { control: { type: 'range', min: 300, max: 1200, step: 10 }, description: 'Ancho de la lista: en columnas desde 896px (turno) y 1024px (tarea).' },
    selected: { control: 'boolean', description: 'Con la ficha rápida abierta desde esta fila.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

export const Playground: Story = {
  render: (a) => a.piece === 'Task row'
    ? <Caja ancho={a.width}><li><TaskRow task={TAREA} /></li></Caja>
    : <Caja ancho={a.width}><li><AppointmentRow appt={{ ...TURNO, accion: a.action }} activa={a.selected} onSelect={() => {}} onEdit={() => {}} /></li></Caja>,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    /* La tarea pasa a columnas desde 1024px de lista: el lienzo necesita más que los 960 de siempre. */
    <Lienzo className="max-w-[1200px]">
      <Bloque titulo="Appointment row" nota="Angosta (una columna del Dashboard) y ancha. Lo mismo que AppointmentCard.">
        <Caja ancho={400}><li><AppointmentRow appt={TURNO} onSelect={() => {}} onEdit={() => {}} /></li></Caja>
        <Caja ancho={1000}><li><AppointmentRow appt={TURNO} onSelect={() => {}} onEdit={() => {}} /></li></Caja>
        <TablaPartes partes={[
          ['Time box', 'La hora en el cuadrado celeste de Pending tasks (CAJA_ICONO), con el reloj encima y la hora en 12px Semibold tabular, del alto de la fila: es la columna por la que se lee una agenda. Ancha, en una línea de 72px (2026-12-01).', 'CAJA_ICONO · appt.time'],
          ['Initials', 'Las iniciales en el cuadrado azul de la card, a 28px.', 'appt.initials'],
          ['Row', 'Tocar la fila abre la ficha rápida flotando al lado (2026-10-19), como la card; el botón, el kebab y los links de adentro no la abren. Hover gris.', 'onSelect · data-appt-row'],
          ['Name', 'Botón: abre la misma ficha y es el camino con teclado (aria-expanded).', 'NombreTurno'],
          ['Check in', 'La pill verde de la card.', 'StatusPill'],
          ['Provider · Operatory', 'Los dos campos grises de la card. Angosta, en un renglón; ancha, cada uno en su columna. Con ocultarOperatorio, sólo el provider: ver States.', 'appt.provider · appt.operatory'],
          ['CC · TR', 'La pill de Clinical mode, en su orden (CC · TR): hecho, verde lleno con tilde; pendiente, rojo suave con cruz. sm en la fila, md en la card (#297).', 'ChipsTurno · ClinicalBadge'],
          ['Check In / Check Out / Cancel', 'El botón del pie de la card, en sm: el mismo texto, la flecha y el mismo aviso. El color dice la acción: success, primary o destructive (ACCION_TURNO).', 'Button · accionTurno'],
          ['Menu', 'El ⋮ con los bloques de toda botonera: Edit appointment · Edit patient │ Check in │ No-show · Cancel. Avatar, ⋮ y botón sobresalen de sus renglones (-my-*) para no empujar la fila ni montarse entre sí (#300).', 'MenuCard · RowActionsItems'],
        ]} />
        <div className="flex items-center gap-4">
          <NombreTurno appt={TURNO} onSelect={() => {}} />
          <ChipsTurno />
        </div>
      </Bloque>
      <Bloque titulo="Task row" nota="La fila de Pending tasks y Pending documents (CON-4321, CON-4323). Lo que dice cada entidad sale de filaPendiente; las acciones, de su estado. Se listan con PendingTaskList.">
        <Caja ancho={400}><li><TaskRow task={TAREA} /></li></Caja>
        <Caja ancho={1100}><li><TaskRow task={TAREA} /></li></Caja>
        <TablaPartes partes={[
          ['Icon', 'El ícono del tipo en el cuadrado celeste de 36px.', 'task.kind · CAJA_ICONO'],
          ['Title · state · notice', 'El título de la entidad, la pill de su estado y, si corresponde, ASAP o Controlled.', 'filaDe · Pill'],
          ['Chips', 'Dos procedimientos o medicaciones; "+N" abre la lista completa. Los largos se cortan, con su tooltip.', 'Chip · ChipMas · Popover'],
          ['Meta', 'El paciente (sólo en el Dashboard), el provider y la fecha de registro o la firma que falta.', 'filaDe'],
          ['Time', 'Overdue o Due in N days y su fecha; sin fecha límite, Pending N days. Rojo si venció, vence hoy o en 3 días o menos.', 'filaDe'],
          ['Document', 'Abre el documento. Punto rojo si falta una firma; sin documento, el lugar queda vacío.', 'ICONO_SUELTO · Globo punto'],
          ['Action', 'El paso que sigue (Request, Delivered, Activate, Complete, Fulfill, Sign). Sin permiso no se muestra.', 'Button sm · accionPrincipal'],
          ['⋮', 'Edit o View │ el paso │ Reject · Cancel │ Delete. En la Clinical note no va.', 'MenuTarea'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo className="max-w-[1200px]">
      <div className="grid gap-6 md:grid-cols-2">
        <Muestra titulo="Check In, Check Out and Cancel" nota="Las tres acciones, cada una con su color para no confundirlas: Check In verde, Check Out azul, Cancel rojo.">
          <Caja><li><AppointmentRow appt={CHECK_IN} /></li><li><AppointmentRow appt={TURNO} /></li><li><AppointmentRow appt={CANCEL} /></li></Caja>
        </Muestra>
        <Muestra titulo="Selected" nota="Con la ficha rápida abierta desde la fila: fondo celeste.">
          <Caja><li><AppointmentRow appt={TURNO} activa onSelect={() => {}} /></li></Caja>
        </Muestra>
        <Muestra titulo="Narrow (340px)" nota="Dos renglones del alto de su texto, centrados contra la hora: nombre con CC · TR y ⋮; provider y sala con el botón. Un nombre largo se corta con elipsis y se lee entero al pasar el mouse.">
          <Caja ancho={340}><li><AppointmentRow appt={TURNO} /></li><li><TaskRow task={TAREA} /></li></Caja>
        </Muestra>
        <Muestra titulo="Under 320px (@xs, 290px)" nota="CC y TR bajan a un tercer renglón con el botón: si no, no dejaban ver el nombre (#305).">
          <Caja ancho={290}><li><AppointmentRow appt={TURNO} onSelect={() => {}} /></li><li><AppointmentRow appt={CHECK_IN} onSelect={() => {}} /></li></Caja>
        </Muestra>
        <Muestra titulo="Menu expanded (381px)" nota="Con el menú lateral expandido la lista mide 381px: los mismos dos renglones, con gap de 12px para que el fondo del ⋮ en hover no se monte sobre el botón (#300).">
          <Caja ancho={381}><li><AppointmentRow appt={TURNO} /></li><li><AppointmentRow appt={CHECK_IN} /></li></Caja>
        </Muestra>
        <Muestra titulo="Menu collapsed (408px)" nota="El mismo dashboard con el menú colapsado: igual, con más lugar para el nombre.">
          <Caja ancho={408}><li><AppointmentRow appt={TURNO} /></li><li><AppointmentRow appt={CHECK_IN} /></li></Caja>
        </Muestra>
        <Muestra titulo="Operatory hidden" nota="Con ocultarOperatorio: la Waiting Room del Dashboard, filtrada por una sala, ya decía la sala en el chip del título (hoy la Waiting Room tiene su propio Filter y no la usa); repetirla en cada fila era ruido (Julián, 2026-10-19).">
          <Caja><li><AppointmentRow appt={TURNO} ocultarOperatorio /></li></Caja>
        </Muestra>
        <div className="md:col-span-2">
          <Muestra titulo="Wide" nota="En columnas, alineadas fila con fila: turnos a 1000px, tareas a 1100px.">
            <Caja ancho={1000}><li><AppointmentRow appt={TURNO} /></li><li><AppointmentRow appt={CHECK_IN} /></li><li><AppointmentRow appt={CANCEL} /></li></Caja>
            <Caja ancho={1100}><li><TaskRow task={TAREA} /></li><li><TaskRow task={DIA.tasks[2]!} /></li></Caja>
          </Muestra>
        </div>
      </div>
    </Lienzo>
  ),
}

function MedidasFila() {
  const fila = useMedidas('[data-appt-row]')
  const nombre = useMedidas('[data-appt-row] button span')
  return (
    <>
      <div ref={fila.ref}>
        <div ref={nombre.ref}><Caja ancho={400}><li><AppointmentRow appt={TURNO} onSelect={() => {}} /></li></Caja></div>
      </div>
      <Tabla encabezado={['Part', 'Height', 'Padding', 'Text']} minimo={480}>
        <tr><td className="font-semibold">Row</td><td className="tabular-nums">{fila.m?.alto}</td><td className="tabular-nums">{fila.m?.padding}</td><td>—</td></tr>
        <tr><td className="font-semibold">Name</td><td>—</td><td>—</td><td className="tabular-nums">{nombre.m?.texto} · {nombre.m?.peso}</td></tr>
      </Tabla>
    </>
  )
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Size" nota="Leído de la fila dibujada (angosta, 400px). El botón es Button sm (28px); el kebab, el de la card (32px). La card de turno mide 190px; la fila, menos de la mitad.">
        <MedidasFila />
      </Bloque>
      <Bloque titulo="Colors" nota="Los mismos tokens que la card de turno y la de tarea (src/index.css).">
        <Tabla encabezado={['Part', 'Fill', 'Text']} minimo={560}>
          <tr><td className="font-semibold">Time box</td><td><Token nombre="info-bg" /></td><td><Token nombre="dash-busy-fg" /></td></tr>
          <tr><td className="font-semibold">TR done</td><td><Token nombre="green" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">CC pending</td><td><Token nombre="status-bad-muted" /></td><td><Token nombre="status-bad-strong" /></td></tr>
          <tr><td className="font-semibold">Check in</td><td><Token nombre="dash-ok-fg" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Check out</td><td><Token nombre="dash-blue" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Cancel</td><td><Token nombre="dash-bad-fg" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Selected row</td><td><Token nombre="info-bg" /></td><td>—</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
