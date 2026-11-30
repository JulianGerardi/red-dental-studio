import { useCallback, useEffect, useRef, useState, type PointerEvent as EventoPuntero, type ReactNode } from 'react'
import { Crosshair, Maximize, Plus, ZoomIn, ZoomOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PANORAMICA_GRANDE, PANORAMICA_CHICA } from '@/assets/panoramic'
import { HOY, useFindingsPaciente, useGestionFindings } from '@/components/clinical/ExamLayout'
import { FindingCard } from '@/components/clinical/dental/FindingCard'
import { ExamPanelHeader, type ExamPanelTab } from '@/components/clinical/dental/ExamPanelHeader'
import { ReviewList, type ExamReview } from '@/components/clinical/dental/ReviewList'
import { ReviewExamDialog } from '@/components/clinical/dental/ReviewExamDialog'
import { NewConditionDrawer, type CondicionDraft } from '@/components/clinical/dental/NewConditionDrawer'
import { CONDICIONES } from '@/components/clinical/dental/condiciones'
import { STATUS_STYLE, type Finding } from '@/components/clinical/dental/data'
import { textoDescriptores } from '@/components/clinical/dental/DescriptorFields'
import type { EstudioRx } from '@/data/clinical-mode'

/* Visor de un estudio radiográfico (CON-1659): la placa con sus puntos, las miniaturas del estudio y los findings de la
   placa a la derecha, sincronizados con los puntos. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-30). */

/* La placa es la del Figma (4106:202592), 760×558; cada placa la muestra con un filtro derivado de su id. */
const ASPECTO = 760 / 558
const ZOOM_MAX = 4
const SIN_SELECCION = { chips: [], piezas: [], grupo: null }

export function filtroDe(id: string) {
  const n = [...id].reduce((a, c) => a + c.charCodeAt(0), 0)
  return `brightness(${0.86 + (n % 5) * 0.07}) contrast(${1 + (n % 4) * 0.08}) saturate(0)`
}

export function Placa({ id, chica }: { id: string; chica?: boolean }) {
  return (
    <img
      src={chica ? PANORAMICA_CHICA : PANORAMICA_GRANDE}
      alt="" loading="lazy" draggable={false} style={{ filter: filtroDe(id) }}
      className="h-full w-full object-cover select-none"
    />
  )
}

export type PuntoRx = { id: string; n: number; x: number; y: number; finding?: Finding }

/** El punto sobre la placa: número del finding y color de su estado; el pendiente (recién marcado) va en ámbar. */
export function PinRx({ punto, activo, className }: { punto: PuntoRx; activo?: boolean; className?: string }) {
  const color = punto.finding ? STATUS_STYLE[punto.finding.status].dot : 'bg-warn-fg'
  return (
    <span
      className={cn(
        'flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-[0_2px_6px_rgb(0_0_0/0.35)] ring-2 ring-white transition-transform',
        color, activo && 'scale-125 ring-dash-blue', className,
      )}
    >
      {punto.finding ? punto.n : <Plus className="size-3.5" strokeWidth={3} />}
    </span>
  )
}

type Vista = { z: number; x: number; y: number }

