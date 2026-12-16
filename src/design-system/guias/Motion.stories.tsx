import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Play, Sparkles, Stethoscope } from 'lucide-react'
import { Tabs } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { StepIndicator } from '@/components/ui/step-indicator'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { NumeroAnimado } from '@/lib/movimiento'
import { cn } from '@/lib/utils'
import { C, Guia, Reglas, Seccion, SiNo, Valores, Vivo } from './guia'

/* El movimiento de la app (microanimaciones #279 a #293). Reglas en design-reference/figma/README.md, "movimiento"
   (2026-11-30) y design-system.md (2026-12-01). */

const meta = {
  title: 'Foundations/Motion',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* Una barra que crece con la duración del token: se ve la diferencia entre las tres. */
function Barra({ token }: { token: string }) {
  const [on, setOn] = useState(false)
  return (
    <button type="button" onClick={() => setOn((v) => !v)} aria-label={`Play ${token}`} className="flex w-[180px] items-center rounded-md bg-surface-muted p-1">
      <span className="h-3 rounded bg-dash-blue" style={{ width: on ? '100%' : '12%', transition: `width var(${token}) var(--ease-fluido)` }} />
    </button>
  )
}

function DemoTabs() {
  const [v, setV] = useState<'Overview' | 'Exams' | 'Records'>('Overview')
  return <Tabs aria-label="Demo" value={v} onChange={setV} tabs={['Overview', 'Exams', 'Records'] as const} />
}

function DemoPasos() {
  const [paso, setPaso] = useState(1)
  return (
    <div className="flex w-[360px] flex-col gap-3">
      <StepIndicator total={3} current={paso} labels={['General', 'Contact', 'Address']} />
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setPaso((p) => Math.max(1, p - 1))}>Back</Button>
        <Button size="sm" onClick={() => setPaso((p) => Math.min(3, p + 1))}>Next</Button>
      </div>
    </div>
  )
}

function DemoNumero() {
  const [n, setN] = useState(1240)
  return (
    <div className="flex items-center gap-3">
      <span className="text-[20px] font-semibold text-ink tabular-nums"><NumeroAnimado valor={`$${n.toLocaleString('en-US')}.00`} /></span>
      <Button size="sm" variant="secondary" onClick={() => setN((v) => v + 315)}>Add payment</Button>
    </div>
  )
}

function DemoControles() {
  const [c, setC] = useState(false)
  const [s, setS] = useState(true)
  return (
    <div className="flex items-center gap-6 text-[13px]">
      <label className="flex items-center gap-2"><Checkbox on={c} label="Copy contact information" onChange={() => setC((v) => !v)} />Copy contact information</label>
      <label className="flex items-center gap-2"><Switch checked={s} onCheckedChange={setS} aria-label="Enabled" />Enabled</label>
    </div>
  )
}

