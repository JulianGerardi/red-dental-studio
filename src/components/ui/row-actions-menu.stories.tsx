import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Ban, CalendarClock, Check, CircleX, Eye, FileText, GitCompareArrows, PackageCheck, Power, Clock, Pencil, Play, Send, Trash2, UserPen, X, Unlink, CircleCheck, UserX, LogIn } from 'lucide-react'
import { pulsar } from '@/design-system/play'
import { RowActionsEmpty, RowActionsGroup, RowActionsItems, RowActionsMenu, ItemBloqueado, bloqueDe, esRoja, type ItemMenu } from './row-actions-menu'
import { DropdownMenuSeparator } from './dropdown-menu'
import { Bloque, Forzar, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01): botoneras por entidad y estado, README "botoneras". */
type Entidad = 'Referral (no permission)' | 'Appointment (Booked)' | 'Appointment (On hold)' | 'Procedure (Planned)' | 'Finding' | 'Employee' | 'Lab order (Pending)' | 'Lab order (Requested)' | 'Fee schedule' | 'Nothing to do'

const ENTIDADES: Record<Entidad, ItemMenu[]> = {
  'Referral (no permission)': [
    { label: 'Edit', icon: Pencil }, { label: 'Request', icon: Send, motivo: 'You do not have permission to request this referral.' },
    { label: 'Cancel', icon: X, motivo: 'You do not have permission to cancel this referral.' },
    { label: 'Delete', icon: Trash2, motivo: 'You do not have permission to delete this referral.' },
  ],
  'Appointment (Booked)': [
    { label: 'Edit appointment', icon: Pencil }, { label: 'Edit patient', icon: UserPen }, { label: 'Check in', icon: LogIn },
    { label: 'No-show', icon: UserX, motivo: 'Available from the appointment time (10:30 AM).' }, { label: 'Cancel', icon: X },
  ],
  'Appointment (On hold)': [
    { label: 'Edit appointment', icon: Pencil }, { label: 'Edit patient', icon: UserPen }, { label: 'Check out', icon: CircleCheck, motivo: 'Check out is not available while the encounter is on hold.' },
  ],
  'Procedure (Planned)': [
    { label: 'Edit', icon: Pencil }, { label: 'Complete', icon: Check }, { label: 'Refer', icon: Send }, { label: 'Discard', icon: CircleX },
    { label: 'Remove from visit', icon: Unlink }, { label: 'Remove from case', icon: Unlink }, { label: 'Delete', icon: Trash2 },
  ],
  Finding: [
    { label: 'Edit', icon: Pencil }, { label: 'Monitor', icon: CalendarClock }, { label: 'Refer', icon: Play },
    { label: 'Treated', icon: Check, motivo: 'Link a Completed procedure first.' }, { label: 'Treated externally', icon: Check },
    { label: 'No treatment needed', icon: Check }, { label: 'Patient declined', icon: Ban }, { label: 'Discard', icon: CircleX }, { label: 'Delete', icon: Trash2 },
  ],
  Employee: [
    { label: 'Edit', icon: Pencil }, { label: 'Disable clinical practitioner', icon: UserX }, { label: 'Suspend', icon: Ban },
    { label: 'Terminate', icon: X }, { label: 'Delete', icon: Trash2 },
  ],
  'Lab order (Pending)': [
    { label: 'Edit', icon: Pencil }, { label: 'Request', icon: Send }, { label: 'Cancel', icon: Ban }, { label: 'Delete', icon: Trash2 },
  ],
  'Lab order (Requested)': [
    { label: 'View', icon: Eye }, { label: 'View PDF', icon: FileText }, { label: 'Delivered', icon: PackageCheck }, { label: 'Delayed', icon: Clock },
    { label: 'Reject', icon: CircleX }, { label: 'Cancel', icon: Ban },
  ],
  'Fee schedule': [
    { label: 'Edit', icon: Pencil }, { label: 'Compare fees', icon: GitCompareArrows }, { label: 'Deactivate', icon: Power }, { label: 'Archive', icon: Archive },
  ],
  'Nothing to do': [],
}

