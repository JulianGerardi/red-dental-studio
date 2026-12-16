import type { Meta, StoryObj } from '@storybook/react-vite'
import { useMemo, useState } from 'react'
import cambios from '../../../CAMBIOS.md?raw'
import { Tabs } from '@/components/ui/tabs'
import { TARJETA_INTERNA } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { Guia, Seccion } from './guia'

const meta = {
  title: 'Resources/Changelog',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type Entrada = { titulo: string; pr?: string; url?: string; puntos: string[] }
type Dia = { fecha: string; entradas: Entrada[] }

/* Lee CAMBIOS.md: cada "## fecha" es un día y cada "### título ([#n](url))" una entrada con sus viñetas. */
function leer(md: string): Dia[] {
  const dias: Dia[] = []
  let entrada: Entrada | null = null
  for (const linea of md.split('\n')) {
    const d = linea.match(/^## (\d{4}-\d{2}-\d{2})/)
    if (d) { dias.push({ fecha: d[1]!, entradas: [] }); entrada = null; continue }
    const e = linea.match(/^### (.+?)(?: \(\[#(\d+)\]\(([^)]+)\)\))?\s*$/)
    if (e && dias.length) { entrada = { titulo: e[1]!, pr: e[2], url: e[3], puntos: [] }; dias[dias.length - 1]!.entradas.push(entrada); continue }
    const p = linea.match(/^- (.+)/)
    if (p && entrada) entrada.puntos.push(p[1]!)
    else if (/^ {2}\S/.test(linea) && entrada?.puntos.length) entrada.puntos[entrada.puntos.length - 1] += ` ${linea.trim()}`
  }
  return dias
}

const limpio = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

function Lista() {
  const dias = useMemo(() => leer(cambios), [])
  const meses = [...new Set(dias.map((d) => d.fecha.slice(0, 7)))]
  const [mes, setMes] = useState(meses[0] ?? '')
  return (
    <>
      <Tabs aria-label="Month" value={mes} onChange={setMes} tabs={meses.slice(0, 4).map((m) => ({ value: m, label: new Date(`${m}-15`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }))} />
      {dias.filter((d) => d.fecha.startsWith(mes)).map((d) => (
        <Seccion key={d.fecha} titulo={new Date(`${d.fecha}T12:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}>
          <div className="flex flex-col gap-3">
            {d.entradas.map((e) => (
              <details key={e.titulo} className={cn(TARJETA_INTERNA, 'group p-4')}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[14px] font-semibold text-ink">
                  <span>{limpio(e.titulo)}</span>
                  {e.pr && <a href={e.url} target="_blank" rel="noreferrer" className="shrink-0 text-[12px] font-medium text-dash-blue hover:underline">#{e.pr}</a>}
                </summary>
                {e.puntos.length > 0 && (
                  <ul className="m-0 mt-3 flex flex-col gap-1.5 pl-4 text-[13px] leading-relaxed text-ink-muted">
                    {e.puntos.map((p) => <li key={p}>{limpio(p)}</li>)}
                  </ul>
                )}
              </details>
            ))}
          </div>
        </Seccion>
      ))}
    </>
  )
}

export const Changelog: Story = {
  render: () => (
    <Guia
      titulo="Changelog"
      bajada="Qué cambió en cada tanda, leído de CAMBIOS.md: la misma entrada que recibe el equipo de desarrollo en cada PR. Se actualiza solo."
    >
      <Lista />
    </Guia>
  ),
}
