import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Mic, Plus, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LIENZO_CHART } from '@/lib/estilos'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Pill } from '@/components/ui/pill'
import { setEstadoEncuentro } from '@/lib/encuentro'
import cabezas from '@/assets/extraoral-heads.png'
import boca from '@/assets/intraoral-mouth.png'
import { ASPECTO, Placa } from '../RadiographyViewer'
import { useConEncuentro } from '../AvisoEncuentro'
import { RegionDiagram } from '../dental/RegionDiagram'
import { FORMAS_EXTRAORAL } from '../dental/ExtraOralDiagram'
import { FORMAS_INTRAORAL } from '../dental/IntraOralDiagram'
import { STATUS_STYLE, type Finding } from '../dental/data'
import { TONO_ESTADO } from '../dental/DatosHallazgo'
import { textoDescriptores } from '../dental/DescriptorFields'
import { COLUMNAS, FILAS, type ExamenVoz, type RegionVoz } from './comandos'
import { mayuscula } from './modulos'
import { ALTO_DOCK, ENTRA, Numero, PANEL } from './piezas'
import { useVoz, type EstadoVoz, type NuevaCondicion, type PuntoVoz, type TonoVoz } from './useVoz'
import { EscenaVitals, type EstadoVitals } from './vozVitals'
import { EscenaCondiciones, type EstadoCondiciones } from './vozCondiciones'
import { EscenaDental } from './vozDental'
import { EscenaPerio, type EstadoPerio } from './vozPerio'

/* Modo voz de Clinical Mode para un TV: la placa o el gráfico ocupan la pantalla y los controles flotan encima, chicos
   (propuesta A, Julián 2026-12-12). La pantalla se dibuja a 1920×1080 y se escala al visor. La voz todavía es simulada:
   la barra de abajo escribe lo que diría el odontólogo. Ver design-reference/figma/modulos/clinical-mode.md (2026-12-12). */

const SOMBRA_PUNTO = 'shadow-[0_0_0_2px_white,0_2px_8px_rgb(0_0_0/0.5)]'
const COLOR_TONO: Record<TonoVoz | 'hear', { orbe: string; texto: string }> = {
  idle: { orbe: 'bg-ink-faint', texto: 'text-ink-medium' },
  listen: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  hear: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  ok: { orbe: 'bg-dash-ok-fg', texto: 'text-dash-ok-fg' },
  warn: { orbe: 'bg-warn-fg', texto: 'text-warn-fg' },
}
const DIAGRAMAS = {
  Intraoral: { titulo: 'Intra oral diagram', imagen: boca, ancho: 3831, alto: 1900, vb: [200, 60, 3380, 1840], formas: FORMAS_INTRAORAL },
  Extraoral: { titulo: 'Extra oral diagram', imagen: cabezas, ancho: 4096, alto: 1283, vb: [100, 210, 3990, 880], formas: FORMAS_EXTRAORAL },
} as const

/* Lo que diría el odontólogo, paso a paso; cada guion termina pasando al examen siguiente. */
const GUION: Record<ExamenVoz, string[]> = {
  Vitals: ['Blood pressure 128 over 84', 'Heart rate 76', 'Temperature 98.6', 'Respiration 70', 'Respiration 16', 'SpO2 97', 'Weight 182 pounds', 'Height 5 feet 9', 'Save', 'ROS'],
  ROS: ['Chest pain positive', 'Note on exertion since last week', 'No palpitations', 'Musculoskeletal negative', 'Headache positive', 'Save', 'Physical'],
  Physical: ['All negative', 'Bradycardia positive', 'Note 52 beats per minute at rest', 'Save', 'Extraoral'],
  Extraoral: ['Select right forehead', 'Add condition', 'Blister', 'Red. Save', 'Add procedure', 'Intraoral'],
  Intraoral: ['Select soft palate and left hard palate', 'Add condition', 'Abscess', 'Red. Save', 'Add procedure', 'Dental assessment'],
  'Dental assessment': ['Tooth nineteen', 'Add condition', 'Caries', 'Two. Save', 'Upper right', 'Show findings', 'Periodontal'],
  Periodontal: ['New exam', 'Tooth three', 'Three two three', 'Four three five', 'Bleeding', 'Five four six', 'Mobility one', 'Save', 'Radiographic'],
  Radiographic: ['Go to finding three', 'Mark as treated', 'Add finding', 'F four', 'Five', 'Tooth nineteen, periapical', 'One. Save', 'Let me know if it hurts', 'Undo', 'Vitals'],
}