export const Motion: Story = {
  name: 'Motion',
  render: () => (
    <Guia
      titulo="Motion"
      bajada="El movimiento cuenta qué pasó: de dónde vino algo, a dónde fue, qué cambió. Tres velocidades y una curva, salir más rápido que entrar, y nada que se mueva con el scroll ni sobre datos clínicos o montos. Con reducir movimiento queda sólo el fade."
    >
      <Seccion titulo="Tokens">
        <Valores filas={[
          ['--duracion-rapida · 120 ms', <Barra token="--duracion-rapida" />, <>Hover, tooltips, el resalte de un menú que sigue al mouse.</>],
          ['--duracion-media · 220 ms', <Barra token="--duracion-media" />, <>Menús, popovers, pestañas, paneles flotantes chicos, la entrada de pantalla.</>],
          ['--duracion-lenta · 320 ms', <Barra token="--duracion-lenta" />, <>Drawers, hojas, pasos, el activo que viaja en tabs y menú lateral.</>],
          ['--duracion-salida-media · 160 ms', <Barra token="--duracion-salida-media" />, <>Cerrar un menú o un popover: un escalón más rápido que abrirlo.</>],
          ['--duracion-salida-lenta · 220 ms', <Barra token="--duracion-salida-lenta" />, <>Cerrar un drawer (la X, Escape, el clic afuera).</>],
          ['ease-fluido', <C>cubic-bezier(0.22, 1, 0.36, 1)</C>, <>La única curva: arranca rápido y se asienta suave.</>],
        ]} />
        <p className="m-0 mt-2 text-[13px] text-ink-muted">Tocá cada barra para verla correr. Nada de milisegundos sueltos: siempre el token.</p>
      </Seccion>

      <Seccion titulo="Piezas (lib/movimiento e index.css)">
        <Valores filas={[
          ['Deslizador · useHoverFluido', <span className="text-[12px] text-ink-muted">hover que viaja</span>, <>En una lista el hover es un solo fondo que viaja de un ítem a otro: menú lateral, Settings, selector de locación, <C>ui/dropdown-menu</C>, filas que se abren de <C>ui/data-table</C>.</>],
          ['useIndicador · CapaActiva', <DemoTabs />, <>El activo viaja al cambiar y lleva el texto blanco recortado a su forma: <C>ui/tabs</C>, <C>TabLinks</C> y la botonera de Clinical mode. Nunca dos botones fundiéndose a la vez.</>],
          ['ResalteDeMenu', <span className="text-[12px] text-ink-muted">sigue a data-highlighted</span>, <>El resalte de un menú, también con teclado; rojo tenue sobre una acción destructiva.</>],
          ['NumeroAnimado', <DemoNumero />, <>Una métrica que cambia rueda al valor nuevo (400 ms) y conserva el formato. Al llegar a la pantalla no rueda. <C>StatCard</C>, <C>StatStrip</C>.</>],
          ['useSalida', <span className="text-[12px] text-ink-muted">sale y después cierra</span>, <>Drawer y ficha del turno salen hacia su origen y recién después llaman a <C>onClose</C>.</>],
          ['useEntrantes · revelar-items', <span className="text-[12px] text-ink-muted">de a una, 30 ms</span>, <>Resultados, filtros, notificaciones y filas al salir del skeleton entran de a una, hasta 8, desde el 40 %.</>],
          ['revelar', <span className="text-[12px] text-ink-muted">en &lt;main&gt;</span>, <>Al llegar a una pantalla, sus bloques se asientan juntos del 40 % al 100 % en 160 ms. Sólo fade.</>],
          ['anillo', <Button size="sm" className="anillo"><Play />Start encounter</Button>, <>Con el mouse encima, el trazo del foco en el color de <C>--anillo</C> (verde por defecto): Start encounter, CC/TR, acciones del turno.</>],
          ['degradado-ia', <span className="degradado-ia flex items-center gap-2 rounded-lg bg-info-bg px-3 py-2 text-[13px] font-semibold text-dash-blue"><Stethoscope className="size-4" />Clinical Mode</span>, <>Clinical Mode del menú del paciente: con el mouse encima corre un degradado azul estilo IA (tokens <C>info-*</C> y <C>dash-blue</C>).</>],
        ]} />
      </Seccion>

      <Seccion titulo="Feedback de estado">
        <Vivo className="flex flex-col gap-6">
          <DemoControles />
          <DemoPasos />
          <span className="flex items-center gap-2 text-[13px] text-ink-muted"><Button size="sm" variant="tonal"><Sparkles />Generate narrative</Button> Las chispas de IA titilan una vez con el hover.</span>
        </Vivo>
        <p className="m-0 mt-2 max-w-[72ch] text-[13px] leading-relaxed text-ink-muted">
          Casilla: el tilde se dibuja al tocarla. Switch: el círculo se estira al apretarlo. Stepper: salta el tilde, la regla se llena y el paso
          nuevo se enciende cuando la regla llega (440 ms); al volver, sin espera. Toast con acción: barra de 9 s que se frena con el mouse.
        </p>
      </Seccion>

      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Tres velocidades y una curva.', <>Rápida para hover, media para menús y pestañas, lenta para drawers y pasos. Salir es un escalón más rápido que entrar.</>],
          ['Un solo fondo que viaja.', 'En listas y segmentados el hover y el activo viajan entre ítems; llegan desde afuera sin viajar (aparecen en su lugar).'],
          ['El texto viaja con su fondo.', <>El activo usa <C>CapaActiva</C>: nunca dos botones cambiando de color a la vez (Julián, tabs de Clinical mode, 2026-11-30).</>],
          ['Lo que no se anima.', 'El odontograma, los montos al cargar, nada ligado al scroll, tablas que se reordenan, cards sueltas con fondo propio y las alertas (aparecen quietas desde #304).'],
          ['Reducir movimiento.', 'Fondos y menús dejan de desplazarse y escalar; queda el fade. Los drawers cierran en el acto. La entrada a Clinical (EntradaClinica) se ve una vez por sesión.'],
        ]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'El token de duración y ease-fluido.', ejemplo: <C>transition: opacity var(--duracion-media) var(--ease-fluido)</C> }}
          no={{ texto: 'Milisegundos y curvas sueltas.', ejemplo: <C>transition: opacity 180ms ease-in-out</C> }}
        />
        <div className="mt-4">
          <SiNo
            si={{ texto: 'Un aviso aparece quieto: se lee enseguida.', ejemplo: <span className="rounded-lg bg-warn-bg px-3 py-2 text-[13px] text-warn-fg">This patient is under 18.</span> }}
            no={{ texto: 'Sacudir un aviso o un ícono para llamar la atención.', ejemplo: <span className={cn('rounded-lg bg-warn-bg px-3 py-2 text-[13px] text-warn-fg', 'animate-bounce')}>This patient is under 18.</span> }}
          />
        </div>
      </Seccion>
    </Guia>
  ),
}