type Args = { entity: Entidad; label: string; open: boolean }

const meta = {
  title: 'Components/Actions/RowActionsMenu',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-4177', 'CON-1670'],
      decisionsFrom: 'components/ui/row-actions-menu.tsx',
      description: {
        component: [
          'El **⋮ de acciones** de toda la app (`@/components/ui/row-actions-menu`): mismo botón, título *Actions*, ítems de 13 px con ícono gris de 16 px y ancho mínimo de 200 px. Ningún menú arma su ⋮ con `DropdownMenu` + `MoreVertical` a mano.',
          '',
          '- **Botoneras por entidad y estado** (README, 2026-12-01): `RowActionsItems` ordena las acciones en cuatro bloques, cada uno tras una línea: **acceso** (*Edit* o *View*, siempre primero) · **avanzar** (los pasos del flujo; en Condition, los resultados en un bloque aparte) · **cerrar** (rojo, *Cancel* último) · **borrar** (*Remove* normal, *Delete* rojo y último). Un bloque sin acciones no se dibuja. Todas las entidades, estado por estado, en *Patterns / Action menus*.',
          '- **Edit o View** (README, 2026-12-26): *Edit* (lápiz) si el registro se puede modificar; si ya no, *View* (ojo) en el mismo lugar y siempre habilitado. Nunca los dos juntos. *View* abre la misma ficha en sólo lectura, sin *Save*. Hoy: Lab order, Prescription y Referral fuera de *Pending*.',
          '- **Gris con tooltip** (`motivo`) sólo cuando la acción corresponde al estado pero falta una condición o el permiso; el tooltip dice cuál. Sin permiso, *Edit* queda: abre la ficha de sólo lectura (Patterns / Permissions, CON-4218, CON-4131).',
          '- **Permisos al abrir** (`cargar`): el ⋮ muestra un spinner mientras llegan y el menú se abre solo; si fallan, toast de error y se reintenta al volver a tocarlo.',
          '- **Sin acciones:** *No actions available*, en vez de un menú vacío.',
          '- **Textos con sólo la acción** (*Edit*, *Cancel*, *Delete*): la fila ya dice sobre qué se actúa. Sin "Mark as".',
          '',
          '**Probalo:** en *Playground* elegí la entidad desde *Controls* y mirá cómo quedan los bloques, el rojo y el ítem gris.',
        ].join('\n'),
      },
    },
  },
  args: { entity: 'Appointment (Booked)', label: 'Sarah Stone', open: true },
  argTypes: {
    entity: { control: 'select', options: Object.keys(ENTIDADES), description: 'Las acciones que da la app para esa entidad y estado.' },
    label: { control: 'text', description: 'Nombre de la fila: lo lee el lector de pantalla ("Actions for …").' },
    open: { control: 'boolean', description: 'Deja el menú abierto para verlo.', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

const Menu = ({ entidad, abierto = true, label = 'Sarah Stone' }: { entidad: Entidad; abierto?: boolean; label?: string }) => (
  <RowActionsMenu label={label} abierto={abierto}><RowActionsItems items={ENTIDADES[entidad]} /></RowActionsMenu>
)
/* El menú abierto ocupa lugar debajo del ⋮: la caja le deja el alto. */
const Espacio = ({ alto = 300, children }: { alto?: number; children: React.ReactNode }) => (
  <div className="flex justify-end pr-2" style={{ height: alto }}>{children}</div>
)

export const Playground: Story = {
  render: (a) => <Espacio alto={340}><Menu key={a.entity + a.open} entidad={a.entity} abierto={a.open} label={a.label} /></Espacio>,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque nota="Un turno reservado del Dashboard: acceso, avanzar y cerrar; No-show gris hasta la hora del turno.">
        <Espacio alto={260}><Menu entidad="Appointment (Booked)" /></Espacio>
      </Bloque>
      <TablaPartes partes={[
        ['Trigger', 'El ⋮ de 28 px, sin caja; abierto queda con fondo gris para saber de qué fila es el menú.', 'DropdownMenuTrigger · ICONO_SUELTO'],
        ['Title', '"Actions", 12 Semibold. Con más de una entidad, cada grupo lleva su subtítulo.', 'DropdownMenuLabel · RowActionsGroup'],
        ['Block', 'Acceso, avanzar, cerrar y borrar, cada uno tras una línea. Los arma bloqueDe() por la etiqueta.', 'RowActionsItems · porGrupo'],
        ['Item', 'Ícono gris de 16 px y texto de 13 px. Hover gris azulado.', 'DropdownMenuItem'],
        ['Red item', 'Cerrar (Cancel, Discard, Terminate…) y Delete. Hover rosado.', 'variant="destructive" · esRoja'],
        ['Blocked item', 'Válida en el estado pero le falta algo: gris y el tooltip dice qué.', 'ItemBloqueado · motivo'],
        ['Empty', 'Sin acciones en ese estado: "No actions available" en cursiva.', 'RowActionsEmpty'],
        ['Loading permissions', 'Spinner en el ⋮ mientras llegan los permisos de la fila (aria-busy); después se abre solo.', 'cargar · DataTable rowActionsLoad'],
      ]} />
    </Lienzo>
  ),
}

const FILAS_BLOQUES: [string, string][] = [
  ['Edit', 'Acceso'], ['View', 'Acceso'], ['View PDF', 'Acceso'], ['Duplicate', 'Acceso'], ['Start', 'Avanzar'], ['Check in', 'Avanzar'], ['Archive', 'Avanzar'],
  ['Treated', 'Resultado (Condition)'], ['Discard', 'Cerrar'], ['No-show', 'Cerrar'], ['Cancel', 'Cerrar'],
  ['Remove from case', 'Borrar'], ['Delete', 'Borrar'],
]
const NOMBRE_BLOQUE = ['Acceso', 'Avanzar', 'Resultado (Condition)', 'Cerrar', 'Borrar']

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Closed" nota="El ⋮ en reposo, al final de la fila." ancho={120}>
          <Menu entidad="Employee" abierto={false} />
        </Muestra>
        <Muestra titulo="Hover on the trigger" nota="Fondo gris, como todo ícono suelto." ancho={120}>
          <Forzar selector="button" estado="hover"><Menu entidad="Employee" abierto={false} /></Forzar>
        </Muestra>
        <Muestra titulo="Focus (keyboard)" nota="Anillo dash-blue de 2 px." ancho={120}>
          <Forzar selector="button" estado="focus-visible"><Menu entidad="Employee" abierto={false} /></Forzar>
        </Muestra>
      </div>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Open · four blocks" nota="Procedure en Planned: Remove desvincula (normal), Delete rojo y último." ancho={260}>
          <Espacio alto={280}><Menu entidad="Procedure (Planned)" /></Espacio>
        </Muestra>
        <Muestra titulo="Blocked item (disabled)" nota="Treated sin procedimiento Completed: gris; el tooltip dice qué falta." ancho={260}>
          <Espacio alto={340}><Menu entidad="Finding" /></Espacio>
        </Muestra>
        <Muestra titulo="Without permission" nota="Referral en Riverside Care: Edit queda; el resto, gris con el motivo del backend." ancho={260}>
          <Espacio alto={240}><Menu entidad="Referral (no permission)" /></Espacio>
        </Muestra>
        <Muestra titulo="Empty" nota="Ninguna acción en ese estado." ancho={260}>
          <Espacio alto={120}><Menu entidad="Nothing to do" /></Espacio>
        </Muestra>
        <Muestra titulo="Groups" nota="Caso y tratamiento en un mismo ⋮: subtítulo por grupo, sólo si los dos tienen acciones." ancho={260}>
          <Espacio alto={260}>
            <RowActionsMenu label="Case 1" abierto>
              <RowActionsGroup>Case</RowActionsGroup>
              <RowActionsItems items={[{ label: 'Edit', icon: Pencil }, { label: 'Present', icon: Play }]} />
              <DropdownMenuSeparator />
              <RowActionsGroup>Treatment</RowActionsGroup>
              <RowActionsItems items={[{ label: 'Delete', icon: Trash2 }]} />
            </RowActionsMenu>
          </Espacio>
        </Muestra>
      </div>
      <Bloque titulo="Edit or View" nota="Si el registro se puede modificar, Edit; si ya no, View en el mismo lugar. Nunca los dos juntos.">
        <div className="flex flex-wrap items-start gap-8">
          <Muestra titulo="Editable record" nota="Lab order en Pending: Edit primero, con el lápiz." ancho={260}>
            <Espacio alto={240}><Menu entidad="Lab order (Pending)" /></Espacio>
          </Muestra>
          <Muestra titulo="Read-only record" nota="Lab order en Requested: View ocupa el lugar de Edit, con el ojo; View PDF, segundo." ancho={260}>
            <Espacio alto={300}><Menu entidad="Lab order (Requested)" /></Espacio>
          </Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Blocks by label" nota="bloqueDe() decide el bloque por la etiqueta y esRoja() el rojo. Leído del código: si cambia la regla, cambia esta tabla.">
        <Tabla encabezado={['Label', 'Expected', 'Block', 'Red']} minimo={480}>
          {FILAS_BLOQUES.map(([l, esperado]) => (
            <tr key={l}>
              <td className="font-semibold">{l}</td>
              <td>{esperado}</td>
              <td>{NOMBRE_BLOQUE[bloqueDe(l)]}</td>
              <td>{esRoja(l) ? 'Yes' : '—'}</td>
            </tr>
          ))}
        </Tabla>
      </Bloque>
      <Bloque titulo="Pieces alone">
        <div className="flex flex-wrap gap-8">
          <Muestra titulo="ItemBloqueado" ancho={220}>
            <Espacio alto={90}><RowActionsMenu label="Pieza" abierto><ItemBloqueado label="No-show" icon={UserX} motivo="Available from the appointment time." /></RowActionsMenu></Espacio>
          </Muestra>
          <Muestra titulo="RowActionsEmpty" ancho={220}>
            <Espacio alto={90}><RowActionsMenu label="Pieza vacía" abierto><RowActionsEmpty>No actions available</RowActionsEmpty></RowActionsMenu></Espacio>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
  ),
}

