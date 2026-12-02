import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@/components/ui/button'
import { DataTable, PersonCell, type DataTableColumn } from '@/components/ui/data-table'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Pill } from '@/components/ui/pill'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import { C, Guia, Reglas, Seccion, SiNo, Vivo } from './guia'

const meta = {
  title: 'Patterns/Tables',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type Fila = { id: string; nombre: string; iniciales: string; nacimiento: string; estado: 'Active' | 'Inactive'; balance: number }
const FILAS: Fila[] = [
  { id: '1', nombre: 'Sarah Stone', iniciales: 'SS', nacimiento: '03/14/1988', estado: 'Active', balance: 120 },
  { id: '2', nombre: 'John Smith', iniciales: 'JS', nacimiento: '11/02/1975', estado: 'Active', balance: 0 },
  { id: '3', nombre: 'Mara Otero', iniciales: 'MO', nacimiento: '07/21/1992', estado: 'Inactive', balance: 45.5 },
]
const COLUMNAS: DataTableColumn<Fila>[] = [
  { key: 'nombre', header: 'Name', locked: true, cell: (f) => <PersonCell name={f.nombre} initials={f.iniciales} /> },
  { key: 'nacimiento', header: 'Date of birth', width: 140, cell: (f) => f.nacimiento },
  { key: 'estado', header: 'Status', width: 120, cell: (f) => <Pill tone={f.estado === 'Active' ? 'success' : 'neutral'}>{f.estado}</Pill> },
  { key: 'balance', header: 'Balance', width: 120, align: 'right', cell: (f) => <span className="tabular-nums">${f.balance.toFixed(2)}</span> },
]

export const Tables: Story = {
  render: () => (
    <Guia
      titulo="Tables"
      bajada="Toda lista con columnas es un DataTable: la misma barra, el mismo encabezado, las mismas filas y el mismo pie en Patients, Ledger, Billing, Settings y Clinical Mode. La tabla chica dentro de una card usa TABLA_MINI."
    >
      <Seccion titulo="La tabla estándar">
        <Vivo>
          <DataTable
            columns={COLUMNAS}
            rows={FILAS}
            rowKey={(f) => f.id}
            rowLabel={(f) => f.nombre}
            search={{ placeholder: 'Search patients by name', match: (f, q) => f.nombre.toLowerCase().includes(q.toLowerCase()) }}
            actions={<Button size="md">New patient</Button>}
            rowActions={(f) => <RowActionsMenu label={`Options for ${f.nombre}`}><DropdownMenuItem>Edit</DropdownMenuItem></RowActionsMenu>}
          />
        </Vivo>
      </Seccion>

      <Seccion titulo="Reglas">
        <Reglas items={[
          ['La columna que identifica la fila se llama Name.', 'Y es un link a la ficha cuando hay una (TABLA_LINK). Avatar sólo en Patients y Employees.'],
          ['Texto a la izquierda, importes a la derecha.', 'Fechas, códigos, pills y switches a la izquierda; importes, balances y cantidades a la derecha, con el encabezado igual que su contenido.'],
          ['Pill md en las celdas.', <>En una tabla la pill mide 25 px (md); en cards, listas y drawers, 21 (sm). La auditoría pasó a md las de Ledger, Billing, Problem list y el historial de Account.</>],
          ['⋮ sólo como última columna.', 'Las acciones de una fila van en RowActionsMenu, sin clic en la fila cuando la ficha se abre desde el menú.'],
          ['Pie único.', <>&quot;Showing 1 to 10 of 339 results&quot;, Rows per page (10 / 25 / 50) y el paginador sólo con más de una página (<C>PieTabla</C>). Toda tabla arranca en 10 filas.</>],
          ['Fechas MM/DD/YYYY.', 'Created date en las tablas clínicas, Trans. date en Ledger y Billing.'],
          ['El Filter, a la izquierda con el buscador.', <>Pegado al buscador o, sin buscador, abriendo la barra (<C>toolbarStart</C>, <C>align="start"</C>); con fecha (<C>ui/date-nav</C>), primero el Filter. La acción principal y Columns, en la otra punta (#306). En barras con <C>SettingsSearch</C>: campo, Search y Filter.</>],
          ['En tablet, lo secundario se oculta.', <>Debajo de 1024 px las columnas con <C>hideOnTablet</C> arrancan ocultas (Columns las vuelve a mostrar) y, si la tabla no entra, el ⋮ queda fijo a la derecha (#305).</>],
          ['Sin reflow a cards en el celular.', 'Las tablas scrollean de costado con su ancho mínimo y el ⋮ queda fijo a la derecha. La lista de una fila por ítem de #307 se volvió atrás (#311).'],
          ['El switch, en su columna al final.', <>Antes del ⋮ y sin <em>Yes / No</em>, con <C>aria-label</C>. Excepciones: Working hours y Predeterminations (#310).</>],
        ]} />
      </Seccion>

      <Seccion titulo="En el celular">
        <Vivo>
          <div className="w-[340px] max-w-full">
            <DataTable
              columns={COLUMNAS}
              rows={FILAS}
              rowKey={(f) => f.id}
              rowLabel={(f) => f.nombre}
              rowActions={(f) => <RowActionsMenu label={`Options for ${f.nombre}`}><DropdownMenuItem>Edit</DropdownMenuItem></RowActionsMenu>}
            />
          </div>
        </Vivo>
        <p className="mt-3 max-w-[72ch] text-[13px] leading-relaxed text-ink-muted">A 340 px la tabla no entra: se desliza de costado y el ⋮ queda fijo, separado por una línea. Igual en Patients, Team y el resto de las tablas estándar (#311).</p>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'Buscar y filtrar juntos, a la izquierda; la acción en la otra punta.', ejemplo: <div className="flex w-[340px] items-center gap-2"><span className="flex h-8 flex-1 items-center rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs">Search patients</span><Button size="md" variant="secondary">Filter</Button><span className="flex-1" /><Button size="md">New</Button></div> }}
          no={{ texto: 'El Filter lejos del buscador, junto a la acción.', ejemplo: <div className="flex w-[340px] items-center gap-2"><span className="flex h-8 flex-1 items-center rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs">Search patients</span><span className="flex-1" /><Button size="md" variant="secondary">Filter</Button><Button size="md">New</Button></div> }}
        />
        <div className="mt-4" />
        <SiNo
          si={{ texto: 'En el celular, la misma tabla: scroll de costado y el ⋮ fijo.', ejemplo: <div className="flex w-[220px] overflow-hidden rounded-md border border-line-row text-[12px]"><div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap">{[['Name', 'Date of birth', 'Status'], ['Sarah Stone', '03/14/1988', 'Active'], ['John Smith', '11/02/1975', 'Active']].map((f, i) => <div key={f[0]} className={i ? 'grid grid-cols-[84px_78px_60px] px-2 py-1.5' : 'grid grid-cols-[84px_78px_60px] border-b border-line-row bg-surface-alt px-2 py-1.5 text-ink-muted'}>{f.map((c) => <span key={c}>{c}</span>)}</div>)}</div><div className="flex w-8 shrink-0 flex-col items-center border-l border-line-row"><span className="w-full border-b border-line-row bg-surface-alt py-1.5">&nbsp;</span><span className="py-1.5">⋮</span><span className="py-1.5">⋮</span></div></div> }}
          no={{ texto: 'Cada fila como un ítem de lista con rótulos (#307, vuelto atrás en #311).', ejemplo: <div className="flex w-[200px] flex-col gap-2 text-[12px]"><div className="rounded-md border border-line-row p-2"><b>Sarah Stone</b><br /><span className="text-ink-muted">Date of birth</span> 03/14/1988</div><div className="rounded-md border border-line-row p-2"><b>John Smith</b><br /><span className="text-ink-muted">Date of birth</span> 11/02/1975</div></div> }}
        />
        <div className="mt-4" />
        <SiNo
          si={{ texto: 'El importe alineado a la derecha, con cifras del mismo ancho.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-right text-[13px] tabular-nums"><span>$1,270.00</span><span>$45.50</span><span>$0.00</span></div> }}
          no={{ texto: 'Importes a la izquierda: no se pueden comparar.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-[13px]"><span>$1,270.00</span><span>$45.50</span><span>$0.00</span></div> }}
        />
      </Seccion>
    </Guia>
  ),
}
