import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, ChevronDown, ClipboardList, MoreVertical, Trash2 } from 'lucide-react'
import { buttonClasses } from '@/components/ui/button'
import { Globo } from '@/components/ui/globo'
import { Pill } from '@/components/ui/pill'
import { ICONO_CATEGORIA, type Categoria } from '@/data/clinicalItems'
import { CAJA_ICONO, ICONO_SUELTO, ICONO_TACHO, SELECCIONADO, TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { C, Guia, Reglas, Seccion, SiNo, Valores, Vivo } from './guia'

/* La regla de los íconos: el que nombra algo va en CAJA_ICONO, el que hace algo es ICONO_SUELTO. Ver
   design-reference/figma/README.md (ficha del turno, punto 6) y design-system.md (2026-11-30). */

const meta = {
  title: 'Foundations/Icons',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const CATEGORIAS: Categoria[] = ['Allergies', 'Medical conditions', 'Medication', 'Past surgery and hospitalization']

/* La card clínica del Patient Overview, con el mismo marcado que PatientDetail. */
function CardClinica({ label, n }: { label: Categoria; n: number }) {
  const Icono = ICONO_CATEGORIA[label]
  return (
    <div className={cn(TARJETA_PANEL, 'flex w-[300px] items-center gap-2.5 px-4 py-2')}>
      <span className={cn(CAJA_ICONO, 'size-8')}><Icono className="size-4" /></span>
      <span className="truncate text-[13px] font-semibold text-ink">{label}</span>
      <Globo n={n} texto={['item on record', 'items on record']} sinTooltip className="-ml-1.5 text-[13px]" />
      <ChevronDown className="ml-auto size-4 shrink-0 text-ink-muted" />
    </div>
  )
}

/* El contador de la barra de Clinical Mode, con el mismo marcado que ClinicalTopBar. */
function Contador({ titulo, categoria, on = false }: { titulo: string; categoria: Categoria | 'Referrals'; on?: boolean }) {
  const Icono = ICONO_CATEGORIA[categoria]
  return (
    <span className={cn(buttonClasses({ variant: 'secondary', size: 'sm' }), 'rounded-lg', on && SELECCIONADO)}>
      <span className={cn(CAJA_ICONO, '-ml-1 size-5 rounded-[5px]', on && 'bg-white/20 text-white')}><Icono className="size-3.5" /></span>
      {titulo}
      <Globo n={4} texto={['item on record', 'items on record']} invertido={on} sinTooltip />
    </span>
  )
}

export const Icons: Story = {
  name: 'Icons',
  render: () => (
    <Guia
      titulo="Icons"
      bajada="Un ícono nombra algo o hace algo. El que nombra (el tipo de una tarea, de una notificación, un bloque clínico) va en el cuadrado celeste; el que hace (editar, borrar, el ⋮) va suelto, en negro o en rojo. Un ícono suelto que sólo decora no se usa."
    >
      <Seccion titulo="Los dos tipos">
        <Valores filas={[
          ['CAJA_ICONO · size-9', <span className={cn(CAJA_ICONO, 'size-9')}><ClipboardList className="size-4" /></span>, <>36 px, ícono de 16. Al lado de una fila de dos renglones: Pending task, Pending documents, la pantalla de Notifications.</>],
          ['CAJA_ICONO · size-8', <span className={cn(CAJA_ICONO, 'size-8')}><Bell className="size-4" /></span>, <>32 px, ícono de 16. Una fila de un renglón: el menú de la campana, las cards clínicas del Patient Overview y el saludo del Topbar.</>],
          ['CAJA_ICONO · size-5', <span className={cn(CAJA_ICONO, 'size-5 rounded-[5px]')}><ICONO_CATEGORIA.Medication className="size-3.5" /></span>, <>20 px, ícono de 14, esquina de 5. Dentro de un botón sm (28): los contadores de Clinical Mode. Elegido, <C>bg-white/20</C> y ícono blanco.</>],
          ['ICONO_SUELTO', <span className={ICONO_SUELTO}><MoreVertical className="size-4" /></span>, <>Un ícono que hace algo: el ⋮, el lápiz, el historial. Negro, sin fondo, gris al pasar el mouse.</>],
          ['ICONO_TACHO', <span className={ICONO_TACHO}><Trash2 className="size-4" /></span>, <>Borrar, sólo ícono. Rojo (ver <i>Interaction states</i>).</>],
        ]} />
      </Seccion>

      <Seccion titulo="Reglas">
        <Reglas items={[
          ['El ícono que nombra va en CAJA_ICONO.', <>Fondo <C>info-bg</C>, ícono <C>dash-busy-fg</C>, <C>rounded-lg</C>. El tamaño lo pone cada uso (36, 32 o 20). No se arma a mano: antes cada pantalla tenía su copia.</>],
          ['El color no dice el estado.', 'El cuadrado es siempre celeste: el estado lo dicen la pill y la fecha (Pending documents dejó los cuadrados verdes, ámbar y rojos el 2026-11-30).'],
          ['Un solo ícono por cosa.', <>Los bloques clínicos usan <C>ICONO_CATEGORIA</C> (<C>data/clinicalItems.ts</C>): el mismo ícono en el Patient Overview y en Clinical Mode.</>],
          ['El ícono que hace algo va suelto.', <><C>ICONO_SUELTO</C> en negro o <C>ICONO_TACHO</C> en rojo, nunca en el cuadrado celeste: el celeste no es un botón.</>],
        ]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'El ícono del bloque en el cuadrado celeste.', ejemplo: <CardClinica label="Medication" n={4} /> }}
          no={{ texto: 'Un ícono suelto en negro: se lee como una acción.', ejemplo: (
            <div className={cn(TARJETA_PANEL, 'flex w-[300px] items-center gap-2.5 px-4 py-3')}>
              <ICONO_CATEGORIA.Medication className="size-4 shrink-0 text-ink" />
              <span className="text-[13px] font-semibold text-ink">Medication</span>
              <Globo n={4} texto={['item on record', 'items on record']} sinTooltip className="-ml-1.5 text-[13px]" />
              <ChevronDown className="ml-auto size-4 shrink-0 text-ink-muted" />
            </div>
          ) }}
        />
        <div className="mt-4">
          <SiNo
            si={{ texto: 'Celeste siempre; el estado, en la pill.', ejemplo: <span className="flex items-center gap-3"><span className={cn(CAJA_ICONO, 'size-9')}><ClipboardList className="size-4" /></span><Pill tone="warning" size="sm">Pending signature</Pill></span> }}
            no={{ texto: 'El cuadrado del color del estado.', ejemplo: <span className="flex size-9 items-center justify-center rounded-lg bg-warn-bg text-warn-fg"><ClipboardList className="size-4" /></span> }}
          />
        </div>
      </Seccion>

      <Seccion titulo="En la app">
        <Vivo className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-ink-muted">Patient Overview · clinical cards (32 px)</span>
            <div className="grid w-fit gap-3 sm:grid-cols-2">
              {CATEGORIAS.map((c) => <CardClinica key={c} label={c} n={4} />)}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-ink-muted">Clinical Mode · counters (20 px) — Medications elegido</span>
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-surface p-3">
              <Contador titulo="Referrals" categoria="Referrals" />
              <Contador titulo="Medications" categoria="Medication" on />
              <Contador titulo="Conditions" categoria="Medical conditions" />
              <Contador titulo="Allergy" categoria="Allergies" />
            </div>
            <p className="m-0 max-w-[70ch] text-[13px] leading-relaxed text-ink-muted">
              Con los cuadrados la barra pide ~85 px más: entra en una fila desde 1420 px (antes 1320). Más angosto, los contadores bajan a su propia línea.
            </p>
          </div>
        </Vivo>
      </Seccion>
    </Guia>
  ),
}
