import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LIENZO_CHART, ROTULO_DATO, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Globo } from '@/components/ui/globo'
import { Pill } from '@/components/ui/pill'
import { Fecha } from '@/components/ui/fecha'
import { Insignia } from '@/components/ui/step-indicator'
import cabezas from '@/assets/extraoral-heads.png'
import boca from '@/assets/intraoral-mouth.png'
import { ASPECTO, PinRx, Placa, type PuntoRx } from '../RadiographyViewer'
import { RegionDiagram } from '../dental/RegionDiagram'
import { FORMAS_EXTRAORAL } from '../dental/ExtraOralDiagram'
import { FORMAS_INTRAORAL } from '../dental/IntraOralDiagram'
import { TONO_ESTADO } from '../dental/DatosHallazgo'
import type { Finding } from '../dental/data'
import { textoDescriptores } from '../dental/DescriptorFields'
import { COLUMNAS, FILAS, type ExamenVoz, type RegionVoz } from './comandos'
import { mayuscula } from './modulos'
import { ALTO_DOCK, ARRIBA, BOLA, CAJA, ENTRA, ESCALA_TV, Numero, PILDORA, TRAMO } from './piezas'
import { useMicrofono, type EstadoMic } from './useMicrofono'
import { useVoz, type EstadoVoz, type NuevaCondicion, type PuntoVoz, type TonoVoz } from './useVoz'
import { EscenaVitals, type EstadoVitals } from './vozVitals'
import { EscenaCondiciones, type EstadoCondiciones } from './vozCondiciones'
import { EscenaDental } from './vozDental'
import { EscenaPerio, type EstadoPerio } from './vozPerio'

/* Modo voz de Clinical Mode para un TV: la placa o el gráfico ocupan la pantalla y los controles flotan encima, chicos
   (propuesta A, Julián 2026-12-12). La pantalla se dibuja a 1920×1080 y se escala al visor. Escucha por el
   micrófono del navegador (useMicrofono). Ver design-reference/figma/modulos/clinical-mode.md (2026-12-12). */

const PIN_BOLA = 'size-7 shrink-0 text-[12px] shadow-none ring-0'
const AL_TV = { zoom: ESCALA_TV }
/* Por qué no escucha, dicho en el dock (clinical-mode.md, 2026-12-13, micrófono que no arranca). */
const SIN_MIC: Record<Exclude<EstadoMic, 'oyendo'>, string> = {
  esperando: 'Microphone is off · allow it when the browser asks',
  bloqueado: 'Microphone blocked · allow it in the browser',
  apagado: 'Dictation is off · turn it on in the device settings',
  sinMicrofono: 'No microphone found · connect one',
  sinRed: 'Can’t reach the speech service · retrying',
  soloSafari: 'Voice doesn’t work in this browser · open the page in Safari',
  sinSoporte: 'Voice isn’t available in this browser · open the page in Chrome or Safari',
}
const COLOR_TONO: Record<TonoVoz | 'hear', { orbe: string; texto: string }> = {
  idle: { orbe: 'bg-ink-faint', texto: 'text-ink-medium' },
  listen: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  hear: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  ok: { orbe: 'bg-dash-ok-fg', texto: 'text-dash-ok-fg' },
  warn: { orbe: 'bg-warn-fg', texto: 'text-warn-fg' },
}
/* "You can say" era el rótulo de las sugerencias: sin ellas, no se muestra. */
const SIN_RESPUESTA = 'You can say'

