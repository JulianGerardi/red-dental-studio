import type { Meta, StoryObj } from '@storybook/react-vite'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Pill } from '@/components/ui/pill'
import { Tabs } from '@/components/ui/tabs'
import { TextField } from '@/components/patients/form'
import { TABLA_ENCABEZADO, TABLA_MINI_ENCABEZADO, TABLA_MINI_FILA, TARJETA_INTERNA, TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { C, Guia, Reglas, Seccion, SiNo, Valores, Vivo } from './guia'

const meta = {
  title: 'Foundations/Spacing and sizing',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const ALTO = ({ px }: { px: number }) => <span className="inline-flex items-center gap-2 text-[12px] text-ink-muted tabular-nums"><span className="w-3 rounded-sm bg-dash-blue/30" style={{ height: px }} />{px}px</span>

export const SpacingAndSizing: Story = {
  name: 'Spacing and sizing',
  render: () => (
    <Guia
      titulo="Spacing and sizing"
      bajada="Tres alturas de control para toda la app (28, 32 y 36 px), el nivel donde va cada una y los espacios de página, card y tabla. Lo que no está acá se resuelve con estas medidas, no con una nueva."
    >
      <Seccion titulo="Alturas de control" nota="Button, FilterMenu, SearchInput, SearchButton y Tabs comparten los mismos tres nombres. Los campos de un formulario miden 36.">
        <Valores filas={[
          ['sm · h-7', <div className="flex items-center gap-3"><ALTO px={28} /><Button size="sm" variant="secondary">Filter</Button></div>, 'Dentro de una card o un panel: buscadores de Today appointments, filtros del Dashboard, acciones de una fila.'],
          ['md · h-8', <div className="flex items-center gap-3"><ALTO px={32} /><Button size="md">New patient</Button></div>, 'Nivel de página: la acción al lado del título, la barra de arriba de una tabla, las pestañas de pantalla.'],
          ['lg · h-9', <div className="flex items-center gap-3"><ALTO px={36} /><Button size="lg">Save changes</Button></div>, 'Dentro de un formulario o un drawer, a la altura de los campos: Save, Cancel, Add range.'],
          ['Field · h-9', <div className="w-[220px]"><TextField label="First name" hideLabel placeholder="John" /></div>, 'Todo campo de formulario (texto, select, fecha, búsqueda de persona).'],
        ]} />
      </Seccion>

      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Nivel de página = md; dentro de una card = sm; en un formulario = lg.', 'Así los botones de una misma fila miden igual y el título de la pantalla (PageTitle, min-h-8) cae a la altura de su acción.'],
          ['Nada de alturas sueltas (h-10, py-2 en un botón).', <>La auditoría del 2026-11-28 llevó a 36 el campo y el botón de URL de radiografías, el Load more de New procedure y la fila de Clinical Mode del menú del paciente, que medían 40.</>],
          ['Área de toque de 36 en pantallas táctiles.', <>Los íconos sueltos crecen con <C>AREA_TOQUE</C> (un <C>::after</C>), sin mover el layout.</>],
          ['Campos de a dos, del mismo ancho.', 'En drawers y en pantallas: nunca tres por fila ni uno solo a todo el ancho (salvo los buscadores de persona, que muestran resultados).'],
        ]} />
      </Seccion>

      <Seccion titulo="Página y cards" nota="El contenido arranca a 24 px del borde (16 en celular) y llega hasta 1400 px de ancho (1800 en pantallas grandes).">
        <Valores filas={[
          ['CONTENEDOR_PAGINA', <span className="text-[12px] text-ink-muted">px-4 py-6 · sm:px-6 · max-w-[1400px]</span>, 'Toda pantalla dentro de AppShell.'],
          ['TARJETA_PANEL', <div className={cn(TARJETA_PANEL, 'px-4 py-3 text-[13px]')}>Panel · p-4</div>, 'La card sobre el fondo gris: sombra, sin borde. Padding 16, gap 12 entre bloques.'],
          ['TARJETA_INTERNA', <div className={cn(TARJETA_INTERNA, 'px-3 py-2 text-[13px]')}>Inner card · p-3</div>, 'La card dentro de otra: filo de 0,5 px con sombra inset. Padding 12.'],
        ]} />
      </Seccion>

      <Seccion titulo="Tablas" nota="Dos densidades, nada en el medio.">
        <Vivo className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-lg border border-line-row bg-surface">
            <div className={cn('flex h-11 gap-3', TABLA_ENCABEZADO)}><span className="w-40">Name</span><span>Status</span></div>
            <div className="flex min-h-14 items-center gap-3 border-t border-line-row px-4 text-[13px] text-ink-soft"><span className="w-40">Sarah Stone</span><Pill tone="success">Active</Pill></div>
          </div>
          <div className="w-[360px] overflow-hidden rounded-lg border border-line-row bg-surface">
            <div className={TABLA_MINI_ENCABEZADO}><span className="w-[52px]">Code</span><span>Procedure</span></div>
            <div className={TABLA_MINI_FILA}><span className="w-[52px] font-medium text-dash-blue">D0120</span><span>Periodic oral evaluation</span></div>
          </div>
        </Vivo>
        <div className="mt-4">
          <Valores filas={[
            ['DataTable', <span className="text-[12px] text-ink-muted">header 44 · fila 56 (compact 44) · px-4</span>, 'Toda tabla de pantalla: Patients, Ledger, Billing, Settings, Problem list, Lab order.'],
            ['TABLA_MINI_*', <span className="text-[12px] text-ink-muted">header 36 · fila 36 · px-3 · 12px</span>, 'La tabla chica adentro de una card, popover o drawer: Code / Procedure, Apply credit, el resumen del diente. Nueva en la auditoría del 2026-11-28 (antes 28, 32 y 36).'],
          ]} />
        </div>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'La barra de una tabla en md, con el buscador y el botón a la misma altura.', ejemplo: <div className="flex items-center gap-2"><span className="flex h-8 w-44 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search</span><Button size="md">New patient</Button></div> }}
          no={{ texto: 'Mezclar alturas en una misma fila.', ejemplo: <div className="flex items-center gap-2"><span className="flex h-10 w-44 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search</span><Button size="sm">New patient</Button></div> }}
        />
        <div className="mt-4">
          <SiNo
            si={{ texto: 'Pestañas de pantalla en md; dentro de una card, sm.', ejemplo: <Tabs aria-label="Ejemplo" value="a" onChange={() => {}} tabs={[{ value: 'a', label: 'Patient view' }, { value: 'b', label: 'Guarantor view' }]} /> }}
            no={{ texto: 'Botones sueltos que imitan pestañas.', ejemplo: <div className="flex gap-1"><Button size="lg">Patient view</Button><Button size="lg" variant="ghost">Guarantor view</Button></div> }}
          />
        </div>
      </Seccion>
    </Guia>
  ),
}