/** La placa con zoom (botones, rueda) y arrastre para moverse cuando está ampliada. Los puntos no se agrandan con el zoom. */
export function EscenaPlaca({ placa, puntos, activo, onActivo, onElegir, marcando, onMarcar, enfoque, encabezado, acciones }: {
  placa: string
  /** A la izquierda de la barra de arriba (fecha, número de placa). */
  encabezado?: ReactNode
  /** A la derecha del zoom (Add finding). */
  acciones?: ReactNode
  puntos: PuntoRx[]
  activo: string | null
  onActivo: (id: string | null) => void
  onElegir: (id: string) => void
  marcando: boolean
  onMarcar: (x: number, y: number) => void
  /** Centrar y ampliar este punto; `vez` cambia en cada pedido para repetir el mismo. */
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
    if (!a || a.movio || !marcando) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left - vista.x) / (tam.w * vista.z)) * 100
    const y = ((e.clientY - r.top - vista.y) / (tam.h * vista.z)) * 100
    if (x >= 0 && x <= 100 && y >= 0 && y <= 100) onMarcar(Number(x.toFixed(1)), Number(y.toFixed(1)))
  }

  return (
    <div className="flex flex-col gap-3">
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
    <div
      ref={setCaja}
      onPointerDown={bajar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={() => { arrastre.current = null }}
      style={{ aspectRatio: ASPECTO }}
      className={cn(
        'relative w-full touch-none overflow-hidden rounded-lg bg-black select-none',
        marcando ? 'cursor-crosshair' : vista.z > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default',
      )}
    >
      <div
        className="absolute top-0 left-0 h-full w-full origin-top-left"
        style={{ transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.z})` }}
      >
        <Placa id={placa} />
      </div>

      <TooltipProvider delayDuration={100}>
        {puntos.map((p) => {
          const izq = vista.x + (p.x / 100) * tam.w * vista.z
          const arr = vista.y + (p.y / 100) * tam.h * vista.z
          if (izq < -12 || arr < -12 || izq > tam.w + 12 || arr > tam.h + 12) return null
          const f = p.finding
          return (
            <Tooltip key={p.id}>
              <TooltipTrigger asChild>
                <button
                  type="button" data-pin
                  aria-label={f ? `Finding ${p.n}: ${f.condition}, ${f.area}` : 'New finding'}
                  onClick={() => f && onElegir(p.id)}
                  onMouseEnter={() => onActivo(p.id)} onMouseLeave={() => onActivo(null)}
                  onFocus={() => onActivo(p.id)} onBlur={() => onActivo(null)}
                  className="focus-visible:outline-dash-blue absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ left: izq, top: arr }}
                >
                  <PinRx punto={p} activo={activo === p.id} />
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
  )
}

/** Las placas del estudio; cada una dice cuántos findings tiene marcados. El + suma placas al mismo estudio. */
export function TiraPlacas({ estudio, actual, conteo, onElegir, onAgregar }: {
  estudio: EstudioRx
  actual: string
  conteo: (placa: string) => number
  onElegir: (placa: string) => void
  onAgregar: () => void
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" role="listbox" aria-label="Images in this exam">
      {estudio.placas.map((p, i) => {
        const n = conteo(p.id)
        return (
          <button
            key={p.id} type="button" role="option" aria-selected={p.id === actual}
            aria-label={`Image ${i + 1}${n ? `, ${n} finding${n === 1 ? '' : 's'}` : ''}`}
            onClick={() => onElegir(p.id)}
            className={cn(
              'focus-visible:outline-dash-blue relative h-16 w-[88px] shrink-0 overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
              p.id === actual ? 'border-dash-blue' : 'border-transparent hover:border-line-strong',
            )}
          >
            <Placa id={p.id} chica />
            {n > 0 && (
              <span className="bg-dash-blue absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">{n}</span>
            )}
          </button>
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

export function RadiographyViewer({ estudio, onClose, onAgregarImagenes, reviews, onReview }: {
  /** El estudio abierto; null cierra el drawer. */
  estudio: EstudioRx | null
  onClose: () => void
  onAgregarImagenes: () => void
  reviews: ExamReview[]
  onReview: (nota: string) => void
}) {
  const estado = useFindingsPaciente()
  const { findings, setFindings } = estado
  const { menu, dialogos } = useGestionFindings(estado)

  const [placa, setPlaca] = useState('')
  const [tab, setTab] = useState<ExamPanelTab>('Findings')
  const [activo, setActivo] = useState<string | null>(null)
  const [enfoque, setEnfoque] = useState<{ id: string; vez: number } | null>(null)
  const [marcando, setMarcando] = useState(false)
  const [pendiente, setPendiente] = useState<{ x: number; y: number } | null>(null)
  const [revisando, setRevisando] = useState(false)
  const guardado = useRef(false)

  useEffect(() => {
    if (!estudio) return
    setPlaca(estudio.placas[0]?.id ?? ''); setTab('Findings'); setMarcando(false); setPendiente(null); setActivo(null)
  }, [estudio])

  const indice = estudio ? estudio.placas.findIndex((p) => p.id === placa) : -1
  const deLaPlaca = findings.filter((f) => f.radiografia?.placa === placa)
  const puntos: PuntoRx[] = deLaPlaca.map((f, i) => ({ id: f.id, n: i + 1, x: f.radiografia!.x, y: f.radiografia!.y, finding: f }))
  if (pendiente) puntos.push({ id: 'pendiente', n: 0, ...pendiente })
  const conteo = (id: string) => findings.filter((f) => f.radiografia?.placa === id).length

  const elegirPlaca = (id: string) => { setPlaca(id); setMarcando(false) }
  const enfocar = (id: string) => setEnfoque((e) => ({ id, vez: (e?.vez ?? 0) + 1 }))

  /* Teclado: ←/→ cambian de placa, Escape sale del modo de marcado. Con otro drawer encima (New Condition) no responde. */
  useEffect(() => {
    if (!estudio || pendiente || revisando) return
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, [role="menu"]')) return
      if (e.key === 'Escape' && marcando) { e.preventDefault(); e.stopPropagation(); setMarcando(false); return }
      const sig = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      const otra = sig && estudio.placas[indice + sig]
      if (otra) { e.preventDefault(); elegirPlaca(otra.id) }
    }
    window.addEventListener('keydown', tecla, true)
    return () => window.removeEventListener('keydown', tecla, true)
  }, [estudio, indice, marcando, pendiente, revisando])

  function guardarCondicion(d: CondicionDraft) {
    if (!estudio || !pendiente) return
    guardado.current = true
    const lugar = d.chips.join(', ') || 'Mouth'
    const nuevo: Finding = {
      id: `F-${Date.now()}`, area: lugar, condition: d.condicion.nombre, descriptor: textoDescriptores(d.descriptors), date: HOY,
      status: 'Active', tooth: null, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [],
      examen: 'Radiographic', kind: 'condition', descriptors: d.descriptors, treatmentArea: { tipo: 'Mouth', valor: lugar },
      radiografia: { estudio: estudio.id, placa, ...pendiente },
    }
    setFindings((f) => [...f, nuevo])
    aviso.ok(`${d.condicion.nombre} marked on image ${indice + 1}.`)
  }

  return (
    <>
      <Drawer open={!!estudio} onClose={onClose} title="Radiographic" description={estudio ? `Exam from ${estudio.fecha}` : undefined} size="2xl">
        {estudio && (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <EscenaPlaca
                placa={placa} puntos={puntos} activo={activo} onActivo={setActivo} enfoque={enfoque}
                encabezado={<p className="truncate text-[13px] text-ink-muted"><span className="font-semibold text-ink">{estudio.fecha}</span> · Image {indice + 1} of {estudio.placas.length}</p>}
                acciones={(
                  <Button variant={marcando ? 'primary' : 'secondary'} size="md" aria-pressed={marcando} onClick={() => setMarcando((m) => !m)}>
                    <Crosshair /> {marcando ? 'Cancel marking' : 'Add finding'}
                  </Button>
                )}
                onElegir={(id) => { setTab('Findings'); setActivo(id); document.getElementById(`rx-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }}
                marcando={marcando}
                onMarcar={(x, y) => { setMarcando(false); guardado.current = false; setPendiente({ x, y }) }}
              />

              <TiraPlacas estudio={estudio} actual={placa} conteo={conteo} onElegir={elegirPlaca} onAgregar={onAgregarImagenes} />
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 lg:w-[300px]">
              <ExamPanelHeader tab={tab} onTabChange={setTab} onNewReview={() => setRevisando(true)} />
              <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto p-0.5">
                {tab === 'Review exam' ? (
                  <ReviewList reviews={reviews} />
                ) : puntos.some((p) => p.finding) ? (
                  puntos.filter((p) => p.finding).map((p) => (
                    <div
                      key={p.id} id={`rx-${p.id}`}
                      onMouseEnter={() => setActivo(p.id)} onMouseLeave={() => setActivo(null)}
                      className={cn('flex items-start gap-2 rounded-lg transition-colors', activo === p.id && 'bg-dash-count-bg')}
                    >
                      <button
                        type="button" onClick={() => enfocar(p.id)} aria-label={`Show finding ${p.n} on the image`}
                        className="focus-visible:outline-dash-blue mt-2.5 shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        <PinRx punto={p} activo={activo === p.id} />
                      </button>
                      <FindingCard finding={p.finding!} action={menu(p.finding!)} className="min-w-0 flex-1" />
                    </div>
                  ))
                ) : (
                  <div className="bg-dash-count-bg flex flex-col items-center gap-1 rounded-xl px-4 py-10 text-center">
                    <p className="text-dash-blue text-xs font-medium">No findings on this image.</p>
                    <p className="text-dash-blue text-xs font-medium">Use Add finding to mark one.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <NewConditionDrawer
        open={!!pendiente} area={SIN_SELECCION} ausentes={[]} condiciones={CONDICIONES['Dental assessment']}
        onSave={guardarCondicion}
        onClose={() => { if (!guardado.current) aviso.info('The mark was removed.'); setPendiente(null) }}
      />
      <ReviewExamDialog open={revisando} onCancel={() => setRevisando(false)} onConfirm={(nota) => { onReview(nota); setRevisando(false); setTab('Review exam') }} />
      {dialogos}
    </>
  )
}
