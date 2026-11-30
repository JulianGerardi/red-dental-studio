import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@/components/ui/button'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { ARANCELES } from '@/data/finanzas'
import { FinanzasProvider } from '@/data/finanzasStore'
import { ROLES_INICIALES } from '@/data/roles'
import { AssignmentsTab } from '@/components/finance/Assignments'
import { BillingHeader } from '@/components/finance/BillingHeader'
import { EncabezadoEditor, ItemLista, PanelLista, PieEditor } from './ListaEditor'
import { PermissionsPicker } from './PermissionsPicker'
import { RoleCard } from './RoleCard'

const meta = {
  title: 'Modules/Settings/List and editor',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-3130', 'CON-3131', 'CON-3411', 'CON-4065', 'CON-57', 'CON-1151', 'CON-1369', 'CON-497', 'CON-1108'],
      description: {
        component: [
          '**Lista y editor en una pantalla** (Consents, Fee schedules, Coverage tables): el panel de la izquierda (`PanelLista`, con buscador, Filter y pestañas), cada ítem (`ItemLista`: nombre, ⋮, estado y datos), el título del editor con el **nombre del ítem elegido** y su estado (`EncabezadoEditor`) y el pie fijo (`PieEditor`). El rastro y el H1 terminan en la sección; el panel **no lleva título propio** (repetiría el de la página, README *Regla corregida*, 2026-11-30): `titulo` queda como nombre accesible.',
          '',
          '**Billing** (`BillingHeader`): título, la acción de la sección y debajo *Fee schedules · Carriers · Coverage tables* con `TabLinks`. **Assignments** de un fee schedule: Locations, Insurance plans, Providers y Patients con *Remove*.',
          '',
          '**Roles:** cada rol en una card (`RoleCard`) con su estado, *System role*, permisos y Updated; la página del rol (`/settings/roles/:id`, también *New role* y *Duplicate*; el drawer de antes se borró) con los permisos por categoría (`PermissionsPicker`: plegable, "3/12" y *All permissions*). Un rol del sistema es sólo lectura (CON-4065).',
          '',
          '**Probalo:** en *Playground* buscá y elegí un ítem; en *Roles* tildá permisos.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const nada = () => {}

function Lista() {
  const [q, setQ] = useState('')
  const [elegido, setElegido] = useState(ARANCELES[0]!.id)
  const items = ARANCELES.filter((a) => a.nombre.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="grid max-w-[1000px] gap-4 md:grid-cols-[320px_1fr]">
      <PanelLista titulo="Fee schedules" q={q} onQ={setQ} placeholder="Search fee schedules" vacio={!items.length}>
        {items.map((a) => <ItemLista key={a.id} nombre={a.nombre} activo={a.estado === 'Active'} elegido={a.id === elegido} onElegir={() => setElegido(a.id)} onAlternar={nada} onBorrar={nada} />)}
      </PanelLista>
      <div className="flex flex-col gap-4 rounded-lg bg-surface p-5 shadow-panel">
        <EncabezadoEditor titulo={ARANCELES.find((a) => a.id === elegido)?.nombre ?? ''} activo />
        <p className="m-0 text-[13px] text-ink-muted">The editor of the chosen item.</p>
        <PieEditor onCancelar={nada} onGuardar={nada} />
      </div>
    </div>
  )
}

export const Playground: Story = { render: () => <Lista /> }

export const Parts: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Panel de la lista', 'Buscador sm, Filter y pestañas opcionales, la lista con scroll y el vacío. Sin título visible: titulo es el nombre accesible.', 'PanelLista'],
          ['Ítem', 'Nombre y ⋮ (Activate / Deactivate, Delete en rojo), estado y datos; elegido con TARJETA_SELECCIONADA.', 'ItemLista'],
          ['Título del editor', 'El nombre del ítem o New …, con su estado al lado.', 'EncabezadoEditor'],
          ['Pie del editor', 'Fijo abajo: Preview a la izquierda, Cancel y Save a la derecha.', 'PieEditor'],
          ['Billing', 'Título, acción y las tres secciones como TabLinks.', 'BillingHeader'],
          ['Roles', 'Card del rol y los permisos por categoría.', 'RoleCard · PermissionsPicker'],
        ]} />
      </Bloque>
      <Bloque titulo="Billing header"><BillingHeader accion={<Button size="md">New fee schedule</Button>} /></Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="Items">
        <div className="flex max-w-[320px] flex-col gap-2">
          <ConRotulo rotulo="Selected"><ItemLista nombre="UCR - Red" activo elegido onElegir={nada} estado={{ nombre: 'Default', tono: 'info' }} /></ConRotulo>
          <ConRotulo rotulo="Inactive"><ItemLista nombre="PPO Premium" activo={false} elegido={false} onElegir={nada} /></ConRotulo>
          <ConRotulo rotulo="Blocked (reason)"><ItemLista nombre="Standard" activo elegido={false} onElegir={nada} bloqueado="Assigned to 3 locations." /></ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Empty list"><div className="w-[320px]"><PanelLista titulo="Consents" q="zzz" onQ={nada} placeholder="Search templates" vacio>{null}</PanelLista></div></Bloque>
      <Bloque titulo="Editor footer">
        <Muestras>
          <ConRotulo rotulo="Save disabled (no changes)"><div className="w-[520px]"><PieEditor onCancelar={nada} onGuardar={nada} guardarDeshabilitado /></div></ConRotulo>
          <ConRotulo rotulo="Publish"><div className="w-[520px]"><PieEditor onCancelar={nada} onGuardar={nada} etiquetaGuardar="Publish" izquierda={<Button variant="secondary" size="lg">Preview</Button>} /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  render: () => (
    <SpecsMedidas piezas={[
      { nombre: 'PanelLista', selector: 'section', children: <PanelLista titulo="Fee schedules" q="" onQ={nada} placeholder="Search fee schedules" vacio={false}><ItemLista nombre="UCR - Red" activo elegido={false} onElegir={nada} /></PanelLista> },
      { nombre: 'ItemLista', selector: 'li', children: <ul className="m-0 list-none p-0"><ItemLista nombre="UCR - Red" activo elegido onElegir={nada} estado={{ nombre: 'Default', tono: 'info' }} /></ul> },
      { nombre: 'EncabezadoEditor', selector: 'h2', children: <EncabezadoEditor titulo="UCR - Red" activo /> },
    ]} />
  ),
}

export const Assignments: Story = { render: () => <FinanzasProvider><div className="max-w-[900px]"><AssignmentsTab arancel={ARANCELES[0]!} /></div></FinanzasProvider> }

function Permisos({ readOnly }: { readOnly?: boolean }) {
  const [v, setV] = useState<string[]>(ROLES_INICIALES[0]!.permisos.slice(0, 5))
  return <PermissionsPicker value={v} onChange={setV} readOnly={readOnly} />
}

export const Roles: Story = {
  render: () => {
    return (
      <Lienzo>
        <Bloque titulo="Role cards">
          <div className="grid max-w-[900px] gap-4 sm:grid-cols-2">
            {ROLES_INICIALES.slice(0, 2).map((r) => <RoleCard key={r.id} rol={r} to={`/settings/roles/${r.id}`} acciones={<DropdownMenuItem>Duplicate</DropdownMenuItem>} />)}
          </div>
        </Bloque>
        <Bloque titulo="Permissions"><div className="max-w-[640px]"><Permisos /></div></Bloque>
        <Bloque titulo="Permissions, system role (read only)"><div className="max-w-[640px]"><Permisos readOnly /></div></Bloque>
      </Lienzo>
    )
  },
}