function EscenaRx({ W, H, placa, puntos, e }: { W: number; H: number; placa: string; puntos: PuntoVoz[]; e: EstadoVoz }) {
  const ph = Math.min(H - ALTO_DOCK, (W - 660) / ASPECTO), pw = ph * ASPECTO
  const px = (W - pw) / 2, py = Math.max(0, (H - ALTO_DOCK - ph) / 2)
  const z = e.zoom
  let transform = 'none'
  if (z) {
    /* Ampliada, la placa llena la pantalla y el punto pedido queda al centro, sin dejar ver el fondo. */
    const cx = px + pw / 2, cy = py + ph / 2
    const tope = (a: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, a)))
    const dx = tope(W / 2 - cx - z.z * (z.x / 100 - 0.5) * pw, W - cx - (z.z * pw) / 2, (z.z * pw) / 2 - cx)
    const dy = tope((H - 140) / 2 - cy - z.z * (z.y / 100 - 0.5) * ph, H - cy - (z.z * ph) / 2, (z.z * ph) / 2 - cy)
    transform = \`translate(\${dx.toFixed(1)}px, \${dy.toFixed(1)}px) scale(\${z.z})\`
  }
  /* Los puntos no se agrandan con el zoom, como en el visor. */
  const en = (x: number, y: number): CSSProperties => ({ left: \`\${x}%\`, top: \`\${y}%\`, transform: \`translate(-50%, -50%) scale(\${z ? 1 / z.z : 1})\` })
  const fl = e.flujo
  const nuevo = fl?.tipo === 'condicion' ? fl.punto : undefined
  return (
    <div className="absolute transition-transform duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)]" style={{ left: px, top: py, width: pw, height: ph, transform }}>
      <Placa id={placa} />
      {fl?.tipo === 'celda' && (
        <div className={cn('absolute inset-0 grid', ENTRA)} style={{ gridTemplateColumns: \`repeat(\${COLUMNAS.length}, minmax(0, 1fr))\`, gridTemplateRows: \`repeat(\${FILAS}, minmax(0, 1fr))\` }}>
          {Array.from({ length: FILAS }, (_, f) => [...COLUMNAS].map((c) => (
            <span key={c + f} className="flex items-end px-3 py-2 text-[22px] font-semibold text-white shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.5)] [text-shadow:0_1px_4px_rgb(0_0_0/0.9)]">{c}{f + 1}</span>
          )))}
        </div>
      )}
      {fl?.tipo === 'sub' && (
        <div
          className="absolute grid grid-cols-3 grid-rows-3 shadow-[0_0_0_1px_white,0_0_0_2000px_rgb(9_9_11/0.5)]"
          style={{ left: \`\${fl.col * (100 / COLUMNAS.length)}%\`, top: \`\${fl.fila * (100 / FILAS)}%\`, width: \`\${100 / COLUMNAS.length}%\`, height: \`\${100 / FILAS}%\` }}
        >
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="flex items-center justify-center text-[9px] font-semibold text-white shadow-[inset_0_0_0_0.3px_rgb(255_255_255/0.7)] [text-shadow:0_0_3px_rgb(0_0_0/0.9)]">{i + 1}</span>
          ))}
        </div>
      )}
      {fl?.tipo !== 'celda' && puntos.map((p) => (
        <Numero
          key={p.id} n={p.n} style={en(p.x, p.y)}
          className={cn('absolute size-10 text-[18px] text-white transition-transform duration-[600ms]', STATUS_STYLE[p.finding.status].dot, p.id === e.sel ? 'shadow-[0_0_0_3px_white,0_0_0_7px_var(--color-dash-blue-glow)]' : SOMBRA_PUNTO)}
        />
      ))}
      {nuevo && <Numero n={<Plus className="size-5" strokeWidth={3} />} style={en(nuevo.x, nuevo.y)} className={cn('absolute size-10 bg-warn-fg text-white', SOMBRA_PUNTO)} />}
    </div>
  )
}

/* El gráfico de regiones con su número encima y, debajo, la leyenda: el número se dice igual que el nombre. */
function EscenaChart({ W, H, examen, regiones, e, activas, onRegion }: {
  W: number; H: number; examen: 'Intraoral' | 'Extraoral'; regiones: RegionVoz[]; e: EstadoVoz; activas: string[]; onRegion: (r: string) => void
}) {
  const d = DIAGRAMAS[examen]
  const [x0, y0, vw, vh] = d.vb
  const alto = H - 470, ancho = Math.min(W - 192, alto * (vw / vh))
  const estado = (r: string) => (e.regiones.includes(r) ? 'pend' : activas.includes(r) ? 'act' : 'no')
  const GLOBO = { pend: 'bg-warn-fg text-white', act: 'bg-region-active text-black', no: 'bg-surface text-ink' }
  const CHIP = { pend: 'bg-warn-bg shadow-[inset_0_0_0_2px_var(--color-warn-fg)]', act: 'bg-surface shadow-[inset_0_0_0_2px_var(--color-region-active)]', no: 'bg-surface shadow-[inset_0_0_0_1px_var(--color-line)]' }
  return (
    <>
      <div className="absolute top-28 right-24 left-24 flex items-center justify-center" style={{ height: alto }}>
        <div className="relative" style={{ width: ancho }}>
          <RegionDiagram<string>
            titulo={d.titulo} imagen={d.imagen} ancho={d.ancho} alto={d.alto} viewBox={d.vb.join(' ')}
            formas={[...d.formas]} pending={e.regiones} active={activas} onToggle={onRegion}
          />
          {regiones.flatMap((r) => r.centros.map(([x, y], i) => (
            <Numero
              key={\`\${r.n}-\${i}\`} n={r.n} style={{ left: \`\${((x - x0) / vw) * 100}%\`, top: \`\${((y - y0) / vh) * 100}%\` }}
              className={cn('pointer-events-none absolute size-9 -translate-x-1/2 -translate-y-1/2 text-[18px] shadow-[0_0_0_2px_white,0_1px_6px_rgb(0_0_0/0.25)]', GLOBO[estado(r.nombre)])}
            />
          )))}
        </div>
      </div>
      <ul aria-label="Regions" className="absolute right-24 left-24 flex flex-wrap justify-center gap-2.5" style={{ top: 112 + alto + 22 }}>
        {regiones.map((r) => (
          <li key={r.n} className={cn('flex h-10 items-center gap-2 rounded-full pr-3.5 pl-1.5 text-[18px] font-medium whitespace-nowrap', CHIP[estado(r.nombre)])}>
            <Numero n={r.n} className={cn('size-7 text-[16px]', estado(r.nombre) === 'no' ? 'bg-surface-muted text-ink' : GLOBO[estado(r.nombre)])} />
            {r.nombre}
          </li>
        ))}
      </ul>
    </>
  )
}

/* New Condition en una tira: los mismos pasos del drawer (Area · Condition · Descriptors) y cuál está escuchando. */
function TiraCondicion({ fl, area }: { fl: NuevaCondicion; area: string }) {
  const activo = !area ? 0 : !fl.condicion ? 1 : 2
  const escucha = fl.opciones ? 'Say a number' : 'Listening…'
  const pasos = [['Area', area], ['Condition', fl.condicion ?? ''], ['Descriptors (optional)', textoDescriptores(fl.descriptors)]] as const
  return (
    <div className={cn(PANEL, ENTRA, 'flex items-stretch overflow-hidden')}>
      <div className="flex w-[150px] shrink-0 flex-col justify-center gap-0.5 bg-info-bg py-3 pr-[18px] pl-[22px] text-dash-blue">
        <span className="text-[14px] font-semibold">New</span>
        <span className="text-[20px] font-bold">Condition</span>
      </div>
      {pasos.map(([rotulo, valor], i) => (
        <div key={rotulo} className={cn('flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-[18px] py-3', i === activo ? 'shadow-[inset_0_0_0_2px_var(--color-dash-blue)]' : 'shadow-[inset_1px_0_0_var(--color-line)]')}>
          <span className="text-[16px] font-medium text-ink-medium">{rotulo}</span>
          <span className={cn('text-[20px] leading-tight font-semibold', !valor && (i === activo ? 'text-dash-blue' : 'text-ink-faint'))}>{valor || (i === activo ? escucha : '—')}</span>
        </div>
      ))}
    </div>
  )
}

/** Findings numerados en una columna: los de la placa o, en un gráfico, los del examen. */
function ListaFindings({ filas, sel, alto }: { filas: { id: string; n: ReactNode; texto: string; color: string }[]; sel: string | null; alto: number }) {
  return (
    <aside aria-label="Findings" className={cn(PANEL, 'absolute top-[104px] right-12 flex w-[236px] flex-col gap-0.5 p-2.5')} style={{ maxHeight: alto }}>
      <p className="px-2 pt-1 pb-1.5 text-[16px] font-semibold text-ink-medium">Findings · {filas.filter((f) => typeof f.n === 'number').length}</p>
      <ul className="flex min-h-0 flex-col gap-0.5 overflow-y-auto">
        {filas.map((f) => (
          <li key={f.id} aria-current={f.id === sel || undefined} className={cn('flex h-10 shrink-0 items-center gap-2.5 rounded-[10px] px-2', f.id === sel && 'bg-surface-muted')}>
            <Numero n={f.n} className={cn('size-[26px] text-[14px] text-white', f.color)} />
            <span className="truncate text-[18px] font-semibold">{f.texto}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function ModoVoz({ examen, paciente, onSalir }: { examen: ExamenVoz; paciente: string; onSalir: (examen: ExamenVoz) => void }) {
  const voz = useVoz(examen, onSalir)
  const { e, puntos, estudio } = voz
  const conEncuentro = useConEncuentro()
  const rx = e.examen === 'Radiographic'

  /* La pantalla mide 1920×1080 (o más, si el visor no es 16:9) y se escala entera. */
  const [caja, setCaja] = useState<HTMLDivElement | null>(null)
  const [tam, setTam] = useState({ w: 1920, h: 1080 })
  useEffect(() => {
    if (!caja) return
    const medir = () => setTam({ w: caja.clientWidth, h: caja.clientHeight })
    const ro = new ResizeObserver(medir)
    ro.observe(caja)
    medir()
    return () => ro.disconnect()
  }, [caja])
  const k = Math.min(tam.w / 1920, tam.h / 1080) || 1
  const W = tam.w / k, H = tam.h / k

  /* Lo dicho se escribe de a poco, como una transcripción en vivo, y recién entero se ejecuta. */
  const [dicho, setDicho] = useState({ texto: '', n: 0 })
  const oyendo = dicho.n < dicho.texto.length
  const decir = useRef(voz.decir)
  decir.current = voz.decir
  useEffect(() => {
    if (!oyendo) return
    const t = setTimeout(() => {
      const n = Math.min(dicho.texto.length, dicho.n + 2)
      setDicho({ texto: dicho.texto, n })
      if (n >= dicho.texto.length) decir.current(dicho.texto)
    }, 45)
    return () => clearTimeout(t)
  }, [dicho, oyendo])
  const hablar = (texto: string) => { if (!oyendo && texto.trim()) setDicho({ texto: texto.trim(), n: 0 }) }

  const raiz = useRef<HTMLDivElement>(null)
  const salir = useRef(onSalir)
  salir.current = onSalir
  const examenActual = useRef(e.examen)
  examenActual.current = e.examen
  useEffect(() => {
    const tecla = (ev: KeyboardEvent) => { if (ev.key === 'Escape') salir.current(examenActual.current) }
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', tecla)
    raiz.current?.focus()
    return () => { window.removeEventListener('keydown', tecla); document.body.style.overflow = antes }
  }, [])

  /* El guion de la demo: arranca de nuevo al cambiar de examen. */
  const [paso, setPaso] = useState(0)
  useEffect(() => setPaso(0), [e.examen])
  const guion = GUION[e.examen]
  const proxima = e.pausado ? 'Start listening' : guion[paso % guion.length]!
  const [escrito, setEscrito] = useState('')
  const enviar = (ev: FormEvent) => { ev.preventDefault(); hablar(escrito); setEscrito('') }

  const tono = oyendo ? 'hear' : e.tono
  /* Pausado, o todavía sin nada dicho: la barra dice en qué está el micrófono. */
  const sinDecir = !oyendo && (e.pausado || !dicho.texto)
  const fl = e.flujo
  const condicion = fl?.tipo === 'condicion' ? fl : (e.mod as { flujo?: NuevaCondicion | null } | undefined)?.flujo ?? null
  const elegido = puntos.find((p) => p.id === e.sel)
  const activas = voz.delExamen.filter((f) => ['Active', 'Monitoring', 'In treatment'].includes(f.status)).flatMap((f) => f.area.split(', '))
  const filaDe = (f: Finding, n: number) => ({ id: f.id, n, texto: f.area || mayuscula(f.condition), color: STATUS_STYLE[f.status].dot })
  const filas = rx
    ? [...puntos.map((p) => filaDe(p.finding, p.n)), ...(condicion?.punto ? [{ id: 'nuevo', n: <Plus className="size-4" strokeWidth={3} />, texto: 'New finding', color: 'bg-warn-fg' }] : [])]
    : voz.delExamen.map((f, i) => filaDe(f, i + 1))

  /* En un portal: la pantalla de atrás queda inerte mientras tanto (ClinicalMode). */
  return createPortal(
    <div ref={raiz} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Voice mode" className="fixed inset-0 z-[70] flex flex-col bg-black outline-none">
      <div ref={setCaja} className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className={cn('absolute top-0 left-0 origin-top-left overflow-hidden text-ink', rx ? 'bg-black' : LIENZO_CHART)}
          style={{ width: W, height: H, transform: \`scale(\${k})\` }}
        >
          {rx ? <EscenaRx W={W} H={H} placa={voz.placa} puntos={puntos} e={e} />
            : e.examen === 'Vitals' ? <EscenaVitals H={H} s={e.mod as EstadoVitals} />
            : e.examen === 'ROS' || e.examen === 'Physical' ? <EscenaCondiciones key={e.examen} examen={e.examen} s={e.mod as EstadoCondiciones} findings={voz.findings} />
            : e.examen === 'Dental assessment' ? <EscenaDental W={W} H={H} />
            : e.examen === 'Periodontal' ? <EscenaPerio W={W} H={H} s={e.mod as EstadoPerio} />
            : <EscenaChart W={W} H={H} examen={e.examen as 'Intraoral' | 'Extraoral'} regiones={voz.regiones} e={e} activas={activas} onRegion={voz.alternarRegion} />}

          <div className={cn(PANEL, 'absolute top-10 left-12 flex h-12 items-center gap-3 px-[18px] text-[18px] whitespace-nowrap')}>
            <Mic className="size-[18px] text-dash-blue" aria-hidden />
            <span className="font-semibold text-dash-blue">Voice mode</span>
            <span className="h-5 w-px bg-line" />
            <span className="font-semibold">{paciente}</span>
            <span className="text-ink-medium">{rx ? \`Radiographic · \${estudio.fecha} · Image \${e.placa + 1} of \${estudio.placas.length}\` : e.examen}</span>
          </div>
          <div className="absolute top-10 right-12 flex gap-3 text-[18px] whitespace-nowrap">
            {voz.info && <p className={cn(PANEL, 'flex h-12 max-w-[520px] items-center px-[18px] text-ink-medium')}><span className="truncate">{voz.info}</span></p>}
            {voz.conLista && <p className={cn(PANEL, 'flex h-12 items-center px-[18px] text-ink-medium')}>Findings · {voz.delExamen.length} · say “{e.verFindings ? 'Hide findings' : 'Show findings'}”</p>}
            <button type="button" onClick={() => onSalir(e.examen)} className={cn(PANEL, 'focus-visible:outline-dash-blue flex h-12 items-center gap-2 px-[18px] text-ink-medium hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2')}>
              <X className="size-[18px]" aria-hidden /> Say “Exit voice mode”
            </button>
          </div>

          {(rx || e.verFindings) && <ListaFindings filas={filas} sel={e.sel} alto={H - 104 - ALTO_DOCK - 40} />}

          {elegido && (
            <div className={cn(PANEL, ENTRA, 'absolute top-[104px] left-12 flex w-[320px] flex-col gap-2 p-5')}>
              <div className="flex items-center gap-2.5">
                <Numero n={elegido.n} className={cn('size-9 text-[16px] text-white', STATUS_STYLE[elegido.finding.status].dot)} />
                <Pill tone={TONO_ESTADO[elegido.finding.status]} className="px-3 py-1 text-[16px]">{elegido.finding.status}</Pill>
              </div>
              <p className="text-[26px] leading-tight font-bold">{elegido.finding.area}</p>
              <p className="text-[18px] leading-snug text-ink-medium">{mayuscula(elegido.finding.condition)}</p>
              <p className="text-[16px] text-ink-medium">Updated {elegido.finding.date}</p>
            </div>
          )}

          <div className="absolute bottom-10 left-1/2 flex w-[960px] -translate-x-1/2 flex-col gap-3">
            {condicion?.opciones && (
              <ol className={cn('flex gap-2.5', ENTRA)}>
                {condicion.opciones.map((o, i) => (
                  <li key={o} className={cn(PANEL, 'flex h-14 min-w-0 flex-1 items-center gap-3 pr-4 pl-3')}>
                    <Numero n={i + 1} className="size-8 rounded-[10px] bg-dash-blue text-[18px] text-white" />
                    <span className="text-[20px] leading-tight font-semibold">{o}</span>
                  </li>
                ))}
              </ol>
            )}
            {condicion && <TiraCondicion fl={condicion} area={condicion.area ? voz.areaDe(condicion.area) : (condicion.regiones ?? []).join(', ')} />}
            <div className={cn(PANEL, 'flex min-h-[76px] items-center gap-[18px] py-3 pr-7 pl-3')}>
              <span className="relative flex size-[52px] shrink-0 items-center justify-center">
                {(tono === 'listen' || tono === 'hear') && <span className="absolute inset-0 rounded-full bg-dash-blue-glow opacity-60 motion-safe:animate-ping" />}
                <span className={cn('relative flex size-full items-center justify-center rounded-full text-white transition-colors', COLOR_TONO[tono].orbe)}>
                  {oyendo
                    ? <span className="flex h-6 items-center gap-[3px]">{[0, -0.2, -0.45, -0.1].map((d) => <span key={d} style={{ animationDelay: \`\${d}s\` }} className="h-6 w-1 rounded-sm bg-white motion-safe:animate-[voz-barra_.7s_ease-in-out_infinite]" />)}</span>
                    : <Mic className="size-6" aria-hidden />}
                </span>
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <p className={cn('text-[28px] leading-tight font-semibold', sinDecir && 'text-ink-medium')}>
                  {sinDecir ? (e.pausado ? 'Paused · say “Start listening” to resume' : 'Listening…') : dicho.texto.slice(0, dicho.n)}
                  {oyendo && <span className="ml-1 inline-block h-[26px] w-[3px] translate-y-[3px] bg-dash-blue-glow motion-safe:animate-pulse" />}
                </p>
                {!oyendo && e.respuesta && (
                  <div className="flex flex-wrap items-center gap-2 text-[18px]">
                    <span role="status" className={cn('mr-1.5 font-semibold', COLOR_TONO[tono].texto)}>{e.respuesta}</span>
                    {voz.tips.slice(0, e.respuesta.length > 45 ? 2 : e.respuesta.length > 30 ? 3 : 4).map((t) => <span key={t} className="flex h-[34px] items-center rounded-lg bg-surface-muted px-3 font-medium whitespace-nowrap text-ink-soft">“{t}”</span>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* La voz, simulada: no es parte de la pantalla del TV (clinical-mode.md, 2026-12-12). */}
      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-muted px-3 py-2 sm:px-4">
        <p className="text-[12px] font-semibold text-ink-soft">Simulated voice <span className="font-normal text-ink-muted max-lg:hidden">· prototype controls, not part of the TV screen</span></p>
        <form onSubmit={enviar} className="flex min-w-[200px] flex-1 items-center gap-2">
          <Input value={escrito} onChange={(ev) => setEscrito(ev.target.value)} placeholder="Type what you would say" aria-label="Type what you would say" className="h-8 bg-surface" />
          <Button type="submit" variant="secondary" size="md" disabled={oyendo || !escrito.trim()}>Say</Button>
        </form>
        {!conEncuentro && <Button variant="secondary" size="md" onClick={() => setEstadoEncuentro('enCurso')}>Start encounter</Button>}
        <Button size="md" disabled={oyendo} onClick={() => { hablar(proxima); if (!e.pausado) setPaso((p) => p + 1) }}>Next: “{proxima}”</Button>
      </div>
    </div>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};