/** La onda del dictado: una línea de puntos que se vuelve barras mientras se oye. */
function Onda({ viva }: { viva: boolean }) {
  return (
    <span aria-hidden className="flex h-6 min-w-8 flex-1 items-center gap-1.5 overflow-hidden">
      {Array.from({ length: 80 }, (_, i) => (
        <span
          key={i} style={viva ? { height: 6 + ((i * 53) % 18), animationDelay: \`\${-((i * 37) % 70) / 100}s\` } : undefined}
          className={cn('w-0.5 shrink-0 rounded-full', viva ? 'bg-dash-blue motion-safe:animate-[voz-barra_.7s_ease-in-out_infinite]' : 'h-0.5 bg-ink-faint')}
        />
      ))}
    </span>
  )
}

/* El trazo que recorre la barra mientras escucha: en degradé, del celeste del botón Clinical Mode (tonal) al azul de la
   app, y detrás su resplandor (clinical-mode.md, 2026-12-13, trazo en degradé). */
const CAPAS = 30, LARGO = 50, COLA = 30, PUNTA = 14
function Trazo({ resplandor }: { resplandor?: boolean }) {
  return (
    <svg aria-hidden className={cn('pointer-events-none absolute inset-0 size-full overflow-visible motion-reduce:hidden', resplandor && 'blur-[7px]')}>
      {/* Capas una dentro de otra, cada una más corta y más azul: se desvanece en las dos puntas, sin cortes. */}
      {Array.from({ length: CAPAS }, (_, i) => {
        const t = i / (CAPAS - 1), atras = COLA * t, largo = LARGO - atras - PUNTA * t
        const color = t < 0.5
          ? \`color-mix(in srgb, var(--color-dash-blue-glow) \${Math.round(t * 200)}%, var(--color-info-line))\`
          : \`color-mix(in srgb, var(--color-dash-blue) \${Math.round((t - 0.5) * 200)}%, var(--color-dash-blue-glow))\`
        return (
          <rect
            key={i} fill="none" pathLength={100} stroke={color} strokeOpacity={0.12} strokeWidth={resplandor ? 8 : 2.5}
            strokeDasharray={\`\${largo} \${100 - largo}\`}
            style={{ x: 1, y: 1, width: 'calc(100% - 2px)', height: 'calc(100% - 2px)', rx: 27, '--voz-d0': \`\${-atras}px\` } as CSSProperties}
            className="animate-[voz-borde_2.8s_linear_infinite]"
          />
        )
      })}
    </svg>
  )
}

const DIAGRAMAS = {
  Intraoral: { titulo: 'Intra oral diagram', imagen: boca, ancho: 3831, alto: 1900, vb: [200, 60, 3380, 1840], formas: FORMAS_INTRAORAL },
  Extraoral: { titulo: 'Extra oral diagram', imagen: cabezas, ancho: 4096, alto: 1283, vb: [100, 210, 3990, 880], formas: FORMAS_EXTRAORAL },
} as const

/* El detalle del punto elegido va hacia afuera de los dientes (arriba en el maxilar, abajo en la mandíbula) y, si pisa otro
   punto u otro detalle, a un costado (clinical-mode.md, 2026-12-14, detalle en los números y detalle sólo del elegido). */
const ETIQUETA = { w: 224 * ESCALA_TV, h: 110 * ESCALA_TV, r: 16 * ESCALA_TV }
const LADO = {
  arriba: 'bottom-full left-1/2 mb-1.5 -translate-x-1/2', abajo: 'top-full left-1/2 mt-1.5 -translate-x-1/2',
  izq: 'top-1/2 right-full mr-1.5 -translate-y-1/2', der: 'top-1/2 left-full ml-1.5 -translate-y-1/2',
}
type Lado = keyof typeof LADO
type Rect = [number, number, number, number]
function ladosDe(puntos: PuntoVoz[], pw: number, ph: number) {
  const { w, h, r } = ETIQUETA, d = r + 8
  const caja = (x: number, y: number, l: Lado): Rect => l === 'arriba' ? [x - w / 2, y - d - h, w, h] : l === 'abajo' ? [x - w / 2, y + d, w, h] : l === 'izq' ? [x - d - w, y - h / 2, w, h] : [x + d, y - h / 2, w, h]
  const pisa = (a: Rect, b: Rect) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]
  const en = (p: PuntoVoz) => [(p.x / 100) * pw, (p.y / 100) * ph] as const
  const pines = puntos.map((p) => { const [x, y] = en(p); return { id: p.id, c: [x - r, y - r, r * 2, r * 2] as Rect } })
  const puestas: Rect[] = [], lados: Record<string, Lado> = {}
  for (const p of puntos) {
    const [x, y] = en(p)
    const orden: Lado[] = p.y < 50 ? ['arriba', 'der', 'izq', 'abajo'] : ['abajo', 'izq', 'der', 'arriba']
    const lado = orden.find((l) => {
      const c = caja(x, y, l)
      return c[0] >= 0 && c[1] >= 0 && c[0] + w <= pw && c[1] + h <= ph && !pines.some((o) => o.id !== p.id && pisa(c, o.c)) && !puestas.some((o) => pisa(c, o))
    }) ?? orden[0]!
    lados[p.id] = lado
    puestas.push(caja(x, y, lado))
  }
  return lados
}

/** Todo lo de un finding, junto a su número: lo mismo que su card en la app (estado, fecha, lugar, condición y descriptores). */
function DetalleFinding({ f, className }: { f: Finding; className: string }) {
  return (
    <span data-voz-detalle className={cn(CAJA, ENTRA, 'pointer-events-none absolute flex w-max max-w-56 flex-col gap-1.5 rounded-2xl p-2.5 text-[12px] leading-tight', className)}>
      <span className="flex items-center gap-2"><Pill tone={TONO_ESTADO[f.status]} size="sm">{f.status}</Pill><Fecha fecha={f.date} /></span>
      <b className="text-[14px] font-semibold">{f.area || mayuscula(f.condition)}</b>
      {f.area && <span>Condition: <span className="text-ink-medium">{mayuscula(f.condition)}</span></span>}
      {f.descriptor && <span>Descriptors: <span className="text-ink-medium">{f.descriptor}</span></span>}
    </span>
  )
}

function EscenaRx({ W, H, placa, puntos, e }: { W: number; H: number; placa: string; puntos: PuntoVoz[]; e: EstadoVoz }) {
  const fl = e.flujo
  /* La placa ocupa toda la pantalla, entera y sin recortar; sólo al marcar un punto se achica para que la grilla quede
     toda por arriba del dock (clinical-mode.md, 2026-12-13, Radiographic a pantalla completa). */
  const alto = fl?.tipo === 'celda' || fl?.tipo === 'sub' ? H - ALTO_DOCK : H
  const ph = Math.min(alto, W / ASPECTO), pw = ph * ASPECTO
  const px = (W - pw) / 2, py = (alto - ph) / 2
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
  const nuevo = fl?.tipo === 'condicion' ? fl.punto : undefined
  /* Al inicio, todos los números y nada más; con un finding elegido quedan sólo los de su diente, con el detalle
     completo (clinical-mode.md, 2026-12-14, detalle sólo del elegido). */
  const elegido = fl ? undefined : puntos.find((p) => p.id === e.sel)
  const visibles = elegido ? puntos.filter((p) => p.finding.area === elegido.finding.area) : puntos
  const lados = elegido ? ladosDe(visibles, pw, ph) : null
  return (
    <>
    {/* Detrás, la misma placa desenfocada: si el visor no es 16:9 no queda blanco a los costados (clinical-mode.md, 2026-12-14). */}
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-black"><div className="absolute -inset-24 opacity-70 blur-3xl"><Placa id={placa} /></div></div>
    <div className="absolute transition-[transform,left,top,width,height] duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)]" style={{ left: px, top: py, width: pw, height: ph, transform }}>
      <div className="absolute inset-0 overflow-hidden rounded-lg bg-black shadow-panel">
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
      </div>
      {fl?.tipo !== 'celda' && visibles.map((p) => (
        <span key={p.id} style={en(p.x, p.y)} className="absolute transition-transform duration-[600ms]">
          <span className="relative block" style={AL_TV}>
            <PinRx punto={p} activo={p.id === e.sel} />
            {lados && <DetalleFinding f={p.finding} className={LADO[lados[p.id]!]} />}
          </span>
        </span>
      ))}
      {nuevo && <span style={en(nuevo.x, nuevo.y)} className="absolute"><span className="block" style={AL_TV}><PinRx punto={{ id: 'nuevo', n: 0, ...nuevo }} /></span></span>}
    </div>
    </>
  )
}

/* Lo que ocupa la columna de la izquierda y la lista de la derecha, en la pantalla de 1920. */
const COLUMNA = 31 + 256 * ESCALA_TV + 28, LISTA = 31 + 224 * ESCALA_TV + 28
const GLOBO = { pend: 'bg-warn-fg', act: 'bg-region-active text-black', no: 'bg-surface text-ink' }
type EstadoRegion = keyof typeof GLOBO

/* El gráfico de regiones con su número encima; los nombres van en la columna de la izquierda (ListaRegiones). */
function EscenaChart({ W, H, examen, regiones, e, activas, estado, onRegion }: {
  W: number; H: number; examen: 'Intraoral' | 'Extraoral'; regiones: RegionVoz[]; e: EstadoVoz; activas: string[]; estado: (r: string) => EstadoRegion; onRegion: (r: string) => void
}) {
  const d = DIAGRAMAS[examen]
  const [x0, y0, vw, vh] = d.vb
  const der = e.verFindings ? LISTA : 64
  const alto = H - ARRIBA - ALTO_DOCK - 16, ancho = Math.min(W - COLUMNA - der, alto * (vw / vh))
  return (
    <div className="absolute flex items-center justify-center" style={{ left: COLUMNA, right: der, top: ARRIBA, height: alto }}>
      <div className="relative" style={{ width: ancho }}>
        <RegionDiagram<string>
          titulo={d.titulo} imagen={d.imagen} ancho={d.ancho} alto={d.alto} viewBox={d.vb.join(' ')}
          formas={[...d.formas]} pending={e.regiones} active={activas} onToggle={onRegion}
        />
        {regiones.flatMap((r) => r.centros.map(([x, y], i) => (
          <span key={\`\${r.n}-\${i}\`} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: \`\${((x - x0) / vw) * 100}%\`, top: \`\${((y - y0) / vh) * 100}%\` }}>
            <Numero n={r.n} style={AL_TV} className={GLOBO[estado(r.nombre)]} />
          </span>
        )))}
      </div>
    </div>
  )
}

/** Las regiones del gráfico, numeradas: el número se dice igual que el nombre. */
function ListaRegiones({ regiones, estado }: { regiones: RegionVoz[]; estado: (r: string) => EstadoRegion }) {
  return (
    <ul aria-label="Regions" className={cn(CAJA, 'flex min-h-0 w-64 flex-col gap-0.5 overflow-y-auto p-1.5')}>
      {regiones.map((r) => {
        const es = estado(r.nombre)
        return (
          <li key={r.n} aria-current={es === 'pend' || undefined} className={cn('flex shrink-0 items-center gap-2.5 rounded-full p-1 pr-3', es === 'pend' && TARJETA_SELECCIONADA)}>
            <Numero n={r.n} className={cn('size-7 text-[12px] shadow-none ring-0', es === 'no' ? 'bg-surface-muted text-ink' : GLOBO[es])} />
            <span className="truncate text-[13px] font-medium">{r.nombre}</span>
          </li>
        )
      })}
    </ul>
  )
}

/* New Condition en la columna: los pasos del drawer (Area · Condition · Descriptors), cuál está escuchando y, si hay
   varias condiciones parecidas, las opciones numeradas. */
function PasosCondicion({ fl, area }: { fl: NuevaCondicion; area: string }) {
  const activo = !area ? 0 : !fl.condicion ? 1 : 2
  const escucha = fl.opciones ? 'Say a number' : 'Listening…'
  const pasos = [['Area', area], ['Condition', fl.condicion ?? ''], ['Descriptors (optional)', textoDescriptores(fl.descriptors)]] as const
  return (
    <div className={cn(CAJA, ENTRA, 'flex w-64 shrink-0 flex-col gap-2.5 p-1.5 pb-3')}>
      <p className={cn(TRAMO, 'self-start text-[13px] font-semibold text-ink')}>New Condition</p>
      {pasos.map(([rotulo, valor], i) => (
        <div key={rotulo} aria-current={i === activo ? 'step' : undefined} className="flex min-w-0 items-center gap-2.5 px-2">
          <Insignia estado={i < activo ? 'complete' : i === activo ? 'active' : 'pending'} numero={i + 1} label="" />
          <div className="flex min-w-0 flex-col">
            <span className={ROTULO_DATO}>{rotulo}</span>
            <span className={cn('line-clamp-2 text-[13px] leading-tight font-medium', !valor && (i === activo ? 'text-dash-blue' : 'text-ink-faint'))}>{valor || (i === activo ? escucha : '—')}</span>
          </div>
        </div>
      ))}
      {fl.opciones && (
        <ol className="flex flex-col gap-1">
          {fl.opciones.map((o, i) => (
            <li key={o} className="flex h-9 items-center gap-2.5 rounded-full bg-surface-muted p-1 pr-3 text-[13px] font-medium">
              <b className={cn(BOLA, 'size-7 bg-ink text-[12px] text-surface')}>{i + 1}</b><span className="truncate">{o}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

/** Findings numerados en una columna: los de la placa o, en un gráfico, los del examen. */
function ListaFindings({ filas, sel }: { filas: { punto: PuntoRx; texto: string; detalle?: string }[]; sel: string | null }) {
  return (
    <aside aria-label="Findings" className={cn(CAJA, 'flex min-h-0 flex-col gap-1 p-1.5')}>
      <p className="flex items-center gap-1 px-2.5 pt-1.5 pb-1 text-[13px] font-semibold">Findings <Globo n={filas.filter((f) => f.punto.finding).length} texto={['finding', 'findings']} /></p>
      <ul className="flex min-h-0 flex-col gap-0.5 overflow-y-auto">
        {filas.map((f) => (
          <li key={f.punto.id} aria-current={f.punto.id === sel || undefined} className={cn('flex shrink-0 items-center gap-2.5 rounded-[18px] p-1 pr-3', f.punto.id === sel && TARJETA_SELECCIONADA)}>
            <PinRx punto={f.punto} enLista className={PIN_BOLA} />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[13px] font-medium">{f.texto}</span>
              {f.detalle && <span className="line-clamp-2 text-[11px] text-ink-medium">{f.detalle}</span>}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

/* Sólo con ?voicelog: lo oído, con sus otras versiones, y lo entendido quedan en el navegador para ajustar el
   reconocimiento con una voz real (clinical-mode.md, 2026-12-14, reconocimiento por sonido). */
function registrarOido(fila: { oido: string[]; entendido: string; examen: string; paso: string }) {
  try { localStorage.setItem('voz-log', JSON.stringify([...JSON.parse(localStorage.getItem('voz-log') ?? '[]'), fila].slice(-500))) } catch { /* sin almacenamiento */ }
}

export function ModoVoz({ examen, paciente, escrito = false, registro = false, onSalir }: { examen: ExamenVoz; paciente: string; escrito?: boolean; registro?: boolean; onSalir: (examen: ExamenVoz) => void }) {
  const voz = useVoz(examen, onSalir)
  const { e, puntos, estudio } = voz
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

  /* Lo que el micrófono va oyendo se ve en vivo; entera, cada frase se ejecuta. Si no era una orden, no queda escrita. */
  const [dicho, setDicho] = useState({ texto: '', vivo: false })
  const oyendo = dicho.vivo
  const paso = e.flujo ? (e.flujo.tipo === 'condicion' ? (e.flujo.punto && !e.flujo.area ? 'area' : e.flujo.condicion ? 'descriptor' : 'condicion') : e.flujo.tipo) : ''
  const ahora = useRef({ decir: voz.decir, pausado: e.pausado, examen: e.examen, paso })
  ahora.current = { decir: voz.decir, pausado: e.pausado, examen: e.examen, paso }
  const alOir = (texto: string, entera: boolean, otras: string[] = []) => {
    if (!entera) { if (!ahora.current.pausado) setDicho({ texto, vivo: true }); return false }
    const { examen, paso } = ahora.current, entendido = ahora.current.decir(texto, otras)
    if (registro) registrarOido({ oido: [texto, ...otras], entendido, examen, paso })
    setDicho({ texto: entendido, vivo: false })
    return !!entendido
  }
  const { estado: mic, prender } = useMicrofono(!escrito, alOir)
  const sinMic = !escrito && mic !== 'oyendo'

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

  const [tipeado, setTipeado] = useState('')
  const enviar = (ev: FormEvent) => { ev.preventDefault(); if (tipeado.trim()) alOir(tipeado.trim(), true); setTipeado('') }

  const tono = oyendo ? 'hear' : sinMic ? 'warn' : e.tono
  /* Pausado, o todavía sin nada dicho: la barra dice en qué está el micrófono. */
  const sinDecir = !oyendo && (e.pausado || sinMic || !dicho.texto)
  const escucha = !e.pausado && !sinMic
  const fl = e.flujo
  const condicion = fl?.tipo === 'condicion' ? fl : (e.mod as { flujo?: NuevaCondicion | null } | undefined)?.flujo ?? null
  const activas = voz.delExamen.filter((f) => ['Active', 'Monitoring', 'In treatment'].includes(f.status)).flatMap((f) => f.area.split(', '))
  const estadoRegion = (r: string): EstadoRegion => (e.regiones.includes(r) ? 'pend' : activas.includes(r) ? 'act' : 'no')
  const filaDe = (f: Finding, n: number, x = 0, y = 0) => ({ punto: { id: f.id, n, x, y, finding: f }, texto: f.area || mayuscula(f.condition), detalle: f.area ? mayuscula(f.condition) : undefined })
  const filas = rx
    ? [...puntos.map((p) => ({ ...filaDe(p.finding, p.n), punto: p })), ...(condicion?.punto ? [{ punto: { id: 'nuevo', n: 0, ...condicion.punto }, texto: 'New finding' }] : [])]
    : voz.delExamen.map((f, i) => filaDe(f, i + 1))

  /* En un portal: la pantalla de atrás queda inerte mientras tanto (ClinicalMode). */
  return createPortal(
    <div ref={raiz} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Voice mode" className="fixed inset-0 z-[70] flex flex-col bg-surface outline-none">
      <div ref={setCaja} className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className={cn('absolute top-0 left-0 origin-top-left overflow-hidden text-ink', LIENZO_CHART)}
          style={{ width: W, height: H, transform: \`scale(\${k})\` }}
        >
          {rx ? <EscenaRx W={W} H={H} placa={voz.placa} puntos={puntos} e={e} />
            : e.examen === 'Vitals' ? <EscenaVitals H={H} s={e.mod as EstadoVitals} />
            : e.examen === 'ROS' || e.examen === 'Physical' ? <EscenaCondiciones key={e.examen} examen={e.examen} s={e.mod as EstadoCondiciones} findings={voz.findings} />
            : e.examen === 'Dental assessment' ? <EscenaDental W={W} H={H} />
            : e.examen === 'Periodontal' ? <EscenaPerio W={W} H={H} s={e.mod as EstadoPerio} />
            : <EscenaChart W={W} H={H} examen={e.examen as 'Intraoral' | 'Extraoral'} regiones={voz.regiones} e={e} activas={activas} estado={estadoRegion} onRegion={voz.alternarRegion} />}

          {/* Los controles: la información a la izquierda, los findings a la derecha y abajo sólo la barra
              (clinical-mode.md, 2026-12-14, información a la izquierda). */}
          <div className="pointer-events-none absolute inset-0 flex flex-col gap-2 p-6" style={AL_TV}>
            <div className="flex min-h-0 flex-1 items-start justify-between gap-2">
              <div className="flex min-h-0 min-w-0 flex-col items-start gap-2 self-stretch">
                <div className={cn(PILDORA, 'shrink-0')}>
                  {/* La salida, con el ícono de Exit Clinical Mode (clinical-mode.md, 2026-12-14, ícono de salida). */}
                  <Button variant="secondary" size="lg" iconOnly aria-label="Exit voice mode" onClick={() => onSalir(e.examen)} className="pointer-events-auto rounded-full border-0 bg-surface-muted"><ChevronLeft aria-hidden /></Button>
                  <span className="font-semibold">{paciente}</span>
                  <span className={TRAMO}>{rx ? \`Radiographic · \${estudio.fecha} · Image \${e.placa + 1} of \${estudio.placas.length}\${estudio.placas[e.placa]?.clase ? \` · \${estudio.placas[e.placa]!.clase}\` : ''}\` : e.examen}</span>
                </div>
                {(e.examen === 'Intraoral' || e.examen === 'Extraoral') && <ListaRegiones regiones={voz.regiones} estado={estadoRegion} />}
                {condicion && <PasosCondicion fl={condicion} area={condicion.area ? voz.areaDe(condicion.area) : (condicion.regiones ?? []).join(', ')} />}
              </div>
              <div className="flex min-h-0 gap-2 self-stretch">
                {voz.info && <p className={cn(PILDORA, 'max-w-[360px] px-4 text-ink-medium')}><span className="truncate">{voz.info}</span></p>}
                <div className="flex min-h-0 flex-col items-end gap-2">
                  {voz.conLista && <p className={cn(PILDORA, 'shrink-0 px-4 text-ink-medium')}>Findings · {voz.delExamen.length} · say “{e.verFindings ? 'Hide findings' : 'Show findings'}”</p>}
                  {(rx || e.verFindings) && <div className="flex min-h-0 w-56 flex-col"><ListaFindings filas={filas} sel={e.sel} /></div>}
                </div>
              </div>
            </div>

            {/* Con una respuesta larga la barra se ensancha para que entre entera (clinical-mode.md, 2026-12-14, video). */}
            {/* La barra de dictado: una línea, sin sugerencias; el borde corre mientras escucha (clinical-mode.md, 2026-12-13, barra de dictado). */}
            <div className={cn('relative mx-auto transition-[width]', sinMic || (!oyendo && (e.respuesta?.length ?? 0) > 40) ? 'w-[800px]' : 'w-[640px]')}>
              {escucha && <Trazo resplandor />}
              <div className={cn(CAJA, 'relative flex h-14 items-center gap-3 rounded-full pr-4 pl-1.5', escucha && 'motion-reduce:ring-2 motion-reduce:ring-dash-blue/40')}>
                <span className={cn(BOLA, 'size-11 text-white transition-colors', COLOR_TONO[tono].orbe)}><Mic className="size-5" aria-hidden /></span>
                <p data-voz-dicho className={cn('min-w-0 truncate text-lg leading-tight font-semibold', sinDecir && 'text-ink-medium')}>
                  {!sinDecir ? dicho.texto : e.pausado ? 'Paused · say “Start listening” to resume' : escucha ? 'Listening…' : SIN_MIC[mic as Exclude<EstadoMic, 'oyendo'>]}
                </p>
                {escucha ? <Onda viva={oyendo} /> : <span className="flex-1" />}
                {!oyendo && e.respuesta && e.respuesta !== SIN_RESPUESTA && (
                  <span role="status" className={cn('max-w-[72%] shrink-0 truncate text-[15px] font-semibold', COLOR_TONO[tono].texto)}>{e.respuesta}</span>
                )}
                {/* El navegador a veces sólo prende el micrófono desde un toque. */}
                {!escrito && (mic === 'esperando' || mic === 'bloqueado') && <Button className="pointer-events-auto shrink-0 rounded-full" onClick={prender}><Mic aria-hidden /> Turn on microphone</Button>}
              </div>
              {escucha && <Trazo />}
            </div>
          </div>
        </div>
      </div>

      {/* Sólo con ?typed, para las pruebas automáticas: lo dicho se escribe (clinical-mode.md, 2026-12-13). */}
      {escrito && (
        <form onSubmit={enviar} className="flex items-center gap-2 border-t border-line bg-surface-muted px-3 py-2">
          <Input value={tipeado} onChange={(ev) => setTipeado(ev.target.value)} placeholder="Type what you would say" aria-label="Type what you would say" className="h-8 bg-surface" />
          <Button type="submit" variant="secondary" size="md" disabled={!tipeado.trim()}>Say</Button>
        </form>
      )}
    </div>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};