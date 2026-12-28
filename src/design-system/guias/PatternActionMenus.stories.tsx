import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Archive, ArchiveRestore, Ban, CalendarCheck, CalendarX, Copy, Eye, FileText, GitCompareArrows, ListPlus, LogIn, LogOut, PanelTop, Pause, Pencil, Power,
  PowerOff, RotateCcw, Trash2, UserMinus, UserPen, UserPlus, UserX, type LucideIcon,
} from 'lucide-react'
import { ACCION_CONDICION, accionesCondicion } from '@/components/clinical/accionesCondicion'
import { ACCION, BLOQUEO_EJECUCION, ItemsAcciones, TONO_PROCEDIMIENTO, accionesDe as accionesProcedimiento, type ContextoPlan } from '@/components/clinical/accionesProcedimiento'
import { TONO_PROBLEMA } from '@/components/clinical/RecordDetail'
import { registrosDe, type TipoRegistro } from '@/components/clinical/registros'
import { ItemsCaso, TONO_CASO, accionesCaso, accionesTratamiento } from '@/components/clinical/TreatmentPlanSection'
import { ItemsTarea, TONO_ESTADO, accionesDe as accionesTarea, conPdf, etiquetaDe } from '@/components/dashboard/tareas'
import { Pill, type PillTone } from '@/components/ui/pill'
import { RowActionsItems, RowActionsMenu, bloqueDe, esRoja, porGrupo, type ItemMenu } from '@/components/ui/row-actions-menu'
import { ConMotivo } from '@/components/ui/tooltip'
import type { EstadoProblema, EstadoProcedimiento } from '@/data/clinical-mode'
import type { EstadoCaso } from '@/data/treatment-plan'
import { Bloque, Tabla } from '@/design-system/kit'
import { cn } from '@/lib/utils'
import { C, Guia, Reglas, Seccion, SiNo } from './guia'

