import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Baby, Eraser, PanelBottom, PanelTop, Smile, UserRound, type LucideIcon } from 'lucide-react'
import { applyPrimaryDentition, clearSelection, resetMouth } from 'react-advanced-odontogram'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { UNIVERSAL_A_FDI } from './estadoOdontograma'
import { marcarGrupo, type GrupoChart } from './seleccionChart'
import { SELECCIONADO } from '@/lib/estilos'

/* La botonera de red.dev (Dental assessment y Periodontal): dentición, arcadas, cuadrantes, Mouth, Clear y moverse de pieza
   en pieza, en controles segmentados de la app. Lo elegido es el Selected area de los drawers (seleccionChart). La librería
   numera en FDI; la pantalla, en Universal. Ver design-reference/figma/modulos/clinical-mode.md. */

const CUADRANTES = [1, 2, 3, 4].map((q) => UNIVERSAL_A_FDI.slice((q - 1) * 8, q * 8))

const GRUPO = 'inline-flex shrink-0 items-stretch divide-x divide-line overflow-hidden rounded-md border border-line bg-surface shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]'
const SEGMENTO = 'flex h-8 items-center gap-1.5 px-2.5 text-[13px] font-medium text-ink-medium transition-colors hover:bg-surface-muted hover:text-ink active:bg-line focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-dash-blue'
const ELEGIDO = \`\${SELECCIONADO} hover:text-white\`

export function BotoneraDientes({ raiz, denticion: conDenticion = true }: {
  raiz: HTMLElement | null
  /** Permanent / Primary: Dental assessment sí, Periodontal no (como red.dev). */
  denticion?: boolean
}) {
  const [denticion, setDenticion] = useState<'permanent' | 'primary'>('permanent')
  const [grupo, setGrupoLocal] = useState<GrupoChart>(null)
  const [confirmando, setConfirmando] = useState(false)
  /* Mientras la botonera hace sus propios clics sobre las piezas, no cuentan como "la cambiaron desde el chart". */
  const propio = useRef(false)
  const setGrupo = (g: GrupoChart) => { setGrupoLocal(g); marcarGrupo(g) }

  const embed = () => raiz?.querySelector<HTMLElement>('.odonto-embed') ?? null

  /* Un clic sobre una pieza del chart cambia la selección: lo elegido en la botonera deja de estar marcado. */
  useEffect(() => {
    const el = raiz?.querySelector<HTMLElement>('.odonto-embed')
    if (!el) return
    const alTocar = (e: MouseEvent) => {
      if (!propio.current && (e.target as Element | null)?.closest('.tooth-tile')) setGrupo(null)
    }
    el.addEventListener('click', alTocar, true)
    return () => el.removeEventListener('click', alTocar, true)
  }, [raiz])

  useEffect(() => () => marcarGrupo(null), [])

  const pulsarDeLaLibreria = (id: string) => {
    clearSelection()
    embed()?.querySelector<HTMLButtonElement>(\`#\${id}\`)?.click()
  }
  const elegir = (fdis: number[]) => {
    clearSelection()
    propio.current = true
    fdis.forEach((n, i) => embed()?.querySelector<HTMLElement>(\`.tooth-tile[data-tooth="\${n}"]\`)?.dispatchEvent(new MouseEvent('click', { bubbles: true, metaKey: i > 0, ctrlKey: i > 0 })))
    propio.current = false
  }
  /* Con una pieza elegida, la anterior o la siguiente en orden Universal; sin ninguna, arranca en la 1. */
  const mover = (delta: 1 | -1) => {
    const elegidas = [...new Set([...(embed()?.querySelectorAll<HTMLElement>('.tooth-tile[aria-selected="true"]') ?? [])].map((t) => Number(t.dataset.tooth)))]
    const i = elegidas.length ? UNIVERSAL_A_FDI.indexOf(delta > 0 ? elegidas[elegidas.length - 1]! : elegidas[0]!) : -1
    const siguiente = i < 0 ? 0 : Math.min(Math.max(i + delta, 0), UNIVERSAL_A_FDI.length - 1)
    elegir([UNIVERSAL_A_FDI[siguiente]!])
    setGrupo(null)
  }

  /* Un segmento: con ícono y texto, o sólo el ícono con su tooltip. Con poco ancho, \`angosto\` esconde el texto.
     \`max-[1400px]:hidden\` y no \`hidden …:inline\`: la librería del odontograma pisa \`.hidden\`. */
  const segmento = (label: string, onClick: () => void, o: { icono?: LucideIcon; on?: boolean; soloIcono?: boolean; angosto?: boolean } = {}) => {
    const Icono = o.icono
    const boton = (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-pressed={o.on}
        className={cn(SEGMENTO, (o.soloIcono || o.angosto) && 'px-2', o.angosto && 'min-[1400px]:px-2.5', o.on && ELEGIDO)}
      >
        {Icono && <Icono className="size-3.5 shrink-0" />}
        {!o.soloIcono && <span className={o.angosto ? 'max-[1400px]:hidden' : undefined}>{label}</span>}
      </button>
    )
    if (!o.soloIcono && !o.angosto) return <span key={label} className="flex">{boton}</span>
    return (
      <Tooltip key={label}>
        <TooltipTrigger asChild>{boton}</TooltipTrigger>
        <TooltipContent side="top" sideOffset={4} className={cn('bg-tooltip text-white', o.angosto && 'min-[1400px]:hidden')}>{label}</TooltipContent>
      </Tooltip>
    )
  }
  const grupoDe = (label: string, hijos: ReactNode) => <span role="group" aria-label={label} className={GRUPO}>{hijos}</span>

  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Tooth selection">
        {conDenticion && grupoDe('Dentition', <>
          {segmento('Permanent', () => denticion === 'primary' && setConfirmando(true), { icono: UserRound, on: denticion === 'permanent', angosto: true })}
          {segmento('Primary', () => { if (denticion !== 'primary') { applyPrimaryDentition(); setDenticion('primary'); setGrupo(null) } }, { icono: Baby, on: denticion === 'primary', angosto: true })}
        </>)}
        {grupoDe('Arches', <>
          {segmento('Upper arch', () => { pulsarDeLaLibreria('btnSelectUpper'); setGrupo('upper') }, { icono: PanelTop, on: grupo === 'upper', angosto: true })}
          {segmento('Lower arch', () => { pulsarDeLaLibreria('btnSelectLower'); setGrupo('lower') }, { icono: PanelBottom, on: grupo === 'lower', angosto: true })}
        </>)}
        {grupoDe('Quadrants', CUADRANTES.map((fdis, i) => segmento(\`Q\${i + 1}\`, () => { elegir(fdis); setGrupo(\`q\${i + 1}\` as GrupoChart) }, { on: grupo === \`q\${i + 1}\` })))}
        {grupoDe('Mouth', segmento('Mouth', () => { pulsarDeLaLibreria('btnSelectAll'); setGrupo('mouth') }, { icono: Smile, on: grupo === 'mouth', angosto: true }))}
        {grupoDe('Clear', segmento('Clear', () => { clearSelection(); setGrupo(null) }, { icono: Eraser, angosto: true }))}
        {grupoDe('Move', <>
          {segmento('Previous tooth', () => mover(-1), { icono: ArrowLeft, soloIcono: true })}
          {segmento('Next tooth', () => mover(1), { icono: ArrowRight, soloIcono: true })}
        </>)}
        <span className="w-full text-right text-[11px] text-ink-faint">Click: one tooth · Ctrl/Cmd + click: multiple</span>

        {/* La librería no tiene "volver a permanente": vuelve con su reinicio, que también borra lo marcado. Se avisa. */}
        {confirmando && (
          <ConfirmDialog
            title="Back to permanent dentition?"
            confirmLabel="Switch to permanent"
            onCancel={() => setConfirmando(false)}
            onConfirm={() => { resetMouth(); setDenticion('permanent'); setGrupo(null); setConfirmando(false) }}
          >
            <p>The chart goes back to the permanent teeth. What was marked on the primary teeth is cleared.</p>
          </ConfirmDialog>
        )}
      </div>
    </TooltipProvider>
  )
}
`})))()}export{n,i as r,r as t};