/* Loading: el ⋮ pide los permisos al abrirse; acá no llegan nunca, para ver el spinner. */
export const LoadingPermissions: Story = {
  name: 'Loading permissions',
  parameters: sinControles,
  render: () => (
    <Espacio alto={80}>
      <RowActionsMenu label="Referral to Dr. Priya Shah" cargar={() => new Promise(() => {})}>
        <RowActionsItems items={ENTIDADES['Referral (no permission)']} />
      </RowActionsMenu>
    </Espacio>
  ),
  play: pulsar(/^Actions for Referral/),
}

/* Un ⋮ cerrado y uno abierto para medir el botón y el panel. */
const trigger = <Menu entidad="Employee" abierto={false} />

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas
        nota="Medidas del ⋮ dibujado. El panel (portal) mide min. 200 px y max. 280 px; ítems de 13 px con ícono de 16 px y gap de 8."
        piezas={[{ nombre: 'Trigger', selector: 'button', children: trigger }]}
      />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Trigger open</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Item icon</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Item hover</td><td><Token nombre="accent" /></td></tr>
            <tr><td className="font-semibold">Red item hover</td><td><Token nombre="dash-bad-bg" /></td></tr>
            <tr><td className="font-semibold">Blocked item</td><td><Token nombre="ink-faint" /></td></tr>
            <tr><td className="font-semibold">Tooltip</td><td><Token nombre="tooltip" /></td></tr>
          </Tabla>
        </Bloque>
        <Bloque titulo="Shared rules">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
            <li>Ningún menú pone separadores ni <code>variant="destructive"</code> a mano: todo pasa por <code>RowActionsItems</code>.</li>
            <li>En reposo los ítems no tienen fondo; rojo sólo en cerrar y Delete.</li>
            <li>El ⋮ va en la última columna de la fila (en tablet, fijo a la derecha cuando la tabla no entra).</li>
          </ul>
        </Bloque>
      </Lienzo>
    </>
  ),
}
