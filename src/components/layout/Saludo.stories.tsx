import { useLayoutEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Saludo, saludoDe, fechaDelDia } from './Saludo'
import { Bloque, Lienzo, Muestra, Tabla, TablaPartes, Token, medidasDe, type Medidas as MedidasDe } from '@/design-system/kit'

type Args = { day: string }

const DIAS: Record<string, Date> = {
  'Saturday, February 28, 2026': new Date(2026, 1, 28),
  'Monday, November 30, 2026': new Date(2026, 10, 30),
  'Wednesday, September 30, 2026 (longest)': new Date(2026, 8, 30),
}
const DIA = DIAS['Saturday, February 28, 2026']

const meta = {
  title: 'Modules/Layout/Greeting',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-2933'],
      description: {
        component: [
          'El saludo del Topbar (`@/components/layout/Saludo`, dashboard.md, 2026-11-30): **el calendario en su cuadrado celeste** y al lado dos renglones fijos, **"Hi! Dentist Sarah"** arriba y **la fecha del día** abajo ("Monday, November 30, 2026").',
          '',
          '- **Sin emoji ni animación:** antes se escribía letra por letra con 👋 y 📅; los emoji se veían distinto en cada sistema y la animación no dejaba leer saludo y fecha a la vez.',
          '- **El ícono nombra** (la fecha), así que va en `CAJA_ICONO` de 32, como la campana (*Foundations / Icons*).',
          '- **Alineado con la página:** el cuadrado arranca en el mismo borde que el título de la pantalla, en todos los anchos (el Topbar lleva el mismo margen que el contenido). Se ve desde 1024px.',
          '',
          '**Probalo:** en *Playground* elegí el día desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { day: 'Saturday, February 28, 2026' },
  argTypes: {
    day: { control: 'select', options: Object.keys(DIAS), description: 'El día que se muestra; en la app, hoy.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

/* Fondo y alto del Topbar. */
const Barra = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-16 items-center rounded-lg bg-white px-4 shadow-panel">{children}</div>
)

export const Playground: Story = {
  render: ({ day }) => <Barra><Saludo fecha={DIAS[day]} /></Barra>,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque nota="El cuadrado con el calendario y, al lado, el saludo y la fecha.">
        <Barra><Saludo fecha={DIA} /></Barra>
      </Bloque>
      <TablaPartes partes={[
        ['Icon', 'Calendar de 16 en el cuadrado celeste de 32: el ícono que nombra la fecha, el mismo Calendar del campo de fecha.', 'CAJA_ICONO · Calendar'],
        ['Greeting', `"${saludoDe('Dentist', 'Sarah')}", el texto del Figma con el cargo y el nombre de My profile. 14px Medium negro.`, 'saludoDe'],
        ['Date', `El día de hoy, "${fechaDelDia(DIA)}". 13px Regular gris.`, 'fechaDelDia'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="grid gap-6 md:grid-cols-2">
        <Muestra titulo="Default" nota="Siempre igual: no cambia al pasar el mouse, no es un botón.">
          <Barra><Saludo fecha={DIA} /></Barra>
        </Muestra>
        <Muestra titulo="Longest date" nota="El día y el mes más largos (unos 190px): entra en una línea; el Topbar lo muestra desde 1024px.">
          <Barra><Saludo fecha={DIAS['Wednesday, September 30, 2026 (longest)']} /></Barra>
        </Muestra>
      </div>
    </Lienzo>
  ),
}

const PARTES_MEDIDAS: [string, string][] = [['Icon box', '[aria-hidden]'], ['Greeting', 'p > span:first-child'], ['Date', 'p > span:last-child']]

function Medidas() {
  const ref = useRef<HTMLDivElement>(null)
  const [m, setM] = useState<(MedidasDe | null)[]>([])
  useLayoutEffect(() => {
    setM(PARTES_MEDIDAS.map(([, sel]) => {
      const el = ref.current?.querySelector<HTMLElement>(sel)
      return el ? medidasDe(el) : null
    }))
  }, [])
  return (
    <>
      <div ref={ref}><Barra><Saludo fecha={DIA} /></Barra></div>
      <Tabla encabezado={['Part', 'Size', 'Text', 'Icon']} minimo={480}>
        {PARTES_MEDIDAS.map(([parte], i) => (
          <tr key={parte}>
            <td className="font-semibold">{parte}</td>
            <td className="tabular-nums">{i === 0 && m[i] ? `${m[i]!.ancho} × ${m[i]!.alto}` : '—'}</td>
            <td className="tabular-nums">{i > 0 && m[i] ? `${m[i]!.texto} · ${m[i]!.peso}` : '—'}</td>
            <td className="tabular-nums">{i === 0 ? m[i]?.icono ?? '—' : '—'}</td>
          </tr>
        ))}
      </Tabla>
    </>
  )
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Size" nota="Leído del saludo dibujado. Entre el cuadrado y el texto, 10px.">
        <Medidas />
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={420}>
          <tr><td className="font-semibold">Icon box</td><td><Token nombre="info-bg" /> · icon <Token nombre="dash-busy-fg" /></td></tr>
          <tr><td className="font-semibold">Greeting</td><td><Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Date</td><td><Token nombre="ink-muted" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