/* La guía de botoneras de Abril, con el ⋮ de la app. Regla en design-reference/figma/README.md, "botoneras por entidad y estado". */
const meta = {
  title: 'Patterns/Action menus',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const nada = () => {}
const it = (label: string, icon: LucideIcon, motivo?: string): ItemMenu => ({ label, icon, motivo })

type Fila = { estado: string; tono?: PillTone; donde?: string; items: ItemMenu[]; menu?: ReactNode }
type Entidad = { n: number; nombre: string; nota?: ReactNode; filas: Fila[] }

/* ── Leídas del código de la app ── */
const procedimiento = (estado: EstadoProcedimiento, contexto: ContextoPlan, donde?: string, enPlanning = false): Fila => {
  const grupos = accionesProcedimiento(estado, contexto, enPlanning)
  return {
    estado, donde, tono: TONO_PROCEDIMIENTO[estado],
    items: grupos.flat().map((a) => it(ACCION[a.accion].label, ACCION[a.accion].icono, a.bloqueada ? a.motivo ?? BLOQUEO_EJECUCION : undefined)),
    menu: <ItemsAcciones grupos={grupos} onElegir={nada} />,
  }
}
const condicion = (estado: EstadoProblema): Fila => ({
  estado, tono: TONO_PROBLEMA[estado],
  items: accionesCondicion(estado, false).map(({ accion, motivo }) => it(ACCION_CONDICION[accion].label, ACCION_CONDICION[accion].icono, motivo)),
})
const CASOS: EstadoCaso[] = ['Planning', 'Presented', 'Waiting for consent', 'Accepted', 'In progress', 'Discarded', 'Cancelled', 'Expired']
const deCaso = (acciones: typeof accionesCaso): Fila[] => CASOS.map((estado) => ({
  estado, tono: TONO_CASO[estado], items: acciones(estado).map((a) => it(a.label, a.icono)), menu: <ItemsCaso estado={estado} onElegir={nada} />,
}))
const registro = (kind: TipoRegistro, estados: string[]): Fila[] => estados.map((state) => {
  const base = { ...registrosDe(kind)[0]!, state, pdf: true }
  const task = { ...base, pdf: conPdf(base, state) }
  const [acceso, ...resto] = accionesTarea(task).map((a) => it(etiquetaDe(a), Eye))
  return {
    estado: state, tono: TONO_ESTADO[state], items: [acceso!, ...(task.pdf ? [it('View PDF', FileText)] : []), ...resto],
    menu: <ItemsTarea task={task} onAccion={nada} pdf />,
  }
})

/* ── Escritas en su pantalla: las mismas acciones, acá ── */
const HORA = 'Available once the appointment time has passed.'
const editar = it('Edit', Pencil)
const borrar = it('Delete', Trash2)
const activar = it('Activate', Power)
const desactivar = it('Deactivate', Power)
const deTurno = [it('Edit appointment', Pencil), it('Edit patient', UserPen)]
const dePaciente = [it('Overview', PanelTop), it('Edit patient', UserPen)]
const cancelar = it('Cancel', CalendarX)
const activoInactivo = (acceso: ItemMenu[]): Fila[] => [
  { estado: 'Active', tono: 'success', items: [...acceso, desactivar, borrar] },
  { estado: 'Inactive', tono: 'danger', items: [...acceso, activar, borrar] },
]

const CLINICAS: Entidad[] = [
  {
    n: 1, nombre: 'Procedure',
    nota: <>En un caso, <i>Start</i> y <i>Complete</i> esperan a que el plan esté aceptado. <i>Remove from visit</i> y <i>Remove from case</i> sólo con el caso en Planning: desvinculan, no borran. <i>Delete</i>, sólo en Planned.</>,
    filas: [
      procedimiento('Planned', 'sin-plan', 'Unassigned'),
      procedimiento('Planned', 'planificando', 'Case in Planning', true),
      procedimiento('Planned', 'planificando', 'Case in Presented'),
      procedimiento('Pending', 'esperando-consentimiento', 'Case in Waiting for consent'),
      procedimiento('Pending', 'ejecutable', 'Case in Accepted or In progress'),
      procedimiento('In progress', 'ejecutable'),
      ...(['Completed', 'Discontinued', 'Discarded', 'Referred'] as const).map((e) => procedimiento(e, 'ejecutable')),
    ],
  },
  { n: 2, nombre: 'Treatment: case', nota: 'Case y Treatment comparten un solo ⋮: los subtítulos aparecen cuando las dos partes tienen acciones.', filas: deCaso(accionesCaso) },
  { n: 2, nombre: 'Treatment: plan', nota: 'Sin acciones en ninguna de las dos partes, el menú dice No actions available.', filas: deCaso(accionesTratamiento) },
  {
    n: 3, nombre: 'Finding',
    nota: <>Avanzar tiene dos bloques: los que dejan el finding activo y los que lo cierran. <i>Treated</i> queda en gris si no hay un procedimiento vinculado Completed. <i>In treatment</i> lo pone el sistema al aceptarse el plan. <i>Discard</i> sale de Active, In treatment y Monitoring; en Discarded queda sólo <i>Edit</i>.</>,
    filas: (['Active', 'In treatment', 'Monitoring', 'Referred', 'Clinic declined', 'Patient declined', 'No treatment needed', 'Treated', 'Externally treated', 'Discarded'] as const).map(condicion),
  },
  { n: 6, nombre: 'Prescription', nota: <>Fuera de Pending, <i>View</i> abre la misma ficha en sólo lectura, titulada <i>View prescription</i> y sin <i>Save</i>. <i>Expired</i> lo pone el sistema.</>, filas: registro('Prescriptions', ['Pending', 'Active', 'Cancelled', 'Expired']) },
  { n: 7, nombre: 'Referral', nota: <>Fuera de Pending, <i>View</i> abre la misma ficha en sólo lectura, titulada <i>View referral</i> y sin <i>Save</i>. Cada cambio de estado pide confirmar.</>, filas: registro('Referrals', ['Pending', 'Requested', 'Completed', 'Rejected', 'Cancelled']) },
  { n: 8, nombre: 'Lab order', nota: <>Fuera de Pending, <i>View</i> abre la misma ficha en sólo lectura, titulada <i>View lab order</i> y sin <i>Save</i>. <i>Delivered</i> va antes que <i>Delayed</i>: es el camino habitual.</>, filas: registro('Lab orders', ['Pending', 'Requested', 'Delayed', 'Delivered', 'Rejected', 'Cancelled']) },
]

const TURNOS: Entidad[] = [
  {
    n: 4, nombre: 'Appointment',
    nota: <>En el Dashboard la fila mezcla cita y paciente, por eso las etiquetas llevan la entidad. En Scheduling, <i>Edit</i> es el lápiz del detalle, y el paso que sigue (<i>Booked</i>, <i>Check in</i>) es su botón. <i>No-show</i> queda en gris hasta la hora del turno y, en Scheduling, <i>Cancel</i> desde que empieza. <i>Check out</i>, en gris mientras el encuentro está On hold.</>,
    filas: [
      { estado: 'Booked', donde: 'Dashboard › Appointments', items: [...deTurno, it('Check in', LogIn), it('No-show', UserX, HORA), cancelar] },
      { estado: 'Checked in', donde: 'Dashboard › Waiting room', items: [...deTurno, cancelar] },
      { estado: 'On hold', donde: 'Dashboard › Waiting room', items: [...deTurno, it('Check out', LogOut, 'Check out is not available while the encounter is on hold.')] },
      { estado: 'Ready to check out', donde: 'Dashboard › Waiting room', items: [...deTurno, it('Check out', LogOut)] },
      { estado: 'Proposed', donde: 'Scheduling › detail', items: [editar, it('Booked', CalendarCheck), it('Waiting list', ListPlus), cancelar] },
      { estado: 'Booked', donde: 'Scheduling › detail', items: [editar, it('Check in', LogIn), it('No-show', UserX, HORA), cancelar] },
      { estado: 'Check-in', donde: 'Scheduling › detail', items: [editar, cancelar] },
      ...['Fulfilled', 'No-show', 'Cancelled'].map((estado) => ({ estado, donde: 'Scheduling › detail', items: [] })),
    ],
  },
  {
    n: 15, nombre: 'Patient', nota: <>En la tabla y en Recent patients la fila es un paciente: <i>Overview</i> abre su ficha. La de Today appointments es una cita: su acción va primero. <i>Deactivate patient</i>, sólo en un paciente Active.</>,
    filas: [
      { estado: 'Active', donde: 'Table and Recent patients', items: [...dePaciente, it('Deactivate patient', PowerOff)] },
      { estado: 'Inactive', donde: 'Table and Recent patients', items: dePaciente },
      { estado: 'Any', donde: 'Patients › Today appointments', items: deTurno },
    ],
  },
]

const SETTINGS: Entidad[] = [
  {
    n: 5, nombre: 'Employee', nota: <><i>Disable</i> y <i>Enable clinical practitioner</i> se alternan: es un atributo, no un estado. Se puede volver de <i>Suspend</i>; de <i>Terminate</i>, no.</>,
    filas: [
      { estado: 'Active', tono: 'success', items: [editar, it('Disable clinical practitioner', UserMinus), it('Suspend', Pause), it('Terminate', Ban), borrar] },
      { estado: 'Inactive', tono: 'neutral', items: [editar, it('Enable clinical practitioner', UserPlus), it('Reactivate', RotateCcw), it('Terminate', Ban), borrar] },
    ],
  },
  {
    n: 9, nombre: 'Fee schedule', nota: <>Sin <i>Delete</i>. <i>Archive</i> se revierte con <i>Unarchive</i>, así que no va en rojo. <i>Compare fees</i>, si tiene versiones anteriores.</>,
    filas: [
      { estado: 'Active', tono: 'success', items: [editar, it('Compare fees', GitCompareArrows), desactivar, it('Archive', Archive)] },
      { estado: 'Inactive', tono: 'danger', items: [editar, it('Compare fees', GitCompareArrows), activar, it('Archive', Archive)] },
      { estado: 'Archived', tono: 'neutral', items: [editar, it('Compare fees', GitCompareArrows), it('Unarchive', ArchiveRestore)] },
    ],
  },
  {
    n: 10, nombre: 'Role', nota: <>Un rol del sistema no se edita, no se desactiva ni se borra: <i>View</i> lo abre en sólo lectura.</>,
    filas: [...activoInactivo([editar, it('Duplicate', Copy)]), { estado: 'System role', tono: 'neutral', items: [it('View', Eye), it('Duplicate', Copy)] }],
  },
  { n: 11, nombre: 'Consent template', nota: <>Única excepción a <i>Edit o View primero</i>: al elegir la plantilla, el editor se abre al costado.</>, filas: activoInactivo([]) },
  { n: 12, nombre: 'Carrier', filas: [{ estado: 'No states', items: [editar, borrar] }] },
  { n: 13, nombre: 'Insurance plan', filas: activoInactivo([editar]) },
  { n: 14, nombre: 'Location', filas: [{ estado: 'No states', items: [editar, borrar] }] },
]

/* Las etiquetas de un bloque, con el rojo y el gris del menú. */
function Etiquetas({ items }: { items: ItemMenu[] }) {
  if (!items.length) return <span className="text-ink-muted">—</span>
  return (
    <span className="flex flex-col items-start gap-1">
      {items.map((x) => (
        <ConMotivo key={x.label} motivo={x.motivo} side="top">
          <span className={cn(x.motivo ? 'text-ink-faint' : esRoja(x.label) ? 'text-dash-bad-fg' : 'text-ink')}>{x.label}</span>
        </ConMotivo>
      ))}
    </span>
  )
}

const enBloque = (items: ItemMenu[], bloques: number[]) => porGrupo(items, (x) => x.label).flat().filter((x) => bloques.includes(bloqueDe(x.label)))

/* Los estados seguidos con el mismo menú, en una sola fila. */
const firma = (f: Fila) => [f.donde, ...f.items.map((x) => x.label + (x.motivo ?? ''))].join('|')
const juntar = (filas: Fila[]) => filas.reduce<Fila[][]>((g, f) => {
  const ultimo = g[g.length - 1]
  if (ultimo && firma(ultimo[0]!) === firma(f)) ultimo.push(f)
  else g.push([f])
  return g
}, [])
const nombreEstado = (e: string) => (e === 'Cancelled' ? 'Canceled' : e)

function TablaEntidad({ nombre, nota, n, filas }: Entidad) {
  const conDonde = filas.some((f) => f.donde)
  return (
    <Bloque titulo={`${n}. ${nombre}`} nota={nota}>
      <Tabla encabezado={['State', ...(conDonde ? ['Where'] : []), 'Access', 'Move forward', 'Close', 'Remove', 'Menu']} minimo={conDonde ? 860 : 720} arriba>
        {juntar(filas).map((g) => {
          const f = g[0]!
          const estados = g.map((x) => nombreEstado(x.estado)).join(', ')
          return (
            <tr key={`${estados}-${f.donde}`}>
              <td className="w-[210px]">
                <span className="flex flex-wrap gap-1.5">
                  {f.tono ? g.map((x) => <Pill key={x.estado} tone={x.tono} size="sm">{nombreEstado(x.estado)}</Pill>) : <span className="font-medium text-ink">{estados}</span>}
                </span>
              </td>
              {conDonde && <td className="w-[180px] text-ink-medium">{f.donde ?? 'Any'}</td>}
              {[[0], [1, 2], [3], [4]].map((b) => <td key={b[0]}><Etiquetas items={enBloque(f.items, b)} /></td>)}
              <td className="w-[60px] py-2!">
                <RowActionsMenu label={`${nombre}, ${estados}${f.donde ? `, ${f.donde}` : ''}`}>{f.menu ?? <RowActionsItems items={f.items} />}</RowActionsMenu>
              </td>
            </tr>
          )
        })}
      </Tabla>
    </Bloque>
  )
}

const Grupo = ({ titulo, entidades }: { titulo: string; entidades: Entidad[] }) => (
  <Seccion titulo={titulo}>
    <div className="flex flex-col gap-8">{entidades.map((e) => <TablaEntidad key={e.nombre} {...e} />)}</div>
  </Seccion>
)

const PEDIDA = registro('Lab orders', ['Requested'])[0]!

/* Una fila pedida con su ⋮ escrito al lado, para el Do / Don't. */
const Ejemplo = ({ items }: { items: ItemMenu[] }) => (
  <div className="flex items-start gap-6 rounded-lg bg-surface p-4 text-[13px] shadow-inner-card">
    <Pill tone={PEDIDA.tono} size="sm">Requested</Pill>
    <Etiquetas items={items} />
  </div>
)

export const ActionMenus: Story = {
  name: 'Action menus',
  render: () => (
    <Guia
      titulo="Action menus"
      bajada="Qué acciones lleva el ⋮ en cada estado, para las 15 entidades de la guía de botoneras. Abrí el ⋮ de una fila para verlo tal cual; acá las acciones no cambian datos."
    >
      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Cuatro bloques, siempre en este orden.', <><b>Acceso</b> · <b>avanzar</b> · <b>cerrar</b> · <b>borrar</b>, cada uno tras una línea. Un bloque sin acciones no se dibuja. Lo arma <C>RowActionsItems</C>.</>],
          ['Edit o View, siempre primero y habilitado.', <><i>Edit</i> si el registro se puede modificar; si ya no, <i>View</i> en el mismo lugar. Nunca los dos juntos. Hoy <i>View</i> va en Prescription, Referral y Lab order, en todo estado posterior a Pending, y en un System role.</>],
          ['Rojo sólo para cerrar y para Delete.', <><i>Discard</i>, <i>Reject</i>, <i>No-show</i>, <i>Terminate</i>, <i>Expire</i> y <i>Cancel</i>, que va último. Lo que se puede revertir (<i>Suspend</i>, <i>Deactivate</i>, <i>Archive</i>) va en color normal.</>],
          ['Remove desvincula, Delete borra.', <><i>Remove</i> va en color normal; <i>Delete</i>, en rojo y al final.</>],
          ['Lo que no corresponde al estado no aparece.', 'En gris queda sólo lo que es válido en ese estado pero le falta una condición; el tooltip dice cuál.'],
          ['El nombre es la acción, sin "Mark as".', 'Un verbo si es un paso; el nombre del estado si es un resultado; con la entidad sólo cuando la lista mezcla más de una.'],
        ]} />
      </Seccion>

      <Grupo titulo="Registros clínicos" entidades={CLINICAS} />
      <Grupo titulo="Turnos y pacientes" entidades={TURNOS} />
      <Grupo titulo="Settings" entidades={SETTINGS} />

      <Seccion titulo="Cómo se nombran">
        <Tabla encabezado={['When', 'How', 'Examples']} minimo={620}>
          <tr><td className="font-semibold">Paso del proceso</td><td>Verbo en imperativo</td><td>Request, Start, Complete, Refer, Check in, Check out, Reject, Cancel, Activate, Suspend, Reactivate</td></tr>
          <tr><td className="font-semibold">Resultado sin verbo natural</td><td>Nombre del estado</td><td>Treated, Treated externally, Patient declined, Clinic declined, No treatment needed, No-show, Delivered, Delayed</td></tr>
          <tr><td className="font-semibold">Lista que mezcla entidades</td><td>Verbo y entidad</td><td>Edit appointment, Edit patient</td></tr>
        </Tabla>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'Un registro que ya no se modifica empieza con View.', ejemplo: <Ejemplo items={[it('View', Eye), it('Delivered', Eye), it('Reject', Ban), it('Cancel', Ban)]} /> }}
          no={{ texto: 'Ofrecer Edit cuando no se puede editar, repetir la entidad o decir "Mark as".', ejemplo: <Ejemplo items={[it('Edit lab order', Pencil), it('Mark as delivered', Eye), it('Cancel lab order', Ban)]} /> }}
        />
      </Seccion>
    </Guia>
  ),
}
