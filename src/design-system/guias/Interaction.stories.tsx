import type { Meta, StoryObj } from '@storybook/react-vite'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { TextField } from '@/components/patients/form'
import { ICONO_TACHO, SELECCIONADO, TARJETA_INTERNA, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { Forzar } from '../kit'
import { C, Guia, Reglas, Seccion, SiNo, Valores, Vivo } from './guia'

const meta = {
  title: 'Foundations/Interaction states',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const fila = 'flex h-9 w-[200px] items-center rounded-md px-3 text-[13px] text-ink'

export const InteractionStates: Story = {
  name: 'Interaction states',
  render: () => (
    <Guia
      titulo="Interaction states"
      bajada="Hover, presionado, foco, deshabilitado, seleccionado, error y cargando: un solo dibujo para cada uno en toda la app. La auditoría del 2026-11-28 encontró cinco opacidades de deshabilitado y cuatro anillos de foco; quedó uno de cada uno."
    >
      <Seccion titulo="Los estados">
        <Valores filas={[
          ['hover:bg-surface-muted', <Forzar selector="button" estado="hover"><button type="button" className={cn(fila, 'hover:bg-surface-muted')}>Hover</button></Forzar>, 'Todo lo neutro sobre blanco: botones ghost y secondary, íconos sueltos, filas, ítems de menú. Sobre un fondo de color (banner, segmentado gris) el hover es blanco.'],
          ['active:bg-line', <Forzar selector="button" estado="hover"><button type="button" className={cn(fila, 'bg-line')}>Pressed</button></Forzar>, 'Presionado, en los mismos lugares.'],
          ['outline-2 · offset-2 · dash-blue', <Forzar selector="button" estado="focus-visible"><Button variant="secondary">Focus</Button></Forzar>, <>Foco con teclado, en todo lo que se puede tocar. Sólo <C>focus-visible</C>: con el mouse no se dibuja. El destructivo y el success usan su propio color.</>],
          ['disabled:opacity-40', <div className="flex items-center gap-3"><Button disabled>Save</Button><Checkbox on label="Disabled" onChange={() => {}} disabled /></div>, <>Controles: 40 % y <C>cursor-not-allowed</C>. Antes convivían 30, 35, 40, 50 y 70 %. Un campo deshabilitado pasa a fondo <C>surface-muted</C> y texto <C>ink-faint</C>.</>],
          ['SELECCIONADO', <span className={cn('inline-flex h-8 items-center rounded-md px-3 text-[12px] font-medium', SELECCIONADO)}>Week</span>, 'Controles elegidos: pestañas, segmentados, filtros aplicados, Today, chips.'],
          ['TARJETA_SELECCIONADA', <div className={cn('w-[200px] rounded-lg p-3 text-[13px]', TARJETA_SELECCIONADA)}>Sarah Stone</div>, 'Cards, filas y opciones elegidas: el turno abierto, la fila del Dashboard, las opciones de un selector, OptionCheckbox.'],
          ['border-field-error', <div className="w-[220px]"><TextField label="Email" hideLabel value="sarah@" error="Enter a valid email." /></div>, 'Error de validación: borde rojo y el mensaje debajo del campo. Nunca un toast.'],
          ['Button loading', <Button loading>Saving</Button>, 'La acción está en curso: spinner y botón quieto. El resto del formulario sigue visible.'],
        ]} />
      </Seccion>

      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Celeste es estado, nunca hover.', <><C>info-bg</C> y <C>dash-count-bg</C> marcan lo elegido, lo actual o lo sin leer. El gris es el único hover.</>],
          ['Un solo seleccionado por tipo.', <>Azul pleno con texto blanco para controles; <C>dash-count-bg</C> con el filo gris para cards y filas. El borde celeste ya no marca nada.</>],
          ['Deshabilitado siempre se explica.', 'Si una acción está apagada, un tooltip o un texto al lado dice por qué (PDF sin documento, No-show antes de la hora del turno).'],
          ['Lo que ya no se puede modificar dice View.', 'Edit no se apaga ni promete algo que no se puede hacer: View ocupa su lugar y abre la ficha en sólo lectura, sin Save.'],
          ['El tacho va en rojo.', <>Sólo ícono: <C>ICONO_TACHO</C>; con texto: <C>BOTON_BORRAR</C> sobre un Button secondary o ghost.</>],
        ]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'Lo elegido en una lista, con el fondo de selección y el filo gris.', ejemplo: <div className="flex w-[220px] flex-col gap-2"><div className={cn('rounded-lg p-3 text-[13px]', TARJETA_SELECCIONADA)}>Aetna PPO</div><div className={cn(TARJETA_INTERNA, 'p-3 text-[13px]')}>Delta Dental</div></div> }}
          no={{ texto: 'Un borde azul o celeste para marcar lo elegido.', ejemplo: <div className="flex w-[220px] flex-col gap-2"><div className="rounded-lg border border-dash-blue bg-surface p-3 text-[13px]">Aetna PPO</div><div className={cn(TARJETA_INTERNA, 'p-3 text-[13px]')}>Delta Dental</div></div> }}
        />
        <div className="mt-4">
          <SiNo
            si={{ texto: 'Borrar con el tacho rojo del sistema.', ejemplo: <button type="button" aria-label="Delete" className={ICONO_TACHO}><Trash2 className="size-4" /></button> }}
            no={{ texto: 'Un tacho gris, que se confunde con una acción neutra.', ejemplo: <button type="button" aria-label="Delete" className="flex size-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted"><Trash2 className="size-4" /></button> }}
          />
        </div>
      </Seccion>

      <Seccion titulo="En la app">
        <Vivo>
          <p className="m-0 max-w-[70ch] text-[13px] leading-relaxed text-ink-muted">
            Cada estado se prueba en la página de su componente (pestaña <i>States</i>). <i>Resources / Audit / States in code</i> cuenta cómo se dibuja cada uno hoy en el código, así lo que se aparta aparece solo.
          </p>
        </Vivo>
      </Seccion>
    </Guia>
  ),
}
