import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useCallback, useEffect, useRef, useState, type PointerEvent as EventoPuntero, type ReactNode } from 'react'
import { ChevronDown, ChevronLeft, Crosshair, FileText, Maximize, Plus, Stethoscope, Trash2, ZoomIn, ZoomOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { EmptyState } from '@/components/ui/empty-state'
import { MotivoSinEncuentro, SIN_ENCUENTRO_ACCIONES, useConEncuentro } from '@/components/clinical/AvisoEncuentro'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ICONO_TACHO, LIENZO_CHART, TARJETA_PANEL, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { HOY, noFindingDe, reglasNoFinding, reglasReview, useFindingsPaciente, useGestionFindings } from '@/components/clinical/ExamLayout'
import { FindingCard } from '@/components/clinical/dental/FindingCard'
import { ExamPanelHeader, type ExamPanelTab } from '@/components/clinical/dental/ExamPanelHeader'
import { ReviewList, type ExamReview } from '@/components/clinical/dental/ReviewList'
import { ReviewExamDialog } from '@/components/clinical/dental/ReviewExamDialog'
import { NewConditionDrawer, type CondicionDraft } from '@/components/clinical/dental/NewConditionDrawer'
import { CONDICIONES_RX } from '@/components/clinical/dental/condiciones'
import { STATUS_STYLE, type Finding } from '@/components/clinical/dental/data'
import { textoDescriptores } from '@/components/clinical/dental/DescriptorFields'
import type { EstudioRx } from '@/data/clinical-mode'
import { BotonVoz } from '@/components/clinical/voz/BotonVoz'

/* Visor de un estudio radiográfico (CON-1659): la placa con sus puntos, las miniaturas del estudio y los findings de la
   placa a la derecha, sincronizados con los puntos. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-30). */

/* Cada placa de ejemplo tiene su imagen (src/assets/rx, por id), entera y a 16:9 para llenar un TV.
   Ver clinical-mode.md (2026-12-13, placas distintas y a pantalla completa). */
export const ASPECTO = 16 / 9
const ZOOM_MAX = 4
const SIN_SELECCION = { chips: [], piezas: [], grupo: null }
const GRANDES = import.meta.glob<string>('/src/assets/rx/*.jpg', { eager: true, query: '?url', import: 'default' })
const CHICAS = import.meta.glob<string>('/src/assets/rx/chicas/*.jpg', { eager: true, query: '?url', import: 'default' })
/* La de su id; una placa sin imagen propia (otro paciente, una story) toma siempre la misma de las que hay. */
function imagenDe(todas: Record<string, string>, id: string): string {
  const rutas = Object.keys(todas).sort()
  const ruta = rutas.find((r) => r.endsWith(\`/\${id}.jpg\`)) ?? rutas[[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % rutas.length]!
  return todas[ruta]!
}

/** Las placas subidas en esta sesión, por id: Placa las muestra en lugar de la panorámica de ejemplo. */
export const PLACAS_SUBIDAS = new Map<string, { src: string; tipo: string }>()

export function Placa({ id, chica }: { id: string; chica?: boolean }) {
  const subida = PLACAS_SUBIDAS.get(id)
  if (subida?.tipo === 'application/pdf') {
    return (
      <span className="flex h-full w-full flex-col items-center justify-center gap-1 bg-surface-muted text-ink-medium">
        <FileText className={chica ? 'size-5' : 'size-10'} strokeWidth={1.5} />
        {!chica && <span className="text-[12px] font-medium">PDF document</span>}
      </span>
    )
  }
  if (subida) return <img src={subida.src} alt="" draggable={false} className="h-full w-full object-contain select-none" />
  return (
<img src={imagenDe(chica ? CHICAS : GRANDES, id)} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover select-none" />
  )
}

/** Qué imagen es, escrito sobre la placa (clinical-mode.md, 2026-12-14, tipo de imagen). */
export function RotuloPlaca({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('truncate rounded bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white', className)}>{children}</span>
}

export type PuntoRx = { id: string; n: number; x: number; y: number; finding?: Finding }

/* La forma del punto numerado: la comparten la placa y el modo voz. */
export const PIN = 'flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-[0_2px_6px_rgb(0_0_0/0.35)] ring-2 ring-white'

/** El punto sobre la placa: número del finding y color de su estado; el pendiente (recién marcado) va en ámbar. */
export function PinRx({ punto, activo, enLista, className }: { punto: PuntoRx; activo?: boolean; enLista?: boolean; className?: string }) {
  const color = punto.finding ? STATUS_STYLE[punto.finding.status].dot : 'bg-warn-fg'
  return (
    <span
      className={cn(
        PIN, 'transition-transform', color, activo && (enLista ? 'ring-dash-blue' : 'scale-125 ring-dash-blue'), className,
      )}
    >
      {punto.finding ? punto.n : <Plus className="size-3.5" strokeWidth={3} />}
    </span>
  )
}

type Vista = { z: number; x: number; y: number }

/** La placa con zoom (botones, rueda) y arrastre para moverse cuando está ampliada. Los puntos no se agrandan con el zoom. */
export function EscenaPlaca({ placa, rotulo, puntos, activo, elegido = null, onActivo, onElegir, onSoltar, marcando, marcarConClic, onMarcar, enfoque, encabezado, acciones, lateral }: {
  placa: string
  /** Qué imagen es: queda fijo arriba a la izquierda, sin moverse con el zoom. */
  rotulo?: string
  /** Dentro del lienzo, a la izquierda de la placa (las placas del estudio). */
  lateral?: ReactNode
  /** A la izquierda de la barra de arriba (fecha, número de placa). */
  encabezado?: ReactNode
  /** A la derecha del zoom (Add finding). */
  acciones?: ReactNode
  puntos: PuntoRx[]
  activo: string | null
  /** El punto elegido con un clic: su detalle queda a la vista sin pasar el mouse. */
  elegido?: string | null
  onActivo: (id: string | null) => void
  onElegir: (id: string) => void
  /** Clic en la placa, fuera de un punto y sin estar marcando: suelta el elegido. */
  onSoltar?: () => void
  marcando: boolean
  /** Tocar la placa (sin arrastrar) también marca, como red.dev: no hace falta pasar por Add finding. */
  marcarConClic?: boolean
  onMarcar: (x: number, y: number) => void
  /** Centrar y ampliar este punto; \`vez\` cambia en cada pedido para repetir el mismo. */
  enfoque: { id: string; vez: number } | null
}) {
  const [caja, setCaja] = useState<HTMLDivElement | null>(null)
  const [tam, setTam] = useState({ w: 0, h: 0 })
  const [vista, setVista] = useState<Vista>({ z: 1, x: 0, y: 0 })
  const arrastre = useRef<{ x: number; y: number; vx: number; vy: number; movio: boolean } | null>(null)

  useEffect(() => {
    if (!caja) return
    const ro = new ResizeObserver(() => setTam({ w: caja.clientWidth, h: caja.clientHeight }))
    ro.observe(caja)
    return () => ro.disconnect()
  }, [caja])

  const limitar = useCallback((z: number, x: number, y: number): Vista => ({
    z, x: Math.min(0, Math.max(tam.w - tam.w * z, x)), y: Math.min(0, Math.max(tam.h - tam.h * z, y)),
  }), [tam])

  const zoomEn = useCallback((factor: number, px = tam.w / 2, py = tam.h / 2) => {
    setVista((v) => {
      const z = Math.min(ZOOM_MAX, Math.max(1, Number((v.z * factor).toFixed(2))))
      const k = z / v.z
      return limitar(z, px - (px - v.x) * k, py - (py - v.y) * k)
    })
  }, [limitar, tam])

  useEffect(() => { setVista({ z: 1, x: 0, y: 0 }) }, [placa])

  useEffect(() => {
    if (!enfoque) return
    const p = puntos.find((q) => q.id === enfoque.id)
    if (!p) return
    setVista((v) => {
      const z = Math.max(v.z, 2)
      return limitar(z, tam.w / 2 - (p.x / 100) * tam.w * z, tam.h / 2 - (p.y / 100) * tam.h * z)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enfoque])

  /* La rueda amplía donde está el puntero, como red.dev; hace falta un listener no pasivo para frenar el scroll. */
  useEffect(() => {
    if (!caja) return
    const rueda = (e: WheelEvent) => {
      e.preventDefault()
      const r = caja.getBoundingClientRect()
      zoomEn(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top)
    }
    caja.addEventListener('wheel', rueda, { passive: false })
    return () => caja.removeEventListener('wheel', rueda)
  }, [caja, zoomEn])

  const bajar = (e: EventoPuntero<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-pin]')) return
    arrastre.current = { x: e.clientX, y: e.clientY, vx: vista.x, vy: vista.y, movio: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const mover = (e: EventoPuntero<HTMLDivElement>) => {
    const a = arrastre.current
    if (!a) return
    const dx = e.clientX - a.x
    const dy = e.clientY - a.y
    if (Math.abs(dx) + Math.abs(dy) > 4) a.movio = true
    if (a.movio && vista.z > 1) setVista((v) => limitar(v.z, a.vx + dx, a.vy + dy))
  }
  const soltar = (e: EventoPuntero<HTMLDivElement>) => {
    const a = arrastre.current
    arrastre.current = null
    if (!a || a.movio) return
    if (!marcando && !marcarConClic) { onSoltar?.(); return }
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left - vista.x) / (tam.w * vista.z)) * 100
    const y = ((e.clientY - r.top - vista.y) / (tam.h * vista.z)) * 100
    if (x >= 0 && x <= 100 && y >= 0 && y <= 100) onMarcar(Number(x.toFixed(1)), Number(y.toFixed(1)))
  }

  return (
    <div className="flex flex-1 flex-col gap-3">
    {/* El zoom va en la barra, no sobre la placa: así ningún control tapa un punto (clinical-mode.md, 2026-11-30). */}
    <div className="flex flex-wrap items-center gap-2">
      <div className="min-w-0 basis-full sm:basis-0 sm:flex-1">{encabezado}</div>
      <div className="flex items-center gap-1" role="group" aria-label="Zoom">
        <Button variant="secondary" size="md" iconOnly aria-label="Zoom out" disabled={vista.z <= 1} onClick={() => zoomEn(1 / 1.5)}><ZoomOut /></Button>
        <span className="w-11 text-center text-[12px] font-medium text-ink-muted tabular-nums" aria-live="polite">{Math.round(vista.z * 100)}%</span>
        <Button variant="secondary" size="md" iconOnly aria-label="Zoom in" disabled={vista.z >= ZOOM_MAX} onClick={() => zoomEn(1.5)}><ZoomIn /></Button>
        <Button variant="secondary" size="md" iconOnly aria-label="Fit image" disabled={vista.z === 1} onClick={() => setVista({ z: 1, x: 0, y: 0 })}><Maximize /></Button>
      </div>
      <div className="ml-auto">{acciones}</div>
    </div>
    {/* La placa sobre el lienzo punteado de los charts (LIENZO_CHART), como el odontograma. */}
    <div className={cn(LIENZO_CHART, 'flex flex-1 flex-col gap-3 rounded-lg p-3 shadow-panel sm:p-5 lg:flex-row lg:items-start')}>
    {lateral}
    <div
      ref={setCaja}
      onPointerDown={bajar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={() => { arrastre.current = null }}
      style={{ aspectRatio: ASPECTO }}
      className={cn(
        'relative w-full min-w-0 flex-1 touch-none overflow-hidden rounded-md bg-black shadow-panel select-none',
        marcando ? 'cursor-crosshair' : vista.z > 1 ? 'cursor-grab active:cursor-grabbing' : marcarConClic ? 'cursor-crosshair' : 'cursor-default',
      )}
    >
      <div
        className="absolute top-0 left-0 h-full w-full origin-top-left"
        style={{ transform: \`translate(\${vista.x}px, \${vista.y}px) scale(\${vista.z})\` }}
      >
        <Placa id={placa} />
      </div>
      {rotulo && <RotuloPlaca className="pointer-events-none absolute top-2 left-2 z-10 max-w-[60%] px-2 py-1 text-[12px]">{rotulo}</RotuloPlaca>}

      <TooltipProvider delayDuration={100}>
        {puntos.map((p) => {
          const izq = vista.x + (p.x / 100) * tam.w * vista.z
          const arr = vista.y + (p.y / 100) * tam.h * vista.z
          if (izq < -12 || arr < -12 || izq > tam.w + 12 || arr > tam.h + 12) return null
          const f = p.finding
          return (
            <Tooltip key={p.id} open={!!f && (activo === p.id || elegido === p.id)}>
              <TooltipTrigger asChild>
                <button
                  type="button" data-pin
                  aria-label={f ? \`Finding \${p.n}: \${f.condition}, \${f.area}\` : 'New finding'} aria-pressed={f ? elegido === p.id : undefined}
                  onClick={() => f && onElegir(p.id)}
                  onMouseEnter={() => onActivo(p.id)} onMouseLeave={() => onActivo(null)}
                  onFocus={() => onActivo(p.id)} onBlur={() => onActivo(null)}
                  className="focus-visible:outline-dash-blue absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ left: izq, top: arr }}
                >
                  <PinRx punto={p} activo={activo === p.id || elegido === p.id} />
                </button>
              </TooltipTrigger>
              {f && (
                <TooltipContent side="top" className="flex flex-col gap-0.5">
                  <span className="font-semibold">{f.condition.charAt(0).toUpperCase() + f.condition.slice(1)}</span>
                  <span>{f.area} · {f.status}</span>
                  <span className="opacity-80">Updated {f.date}</span>
                </TooltipContent>
              )}
            </Tooltip>
          )
        })}
      </TooltipProvider>

      {marcando && (
        <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-[12px] font-medium text-white">
          Click on the image to mark the finding
        </span>
      )}

    </div>
    </div>
    </div>
  )
}

/** Las placas del estudio; cada una dice cuántos findings tiene marcados. El + suma placas al mismo estudio. */
export function TiraPlacas({ estudio, actual, conteo, onElegir, onAgregar, onBorrar, vertical }: {
  estudio: EstudioRx
  /** En columna al costado de la placa, desde lg. */
  vertical?: boolean
  actual: string
  conteo: (placa: string) => number
  onElegir: (placa: string) => void
  onAgregar: () => void
  /** El tacho de cada placa, que aparece al pasar el mouse (CON-1541). */
  onBorrar?: (placa: string) => void
}) {
  return (
    <div className={cn('flex gap-2 overflow-x-auto pb-1', vertical && 'lg:max-h-full lg:shrink-0 lg:flex-col lg:self-start lg:overflow-x-visible lg:overflow-y-auto lg:pb-0')} role="group" aria-label="Images in this exam">
      {estudio.placas.map((p, i) => {
        const n = conteo(p.id)
        return (
          <div key={p.id} className="group relative shrink-0">
          <button
            type="button" aria-pressed={p.id === actual}
            aria-label={\`Image \${i + 1}\${p.clase ? \`, \${p.clase}\` : ''}\${n ? \`, \${n} finding\${n === 1 ? '' : 's'}\` : ''}\`}
            onClick={() => onElegir(p.id)}
            className={cn(
              'focus-visible:outline-dash-blue relative h-16 w-[88px] shrink-0 overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
              p.id === actual ? 'border-dash-blue' : 'border-transparent hover:border-line-strong',
            )}
          >
            <Placa id={p.id} chica />
            {p.clase && <RotuloPlaca className={cn('absolute bottom-1 left-1 max-w-[calc(100%-8px)] px-1 text-[10px]', onBorrar && 'pointer-coarse:max-w-[calc(100%-36px)]')}>{p.clase}</RotuloPlaca>}
            {n > 0 && (
              <span className="bg-dash-blue absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">{n}</span>
            )}
          </button>
          {/* Como red.dev: abajo a la derecha de la miniatura, sólo al pasar el mouse (o con foco). */}
          {onBorrar && (
            <button
              type="button" onClick={() => onBorrar(p.id)} aria-label={\`Delete image \${i + 1}\`}
              className={cn(ICONO_TACHO, 'absolute right-1 bottom-1 size-6 bg-surface opacity-0 shadow-xs group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100')}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
          </div>
        )
      })}
      <button
        type="button" onClick={onAgregar} aria-label="Add images to this exam"
        className="focus-visible:outline-dash-blue flex h-16 w-[88px] shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-line-strong text-ink-muted transition-colors hover:border-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Plus className="size-5" />
      </button>
    </div>
  )
}

/** Los estudios del paciente, para pasar de uno a otro sin volver a la grilla. */
export function ListaEstudios({ estudios, actual, conteo, onElegir, horizontal }: {
  estudios: EstudioRx[]
  /** En fila, con scroll horizontal (la franja de arriba del visor). */
  horizontal?: boolean
  actual: string
  conteo: (estudio: string) => number
  onElegir: (id: string) => void
}) {
  return (
    <div className={cn('flex gap-1.5', horizontal ? 'overflow-x-auto' : 'flex-col')} role="listbox" aria-label="Radiographic exams">
      {estudios.map((e) => {
        const n = conteo(e.id)
        const on = e.id === actual
        return (
          <button
            key={e.id} type="button" role="option" aria-selected={on} onClick={() => onElegir(e.id)}
            className={cn(
              'focus-visible:outline-dash-blue flex items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
              horizontal && 'shrink-0 pr-3',
              on ? TARJETA_SELECCIONADA : 'hover:bg-surface-muted',
            )}
          >
            <span className="h-10 w-14 shrink-0 overflow-hidden rounded-md bg-black"><Placa id={e.placas[0]?.id ?? e.id} chica /></span>
            <span className="flex min-w-0 flex-col">
              <span className={cn('text-[12px] font-semibold', on ? 'text-dash-blue' : 'text-ink')}>{e.fecha}</span>
              <span className="truncate text-[11px] text-ink-muted">
                {e.placas.length} image{e.placas.length === 1 ? '' : 's'} · {n} finding{n === 1 ? '' : 's'}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* Vista de trabajo de un estudio (CON-1659), en lugar de la grilla: estudios a la izquierda, la placa en el centro sobre
   fondo oscuro y los findings a la derecha. No va en drawer (Julián, 2026-11-30): ver clinical-mode.md. */
/** Un finding de la placa en la columna, con su número, sincronizado con el punto. */
export function FilaHallazgo({ punto, activo, elegido, accion, onActivo, onEnfocar, onElegir }: {
  punto: PuntoRx
  activo: boolean
  /** Elegido con un clic (acá o en el punto): queda marcado sin pasar el mouse. */
  elegido: boolean
  onElegir: () => void
  accion: ReactNode
  onActivo: (on: boolean) => void
  onEnfocar: () => void
}) {
  const f = punto.finding!
  /* El número va adentro del encabezado, antes del estado (variante A, Julián 2026-11-30: clinical-mode.md). */
  const marca = (
    <button type="button" onClick={onEnfocar} aria-label={\`Show finding \${punto.n} on the image\`} className="focus-visible:outline-dash-blue shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2">
      <PinRx punto={punto} activo={activo || elegido} enLista className="size-5 text-[10px] shadow-none ring-0" />
    </button>
  )
  return (
    <div
      id={\`rx-\${punto.id}\`} onMouseEnter={() => onActivo(true)} onMouseLeave={() => onActivo(false)}
      onClick={(e) => { if (!(e.target as HTMLElement).closest('button, [role="menu"]')) onElegir() }}
      className="cursor-pointer rounded-lg"
    >
      {/* Elegida y hover como el resto de las cards (README, "Seleccionado"). */}
      <FindingCard finding={f} marca={marca} action={accion} className={elegido ? TARJETA_SELECCIONADA : cn('transition-colors', activo && 'bg-surface-muted')} />
    </div>
  )
}

export function RadiographyViewer({ estudios, estudio, onCambiarEstudio, onVolver, onAgregarImagenes, onBorrarPlaca, onColaborar, reviews, onReview }: {
  estudios: EstudioRx[]
  estudio: EstudioRx
  onCambiarEstudio: (id: string) => void
  onVolver: () => void
  onAgregarImagenes: () => void
  /** Borra la placa del estudio; si era la última, el estudio entero (CON-1541). */
  onBorrarPlaca: (placa: string) => void
  reviews: ExamReview[]
  onReview: (nota: string) => void
  /** Quien carga findings o un review pasa a figurar en el estudio (CON-1659: providers que colaboraron). */
  onColaborar?: () => void
}) {
  const estado = useFindingsPaciente()
  const { findings, setFindings } = estado
  const { menu, dialogos } = useGestionFindings(estado)

  const [placa, setPlaca] = useState(estudio.placas[0]?.id ?? '')
  const [tab, setTab] = useState<ExamPanelTab>('Findings')
  const [activo, setActivo] = useState<string | null>(null)
  const [elegido, setElegido] = useState<string | null>(null)
  const [borrando, setBorrando] = useState<string | null>(null)
  /* Sin encuentro en curso no se marca ni se cambia nada, como red.dev; Review exam y sumar placas siguen (clinical-mode.md). */
  const conEncuentro = useConEncuentro()
  useEffect(() => { if (!conEncuentro) setMarcando(false) }, [conEncuentro])
  const [enfoque, setEnfoque] = useState<{ id: string; vez: number } | null>(null)
  const [marcando, setMarcando] = useState(false)
  const [pendiente, setPendiente] = useState<{ x: number; y: number } | null>(null)
  const [revisando, setRevisando] = useState(false)
  const guardado = useRef(false)

  useEffect(() => {
    setPlaca(estudio.placas[0]?.id ?? ''); setTab('Findings'); setMarcando(false); setPendiente(null); setActivo(null); setElegido(null)
  }, [estudio])

  const indice = estudio.placas.findIndex((p) => p.id === placa)
  const deLaPlaca = findings.filter((f) => f.radiografia?.placa === placa)
  const puntos: PuntoRx[] = deLaPlaca.map((f, i) => ({ id: f.id, n: i + 1, x: f.radiografia!.x, y: f.radiografia!.y, finding: f }))
  if (pendiente) puntos.push({ id: 'pendiente', n: 0, ...pendiente })
  const conteo = (id: string) => findings.filter((f) => f.radiografia?.placa === id).length
  const conteoEstudio = (id: string) => findings.filter((f) => f.radiografia?.estudio === id || f.estudioRx === id).length
  /* Los findings del estudio (con punto o del estudio entero) para las reglas de Review Exam y No Finding de red.dev. */
  const delEstudio = findings.filter((f) => f.radiografia?.estudio === estudio.id || f.estudioRx === estudio.id)
  const generales = delEstudio.filter((f) => f.estudioRx === estudio.id)
  const [primero, ...resto] = estudio.profesionales

  const elegirPlaca = (id: string) => { setPlaca(id); setMarcando(false); setElegido(null) }
  const enfocar = (id: string) => setEnfoque((e) => ({ id, vez: (e?.vez ?? 0) + 1 }))

  /* Teclado: ←/→ cambian de placa, Escape sale del modo de marcado. Con un drawer abierto (New Condition) no responde. */
  useEffect(() => {
    if (pendiente || revisando) return
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, [role="menu"], [role="dialog"]')) return
      if (e.key === 'Escape' && (marcando || elegido)) { e.preventDefault(); setMarcando(false); setElegido(null); return }
      const sig = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      const otra = sig && estudio.placas[indice + sig]
      if (otra) { e.preventDefault(); elegirPlaca(otra.id) }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [estudio, indice, marcando, elegido, pendiente, revisando])

  function guardarCondicion(d: CondicionDraft) {
    if (!pendiente) return
    guardado.current = true
    /* El área elegida en el paso Area (CON-2069): un diente queda como Tooth, varios como Range, el resto con su tipo. */
    const area = d.treatmentArea ?? { tipo: 'Mouth' as const, valor: 'Entire oral cavity' }
    const tooth = area.tipo === 'Tooth' && !Number.isNaN(Number(area.valor)) ? Number(area.valor) : null
    const lugar = area.tipo === 'Tooth' ? \`Tooth \${area.valor}\` : area.tipo === 'Range' ? \`Teeth \${area.valor}\` : area.valor
    const nuevo: Finding = {
      id: \`F-\${Date.now()}\`, area: lugar, condition: d.condicion.nombre, descriptor: textoDescriptores(d.descriptors), date: HOY,
      status: 'Active', tooth, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [],
      examen: 'Radiographic', kind: 'condition', descriptors: d.descriptors, treatmentArea: area,
      radiografia: { estudio: estudio.id, placa, ...pendiente },
    }
    setFindings((f) => [...f, nuevo])
    onColaborar?.()
    aviso.ok('The condition has been successfully saved to the exam.')
  }

  /* La geometría de los otros exámenes (ExamLayout): findings a la izquierda en 300 px y, a la derecha, la fila de
     acciones y el lienzo con todo el resto (clinical-mode.md, 2026-11-30). */
  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-stretch">
      <aside aria-label="Findings" className={cn(TARJETA_PANEL, 'order-2 flex w-full shrink-0 flex-col gap-3 p-3 lg:order-1 lg:w-[300px]')}>
        <ExamPanelHeader
          tab={tab} onTabChange={setTab} onNewReview={() => setRevisando(true)}
          review={reglasReview(delEstudio, reviews)}
          noFinding={reglasNoFinding(delEstudio, () => { setFindings((f) => [noFindingDe('Radiographic', { estudioRx: estudio.id }), ...f]); onColaborar?.() })}
        />
        {/* Del alto del bloque de la placa, como Dental assessment (findingsAlAlto): la lista scrollea adentro. */}
        <div className="relative w-full lg:min-h-[420px] lg:flex-1">
        {/* Apilado (tablet), las cards van de a dos por fila, como en ExamLayout (clinical-mode.md, 2026-12-11). */}
        <div className={cn('flex w-full flex-col gap-3 lg:absolute lg:inset-0 lg:overflow-y-auto lg:p-1', tab === 'Findings' && 'sm:max-lg:grid sm:max-lg:grid-cols-2')}>
          {tab === 'Review exam' ? (
            <ReviewList reviews={reviews} />
          ) : puntos.some((p) => p.finding) || generales.length ? (
            [...generales.map((f) => (
              /* Del estudio entero, sin punto (No Findings): arriba de los de la placa. */
              <FindingCard key={f.id} finding={f} action={menu(f, conEncuentro ? undefined : SIN_ENCUENTRO_ACCIONES)} />
            )), ...puntos.filter((p) => p.finding).map((p) => (
              <FilaHallazgo
                key={p.id} punto={p} activo={activo === p.id} elegido={elegido === p.id} accion={menu(p.finding!, conEncuentro ? undefined : SIN_ENCUENTRO_ACCIONES)}
                onActivo={(on) => setActivo(on ? p.id : null)} onElegir={() => setElegido(p.id)}
                onEnfocar={() => { setElegido(p.id); enfocar(p.id) }}
              />
            ))]
          ) : (
<EmptyState icon={Stethoscope} title="No findings" detail="No findings on this image. Use Add finding to mark one." className="px-4 sm:max-lg:col-span-2" />
          )}
        </div>
        </div>
      </aside>

      <div className="order-1 flex min-w-0 flex-1 flex-col gap-3 lg:order-2">
        <EscenaPlaca
          placa={placa} rotulo={estudio.placas[indice]?.clase} puntos={puntos} activo={activo} elegido={elegido} onActivo={setActivo} onSoltar={() => setElegido(null)} enfoque={enfoque}
          encabezado={(
            <div className="flex min-w-0 items-center gap-2">
              <Button variant="secondary" size="md" onClick={onVolver}><ChevronLeft /> All exams</Button>
              {/* Cambiar de estudio sin volver a la grilla: la lista de estudios en un desplegable. */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="secondary" size="md" aria-label={\`Exam from \${estudio.fecha}. Change exam\`}>
                    {estudio.fecha} <span className="text-ink-muted">· Image {indice + 1} of {estudio.placas.length}</span> <ChevronDown />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-[280px] p-2">
                  <ListaEstudios estudios={estudios} actual={estudio.id} conteo={conteoEstudio} onElegir={onCambiarEstudio} />
                </PopoverContent>
              </Popover>
              <span className="hidden min-w-0 items-center gap-1.5 truncate text-[12px] text-ink-muted xl:flex">
                <span className="flex shrink-0 -space-x-1">{estudio.profesionales.slice(0, 2).map((p) => <Avatar key={p} initials={p.split(' ').map((x) => x[0]).join('')} size={24} className="ring-2 ring-page-background" />)}</span>
                {primero}{resto.length > 0 && \` +\${resto.length}\`}
              </span>
            </div>
          )}
          acciones={(
            <div className="flex items-center gap-2">
              <BotonVoz examen="Radiographic" />
              <MotivoSinEncuentro activo={!conEncuentro}>
                <Button variant={marcando ? 'primary' : 'secondary'} size="md" aria-pressed={marcando} disabled={!conEncuentro} onClick={() => setMarcando((m) => !m)}>
                  <Crosshair /> {marcando ? 'Cancel marking' : 'Add finding'}
                </Button>
              </MotivoSinEncuentro>
            </div>
          )}
          lateral={<TiraPlacas vertical estudio={estudio} actual={placa} conteo={conteo} onElegir={elegirPlaca} onAgregar={onAgregarImagenes} onBorrar={setBorrando} />}
          onElegir={(id) => { setTab('Findings'); setElegido((e) => (e === id ? null : id)); document.getElementById(\`rx-\${id}\`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }}
          marcando={marcando} marcarConClic
          onMarcar={(x, y) => {
            if (!conEncuentro) { aviso.warn(SIN_ENCUENTRO_ACCIONES); return }
            setMarcando(false); setElegido(null); guardado.current = false; setPendiente({ x, y })
          }}
        />
      </div>

      <NewConditionDrawer
        open={!!pendiente} area={SIN_SELECCION} ausentes={[]} condiciones={CONDICIONES_RX} elegirArea
        onSave={guardarCondicion}
        onClose={() => { if (!guardado.current) aviso.info('The mark was removed.'); setPendiente(null) }}
      />
      {/* CON-1541, textos de red.dev: con findings no se borra; sin findings, se confirma y no se puede deshacer. */}
      {borrando && (conteo(borrando) > 0 ? (
        <ConfirmDialog
          title="This image cannot be deleted" icon="warning" hideCancel confirmLabel="Cancel"
          onConfirm={() => setBorrando(null)} onCancel={() => setBorrando(null)}
        >
          It has associated clinical findings. Please remove all associated conditions before deleting the image.
        </ConfirmDialog>
      ) : (
        <ConfirmDialog
          title="Do you want to delete this image?" tone="danger" icon="delete" confirmLabel="Confirm"
          onCancel={() => setBorrando(null)}
          onConfirm={() => { onBorrarPlaca(borrando); setBorrando(null); aviso.ok('The image has been successfully deleted.') }}
        >
          This action can’t be undone. The image will be permanently removed from the patient’s medical record.
        </ConfirmDialog>
      ))}
      <ReviewExamDialog open={revisando} onCancel={() => setRevisando(false)} onConfirm={(nota) => { onReview(nota); onColaborar?.(); setRevisando(false); setTab('Review exam'); aviso.ok('Exam has been successfully reviewed.') }} />
      {dialogos}
    </div>
  )
}
`})))()}export{n,i as r,r as t};