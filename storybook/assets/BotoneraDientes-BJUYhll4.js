import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Baby, ChevronDown, Eraser, PanelBottom, PanelTop, Smile, UserRound, type LucideIcon } from 'lucide-react'
import { applyPrimaryDentition, clearSelection, resetMouth } from 'react-advanced-odontogram'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { UNIVERSAL_A_FDI } from './estadoOdontograma'
import { marcarGrupo, textoArea, useAreaElegida, useGrupoChart, type GrupoChart } from './seleccionChart'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMedia } from '@/lib/media'
import { SELECCIONADO } from '@/lib/estilos'

/* La botonera de red.dev (Dental assessment y Periodontal): dentición, arcadas, cuadrantes, Mouth, Clear y moverse de pieza
   en pieza, en controles segmentados de la app. Lo elegido es el Selected area de los drawers (seleccionChart). La librería
   numera en FDI; la pantalla, en Universal. Ver design-reference/figma/modulos/clinical-mode.md. */

const CUADRANTE_NOMBRE = ['upper right', 'upper left', 'lower left', 'lower right']
const CUADRANTES = [1, 2, 3, 4].map((q) => UNIVERSAL_A_FDI.slice((q - 1) * 8, q * 8))
type Grupo = Exclude<GrupoChart, null>
const OPCIONES_GRUPO: Grupo[] = ['upper', 'lower', 'q1', 'q2', 'q3', 'q4', 'mouth']
/* En el menú, el cuadrante con su nombre: el tooltip que lo explicaba no existe con el dedo. */
const NOMBRE_GRUPO: Record<Grupo, string> = {
  upper: 'Upper arch', lower: 'Lower arch', mouth: 'Mouth',
  q1: 'Q1 · Upper right', q2: 'Q2 · Upper left', q3: 'Q3 · Lower left', q4: 'Q4 · Lower right',
}

