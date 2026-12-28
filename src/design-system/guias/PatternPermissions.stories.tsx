import type { ReactElement } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Ban, Download, Pencil, Plus, Send, Trash2, X } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { RowActionsItems, RowActionsMenu } from '@/components/ui/row-actions-menu'
import { Switch } from '@/components/ui/switch'
import { ConMotivo, Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Tabla } from '@/design-system/kit'
import { C, Guia, Reglas, Seccion, SiNo, Vivo } from './guia'

/* La regla está en design-reference/figma/README.md, "Regla: permisos". */
const meta = {
  title: 'Patterns/Permissions',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const SIN_REQUEST = 'You do not have permission to request this referral.'
const ITEMS_SIN_PERMISO = [
  { label: 'Edit', icon: Pencil },
  { label: 'Request', icon: Send, motivo: SIN_REQUEST },
  { label: 'Cancel', icon: X, motivo: 'You do not have permission to cancel this referral.' },
  { label: 'Delete', icon: Trash2, motivo: 'You do not have permission to delete this referral.' },
]

/* El tooltip abierto, para verlo sin pasar el mouse: las mismas piezas que ConMotivo. */
function Abierto({ motivo, children }: { motivo: string; children: ReactElement }) {
  return (
    <Tooltip open>
      <TooltipTrigger asChild><span className="inline-flex">{children}</span></TooltipTrigger>
      <TooltipContent side="top" className="max-w-[260px] leading-snug">{motivo}</TooltipContent>
    </Tooltip>
  )
}

const VARIANTES: [string, string, string, string][] = [
  ['A · ⋮ of a record', 'Lab order, Prescription, Referral in Clinical Mode', 'Cada acción se apaga con su motivo; Edit (o View, fuera de Pending) queda y abre la ficha de sólo lectura. Los permisos se piden al abrir el ⋮.', 'RowActionsMenu cargar · motivo del ítem'],
  ['B · Context rule', 'Appointment (Cancel con el turno empezado)', 'Permitida pero el estado no deja: la apaga el contexto, no el permiso.', 'motivoDe(a, contexto)'],
  ['C · Create from another screen', 'Add Procedure en los exámenes', 'El botón se apaga con el motivo; el resto de la pantalla sigue igual.', 'Button motivo'],
  ['D · New, Export, switches', 'New referral, Export CSV, Settings › Ledger', 'Apagado con el motivo. Un tipo del sistema también, con su propio texto.', 'Button motivo · Switch motivo'],
  ['E1 · Record without update', 'Ficha de Referral, Lab order, Prescription', 'Aviso arriba, campos de sólo lectura, Save apagado con el motivo y Back en vez de Cancel.', 'AvisosFicha sinPermiso · FormFooter saveMotivo'],
  ['E2 · Read-only screen', 'Settings › Account, Ledger sin lectura', 'Aviso arriba y la pantalla entera de sólo lectura.', 'Alert tone="warning" · fieldset disabled'],
]

const SEDES: [string, string, string][] = [
  ['Abril · Alaska Medical · Northgate Clinic', 'Administrator', 'Todo.'],
  ['Bayside Dental', 'Dentist', 'Account, Export CSV y los catálogos del Ledger (ajustes y métodos de pago).'],
  ['Riverside Care', 'Hygienist', 'Lo de Bayside, más crear y cambiar Lab orders, Prescriptions y Referrals, Add Procedure y el Ledger del paciente (postear y ver).'],
]

export const Permissions: Story = {
  name: 'Permissions',
  render: () => (
    <Guia
      titulo="Permissions"
      bajada="Cómo se ve lo que el usuario no puede hacer (CON-4218, CON-4131). Lo que no se permite no se esconde: se apaga y dice por qué en un tooltip. Si es una pantalla o una ficha entera, un aviso arriba."
    >
      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Sin dato, se permite.', <>El backend manda <C>canX</C> por acción. Si no viene, la acción queda prendida; con <C>value: false</C> se apaga con su <C>message</C>.</>],
          ['Apagada, nunca escondida.', <>El botón, el ítem del ⋮ o el switch quedan en su lugar, en gris, y el tooltip dice el motivo: <C>motivo</C> en <C>Button</C>, <C>Switch</C> e ítems del ⋮. Nada de envolver a mano con Tooltip + span.</>],
          ['El motivo es la frase del backend.', 'You do not have permission to request this referral. Si no trae mensaje: You do not have permission to perform this action.'],
          ['Ficha o pantalla sin permiso → aviso arriba.', <><C>Alert tone=&quot;warning&quot;</C> con lo que falta (Update permission denied, Access denied, Read-only access) y los campos de sólo lectura. Save apagado con el motivo y Back en vez de Cancel.</>],
          ['Mientras carga, nada de avisos.', <>Los permisos llegan con la Location: hasta entonces las acciones dicen <i>Loading permissions...</i> y el aviso no aparece. Si fallan, se apaga todo (<i>Unable to verify permissions</i>).</>],
          ['El ⋮ pide los permisos al abrirse.', 'Spinner en el ⋮ y el menú se abre solo cuando llegan. Si fallan, toast de error y se reintenta al volver a tocarlo. Cambiar de Location los vuelve a pedir.'],
          ['El contexto también apaga.', 'Una acción permitida que el estado no deja (Cancel con el turno empezado, un tipo del sistema) usa la misma pieza con su propio motivo.'],
        ]} />
      </Seccion>

      <Seccion titulo="Las seis variantes de la guía">
        <Tabla encabezado={['Variant', 'Where', 'How it looks', 'Piece']} minimo={860}>
          {VARIANTES.map(([v, donde, como, pieza]) => (
            <tr key={v}>
              <td className="font-semibold whitespace-nowrap">{v}</td>
              <td>{donde}</td>
              <td className="text-ink-medium">{como}</td>
              <td className="font-mono text-[12px]">{pieza}</td>
            </tr>
          ))}
        </Tabla>
      </Seccion>

      <Seccion titulo="Ejemplos vivos">
        <p className="m-0 mb-3 text-[13px] text-ink-muted">Pasá el mouse (o Tab) por lo que está apagado para ver el motivo. El ⋮ de la derecha pide los permisos al abrirse.</p>
        <Vivo className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <Button motivo="You don't have permission to create referrals."><Plus /> New referral</Button>
            <Button variant="secondary" motivo="You don't have permission to export billing."><Download /> Export CSV</Button>
            <Button variant="secondary" size="md" motivo="You don't have permission to create patient procedures."><Plus /> Add Procedure</Button>
            <label className="flex items-center gap-2 text-[13px] text-ink">Courtesy Discount <Switch defaultChecked motivo="You do not have permission to update adjustment types." aria-label="Enable Courtesy Discount" /></label>
            <label className="flex items-center gap-2 text-[13px] text-ink">Insurance Write-off <Switch defaultChecked motivo="System adjustment types cannot be deactivated." aria-label="Enable Insurance Write-off" /></label>
            <RowActionsMenu label="Referral to Dr. Priya Shah" cargar={() => new Promise((r) => setTimeout(r, 1200))}>
              <RowActionsItems items={ITEMS_SIN_PERMISO} />
            </RowActionsMenu>
          </div>
          <Alert tone="warning" title="Update permission denied">You do not have permission to update this referral.</Alert>
          <Alert tone="warning" title="Read-only access">You do not have permission to update account settings.</Alert>
          <Alert tone="warning" title="Read permission denied">You do not have permission to view ledger transactions at this location.</Alert>
          <div className="flex justify-end gap-2">
            <Button variant="secondary">Back</Button>
            <ConMotivo motivo="You do not have permission to update this referral." side="top"><Button disabled>Save</Button></ConMotivo>
          </div>
        </Vivo>
      </Seccion>

      <Seccion titulo="Cómo probarlo en la app">
        <p className="m-0 mb-3 text-[13px] leading-relaxed text-ink-muted">
          En el mock, los permisos dependen de la Location elegida arriba a la derecha (como <C>currentUser.permissions(locationId)</C>). Recargar vuelve a Abril.
        </p>
        <Tabla encabezado={['Location', 'Role', 'Without permission']} minimo={620}>
          {SEDES.map(([sede, rol, falta]) => (
            <tr key={sede}><td className="font-semibold">{sede}</td><td>{rol}</td><td className="text-ink-medium">{falta}</td></tr>
          ))}
        </Tabla>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{
            texto: 'La acción queda en su lugar, apagada, y el tooltip dice por qué.',
            ejemplo: <div className="pt-14"><Abierto motivo={SIN_REQUEST}><Button disabled><Send /> Request</Button></Abierto></div>,
          }}
          no={{
            texto: 'Esconderla (el usuario no sabe que existe) o apagarla sin decir por qué.',
            ejemplo: <div className="flex gap-2"><Button variant="secondary">Edit</Button><Button disabled><Ban /> Request</Button></div>,
          }}
        />
        <SiNo
          si={{ texto: 'Una ficha sin permiso avisa arriba y sólo deja volver.', ejemplo: <Alert tone="warning" title="Update permission denied" className="w-full">You do not have permission to update this referral.</Alert> }}
          no={{ texto: 'Dejar editar y fallar al guardar, o un toast de error que se va.', ejemplo: <div className="flex items-center gap-2 rounded-lg bg-surface px-4 py-3 text-[13px] text-ink shadow-floating"><X className="size-4 text-dash-bad-fg" /> Something went wrong</div> }}
        />
      </Seccion>
    </Guia>
  ),
}
