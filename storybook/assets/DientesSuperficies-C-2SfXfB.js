import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { SELECCIONADO } from '@/lib/estilos'
import type { Denticion } from '@/data/laboratorios'
import { ArcadaAnatomica } from './ArcadaAnatomica'
import { RuedaSuperficies, superficiesDe, type SuperficieLab } from './RuedaSuperficies'

/* Teeth & surface de red.dev: la dentición, el dibujo de las arcadas, los dientes marcados y la rueda de superficies del
   elegido, con Toggle all y Apply to unset. Lo usan Lab order y las preguntas de piezas de Treatment (clinical-mode.md,
   2026-11-27 y 2026-12-02). */

export const esPermanente = (d: string) => /^\\d+$/.test(d)

export function DientesSuperficies({ denticion, onDenticion, dientes, onDientes, superficies, onSuperficies, unSolo, disabled }: {
  denticion: Denticion
  onDenticion: (d: Denticion) => void
  dientes: string[]
  onDientes: (d: string[]) => void
  superficies: Record<string, SuperficieLab[]>
  onSuperficies: (s: Record<string, SuperficieLab[]>) => void
  /** Una sola pieza (One teeth selection de Treatment): marcar otra reemplaza la anterior. */
  unSolo?: boolean
  disabled?: boolean
}) {
  const [elegido, setActual] = useState<string | null>(dientes[0] ?? null)
  /* Un diente que se suma desde afuera (vincular un procedimiento en Lab order) pasa a ser el elegido. */
  const [vistos, setVistos] = useState(dientes)
  if (vistos !== dientes) {
    const nuevo = dientes.find((d) => !vistos.includes(d))
    setVistos(dientes)
    if (nuevo) setActual(nuevo)
  }
  const actual = elegido && dientes.includes(elegido) ? elegido : null

  const tocarDiente = (d: string) => {
    const esta = dientes.includes(d)
    onDientes(esta ? dientes.filter((x) => x !== d) : unSolo ? [d] : [...dientes, d])
    setActual(esta ? (actual === d ? null : actual) : d)
  }
  const actuales = actual ? superficies[actual] ?? [] : []
  const todasDelActual = actual ? superficiesDe(actual) : []
  const alternarTodas = () => actual && onSuperficies({ ...superficies, [actual]: actuales.length === todasDelActual.length ? [] : [...todasDelActual] })
  const aplicarASinMarcar = () => onSuperficies(Object.fromEntries([
    ...Object.entries(superficies),
    ...dientes.filter((d) => !superficies[d]?.length).map((d) => [d, actuales.filter((s) => superficiesDe(d).includes(s))]),
  ]))
  const permanentes = dientes.filter(esPermanente).sort((a, b) => Number(a) - Number(b))
  const temporarios = dientes.filter((d) => !esPermanente(d)).sort()

  return (
    <>
      <Tabs size="sm" aria-label="Dentition" value={denticion} onChange={onDenticion} tabs={['Permanent', 'Primary']} />
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-center sm:gap-8">
        <ArcadaAnatomica denticion={denticion} marcados={dientes} actual={actual} disabled={disabled} onToggle={tocarDiente} />
        <div className="flex w-full shrink-0 flex-col gap-5 sm:w-[220px]">
          {/* Los dientes marcados de las dos denticiones: tocar uno lo elige para marcarle (o ver) sus superficies. */}
          <div className="flex flex-col gap-3">
            {([['Permanent', permanentes], ['Pediatric', temporarios]] as const).map(([titulo, lista]) => (
              <div key={titulo} className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">{titulo}</span>
                {lista.length ? (
                  <span className="flex flex-wrap gap-1.5" role="group" aria-label={\`\${titulo} teeth\`}>
                    {lista.map((d) => (
                      <button
                        key={d} type="button" aria-pressed={actual === d} onClick={() => setActual(d)} aria-label={\`\${disabled ? 'View' : 'Edit'} surfaces of tooth \${d}\`}
                        className={cn(
                          'flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-[12px] font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue',
                          actual === d ? SELECCIONADO : 'border-transparent bg-dash-count-bg text-dash-blue hover:bg-dash-count-bg/70',
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </span>
                ) : <span className="text-[12px] text-ink-faint">No teeth selected</span>}
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center gap-3">
            <RuedaSuperficies diente={actual} value={actuales} disabled={disabled} onChange={(v) => actual && onSuperficies({ ...superficies, [actual]: v })} />
            <span className="text-[12px] font-medium text-ink">{actual ? \`Surfaces of tooth \${actual}\` : 'Pick a tooth to mark its surfaces'}</span>
            {!disabled && (
              <span className="flex gap-2">
                <Button size="sm" variant="secondary" disabled={!actual} onClick={alternarTodas}>Toggle all</Button>
                {!unSolo && <Button size="sm" variant="secondary" disabled={!actuales.length} onClick={aplicarASinMarcar}>Apply to unset</Button>}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
`})))()}export{n,i as r,r as t};