const GRUPO = 'inline-flex shrink-0 items-stretch divide-x divide-line overflow-hidden rounded-md border border-line bg-surface shadow-xs'
const SEGMENTO = 'flex h-8 items-center gap-1.5 px-2.5 md:pointer-coarse:h-10 md:pointer-coarse:px-3 text-[13px] font-medium text-ink-medium transition-colors hover:bg-surface-muted hover:text-ink active:bg-line focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-dash-blue'
const ELEGIDO = \`\${SELECCIONADO} hover:text-white\`
/* Los interruptores de vista de la librería, con su propio nombre (sin "visibility"). */
const VISTAS = ['btnOcclView', 'btnWisdomVisible', 'btnBoneVisible', 'btnPulpVisible']

export function BotoneraDientes({ raiz, denticion: conDenticion = true }: {
  raiz: HTMLElement | null
  /** Permanent / Primary: Dental assessment sí, Periodontal no (como red.dev). */
  denticion?: boolean
}) {
  const [denticion, setDenticion] = useState<'permanent' | 'primary'>('permanent')
  const grupo = useGrupoChart()
  /* Con algo elegido, la línea de ayuda dice cuántos y cuáles (clinical-mode.md, 2026-12-10). */
  const elegido = textoArea(useAreaElegida(raiz))
  /* Tablet y celular: arcadas, cuadrantes y Mouth en un menú Select y las vistas en un menú View; con el dedo, tocar
     suma (clinical-mode.md, 2026-12-09). */
  const angosto = useMedia('(max-width: 1279px)')
  const tactil = useMedia('(pointer: coarse)')
  const [, repintar] = useState(0)
  const [confirmando, setConfirmando] = useState(false)
  /* Mientras la botonera hace sus propios clics sobre las piezas, no cuentan como "la cambiaron desde el chart". */
  const propio = useRef(false)
  const setGrupo = marcarGrupo

  const embed = () => raiz?.querySelector<HTMLElement>('.odonto-embed') ?? null

  /* Un clic sobre una pieza del chart cambia la selección: lo elegido en la botonera deja de estar marcado. */
  useEffect(() => {
    const el = raiz?.querySelector<HTMLElement>('.odonto-embed')
    if (!el) return
    const alTocar = (e: MouseEvent) => {
      if (!propio.current && (e.target as Element | null)?.closest('.tooth-tile')) setGrupo(null)
    }
    /* Con el dedo la librería abre una lupa con Select / Deselect por pieza: se resuelve ahí mismo, y tocar suma o saca
       sin el paso del medio. El toque largo sigue abriendo su menú (clinical-mode.md, 2026-12-09). */
    const alSoltar = (e: TouchEvent) => {
      if (!(e.target as Element | null)?.closest('.tooth-tile')) return
      const boton = document.querySelector<HTMLButtonElement>('.odon-zoom-overlay .odon-zoom-btn')
      if (boton) { boton.click(); setGrupo(null) }
    }
    el.addEventListener('click', alTocar, true)
    el.addEventListener('touchend', alSoltar)
    return () => { el.removeEventListener('click', alTocar, true); el.removeEventListener('touchend', alSoltar) }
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
  const elegirGrupo = (g: Grupo) => {
    if (g === 'upper') pulsarDeLaLibreria('btnSelectUpper')
    else if (g === 'lower') pulsarDeLaLibreria('btnSelectLower')
    else if (g === 'mouth') pulsarDeLaLibreria('btnSelectAll')
    else elegir(CUADRANTES[Number(g[1]) - 1]!)
    setGrupo(g)
  }
  /* Con una pieza elegida, la anterior o la siguiente en orden Universal; sin ninguna, arranca en la 1. */
  const mover = (delta: 1 | -1) => {
    const elegidas = [...new Set([...(embed()?.querySelectorAll<HTMLElement>('.tooth-tile[aria-selected="true"]') ?? [])].map((t) => Number(t.dataset.tooth)))]
    const i = elegidas.length ? UNIVERSAL_A_FDI.indexOf(delta > 0 ? elegidas[elegidas.length - 1]! : elegidas[0]!) : -1
    const siguiente = i < 0 ? 0 : Math.min(Math.max(i + delta, 0), UNIVERSAL_A_FDI.length - 1)
    elegir([UNIVERSAL_A_FDI[siguiente]!])
    setGrupo(null)
  }

  /* Un segmento con su ícono y texto. El tooltip sólo donde red.dev lo tiene, con su texto (\`ayuda\`); las flechas son
     sólo ícono. */
  const segmento = (label: string, onClick: () => void, o: { icono?: LucideIcon; on?: boolean; soloIcono?: boolean; ayuda?: string } = {}) => {
    const Icono = o.icono
    const boton = (
      <button
        type="button"
        onClick={onClick}
        aria-label={o.soloIcono ? label : undefined}
        aria-pressed={o.on}
        className={cn(SEGMENTO, o.soloIcono && 'px-2', o.on && ELEGIDO)}
      >
        {Icono && <Icono className="size-3.5 shrink-0" />}
        {!o.soloIcono && <span>{label}</span>}
      </button>
    )
    if (!o.ayuda) return <span key={label} className="flex">{boton}</span>
    return (
      <Tooltip key={label}>
        <TooltipTrigger asChild>{boton}</TooltipTrigger>
        <TooltipContent side="top" sideOffset={4} className="bg-tooltip text-white">{o.ayuda}</TooltipContent>
      </Tooltip>
    )
  }
  const conVistas = angosto && embed()?.getAttribute('data-vista') === 'odontogram'
  const vistas = () => VISTAS.map((id) => embed()?.querySelector<HTMLButtonElement>(\`#\${id}\`)).filter((b): b is HTMLButtonElement => !!b)
  const grupoDe = (label: string, hijos: ReactNode) => <span role="group" aria-label={label} className={GRUPO}>{hijos}</span>

  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Tooth selection">
        {conDenticion && grupoDe('Dentition', <>
          {segmento('Permanent', () => denticion === 'primary' && setConfirmando(true), { icono: UserRound, on: denticion === 'permanent' })}
          {segmento('Primary', () => { if (denticion !== 'primary') { applyPrimaryDentition(); setDenticion('primary'); setGrupo(null) } }, { icono: Baby, on: denticion === 'primary' })}
        </>)}
        {angosto ? (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={grupo ? \`Select: \${NOMBRE_GRUPO[grupo]}\` : 'Select'} className={cn(GRUPO, SEGMENTO, 'group', grupo && ELEGIDO)}>
              {grupo ? NOMBRE_GRUPO[grupo] : 'Select'} <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-[220px]">
              {OPCIONES_GRUPO.map((g) => (
                <DropdownMenuCheckboxItem key={g} checked={grupo === g} onSelect={() => elegirGrupo(g)}>{NOMBRE_GRUPO[g]}</DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : <>
          {grupoDe('Arches', <>
            {segmento('Upper arch', () => elegirGrupo('upper'), { icono: PanelTop, on: grupo === 'upper', ayuda: 'Select upper arch' })}
            {segmento('Lower arch', () => elegirGrupo('lower'), { icono: PanelBottom, on: grupo === 'lower', ayuda: 'Select lower arch' })}
          </>)}
          {grupoDe('Quadrants', CUADRANTES.map((_, i) => segmento(\`Q\${i + 1}\`, () => elegirGrupo(\`q\${i + 1}\` as Grupo), { on: grupo === \`q\${i + 1}\`, ayuda: \`Quadrant \${i + 1} (\${CUADRANTE_NOMBRE[i]})\` })))}
          {grupoDe('Mouth', segmento('Mouth', () => elegirGrupo('mouth'), { icono: Smile, on: grupo === 'mouth', ayuda: 'Select all visible teeth' }))}
        </>}
        {grupoDe('Clear', segmento('Clear', () => { clearSelection(); setGrupo(null) }, { icono: Eraser, ayuda: 'Clear selection' }))}
        {grupoDe('Move', <>
          {segmento('Previous tooth', () => mover(-1), { icono: ArrowLeft, soloIcono: true, ayuda: 'Previous tooth' })}
          {segmento('Next tooth', () => mover(1), { icono: ArrowRight, soloIcono: true, ayuda: 'Next tooth' })}
        </>)}
        {conVistas && (
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(GRUPO, SEGMENTO, 'group ml-auto')}>
              View <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px]">
              {vistas().map((b) => (
                <DropdownMenuCheckboxItem key={b.id} checked={b.getAttribute('aria-pressed') === 'true'} onSelect={(e) => { e.preventDefault(); b.click(); repintar((v) => v + 1) }}>
                  {b.title.replace(/ visibility$/, '')}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <span className="w-full text-right text-[11px] text-ink-muted" aria-live="polite">
          {elegido
            ? <><span className="font-semibold text-ink">{elegido.titulo}</span> · {elegido.detalle}</>
            : tactil ? 'Tap teeth to select them. Tap again to remove one.' : 'Click: one tooth · Ctrl/Cmd + click: multiple'}
        </span>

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