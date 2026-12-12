import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  BLOCK_STYLE, BLOCKED, DIAS_CORTOS, START_HOUR, END_HOUR, HOUR_PX,
  inicioDeSemana, sumarDias, mismoDia, fmtExacta, type EventoConFecha,
} from './calendar-data'
import { TurnoCalendario } from './TurnoCalendario'
import { SELECCIONADO } from '@/lib/estilos'
import { ShowMore } from '@/components/ui/show-more'
import { useMedia } from '@/lib/media'

/* Las tres vistas de Scheduling sobre la misma agenda, como Google Calendar:
   Day es una columna, Week son siete y Month es la grilla del mes.
   El frame sólo dibuja la semanal; Day y Month son extensión propia y usan el
   mismo lenguaje visual (mismos colores de estado, misma barra de acento). */

export type Vista = 'Day' | 'Week' | 'Month'

const HORAS = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i)
const fmtHora = (h: number) =>
  \`\${String(h > 12 ? h - 12 : h).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`
/* Los turnos se sueltan en franjas de 15 minutos. */
const PASO = 0.25

type Props = {
  eventos: EventoConFecha[]
  fecha: Date
  onMover: (i: number, fecha: Date, start?: number) => void
  /** El rect, cuando el detalle se ancla a algo que no es un solo elemento (la fila de la lista del "+N"). */
  onAbrir: (e: EventoConFecha, el: HTMLElement | DOMRect) => void
  /** El turno con el detalle abierto: se marca en la grilla, o su "+N" si está escondido. */
  abierto?: EventoConFecha | null
}

/* Turnos que se pisan, lado a lado como Google Calendar: cada grupo de solapados se reparte en columnas (el primero que
   empieza va a la izquierda) y un turno se estira a la derecha mientras no choque con otro (scheduling.md, 2026-12-04). */
type Lugar = { col: number; cols: number; span: number; grupo: number }
export function lugaresSolapados(evs: { start: number; duration: number }[]): Lugar[] {
  const fin = (k: number) => evs[k]!.start + evs[k]!.duration
  const pisan = (a: number, b: number) => evs[a]!.start < fin(b) && evs[b]!.start < fin(a)
  const orden = evs.map((_, k) => k).sort((a, b) => evs[a]!.start - evs[b]!.start || fin(b) - fin(a))
  const lugares: Lugar[] = []
  let grupo: number[] = []
  let columnas: number[][] = []
  let finGrupo = -Infinity
  let nGrupo = 0
  const cerrar = () => {
    for (const k of grupo) {
      const col = lugares[k]!.col
      let span = 1
      while (col + span < columnas.length && !columnas[col + span]!.some((o) => pisan(k, o))) span++
      lugares[k] = { col, cols: columnas.length, span, grupo: nGrupo }
    }
    if (grupo.length) nGrupo++
    grupo = []; columnas = []
  }
  for (const k of orden) {
    if (evs[k]!.start >= finGrupo) cerrar()
    let col = columnas.findIndex((c) => fin(c[c.length - 1]!) <= evs[k]!.start)
    if (col < 0) { col = columnas.length; columnas.push([]) }
    columnas[col]!.push(k)
    lugares[k] = { col, cols: 0, span: 1, grupo: 0 }
    grupo.push(k)
    finGrupo = Math.max(finGrupo, fin(k))
  }
  cerrar()
  return lugares
}

/* "+N": los turnos que no entran, en una lista que se abre al tocarlo, como Google Calendar (scheduling.md, 2026-12-04). */
function MasTurnos({ turnos, titulo, onAbrir, abierto, className, style, children }: {
  turnos: EventoConFecha[]
  titulo: string
  onAbrir: Props['onAbrir']
  abierto?: Props['abierto']
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const [lista, setLista] = useState(false)
  const caja = useRef<HTMLDivElement>(null)
  const activo = !!abierto && turnos.includes(abierto)
  /* Con un turno de la lista abierto, la lista sigue a la vista: Escape y el clic afuera cierran primero el detalle. */
  const retener = (ev: Event) => { if (activo) ev.preventDefault() }
  return (
    <Popover open={lista} onOpenChange={setLista}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={\`\${turnos.length} more appointments, \${titulo}\`}
          onClick={(ev) => ev.stopPropagation()}
          aria-current={activo || undefined}
          className={cn('rounded-md text-[11px] font-semibold text-ink-soft transition-colors', activo ? cn(SELECCIONADO, 'z-10 shadow-md') : 'bg-surface-muted hover:bg-line-row', className)}
          style={style}
        >
          {children}
        </button>
      </PopoverTrigger>
      <PopoverContent ref={caja} aria-label={titulo} align="start" className="w-64 gap-2" onClick={(ev) => ev.stopPropagation()} onInteractOutside={retener} onEscapeKeyDown={retener}>
        <p className="px-1 text-xs font-semibold text-ink">{titulo}</p>
        <div className="flex max-h-72 flex-col gap-1 overflow-y-auto overscroll-contain">
          {turnos.map((e, k) => (
            <TurnoCalendario
              key={k}
              evento={e}
              forma="fila"
              seleccionado={e === abierto}
              /* El detalle sale al costado de la lista, a la altura de la fila (scheduling.md, 2026-12-05). */
              onClick={(ev) => {
                const l = caja.current!.getBoundingClientRect(), f = ev.currentTarget.getBoundingClientRect()
                onAbrir(e, new DOMRect(l.left, f.top, l.width, f.height))
              }}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

/* Lado a lado, cada turno mide por lo menos esto; el "+N" va a la derecha con su ancho fijo. */
const ANCHO_MIN = 60
const ANCHO_MAS = 28

/* ── Rejilla de horas, compartida por Day y Week ─────────────────────── */

export function ColumnaHoras() {
  return (
    /* Fija al deslizar la semana de costado en tablet: sin las horas no se sabe a qué fila mira (scheduling.md, 2026-12-11). */
    <div className="sticky left-0 z-20 w-[46px] shrink-0 bg-surface">
      {HORAS.map((h) => (
        <div key={h} style={{ height: HOUR_PX }} className="relative">
          <span className="absolute -top-2 right-2 text-[11px] text-ink">{fmtHora(h)}</span>
        </div>
      ))}
    </div>
  )
}

export function ColumnaDia({
  fecha, eventos, onMover, onAbrir, abierto, arrastrado, resaltada, onResaltar,
}: {
  fecha: Date
  eventos: EventoConFecha[]
  onMover: Props['onMover']
  onAbrir: Props['onAbrir']
  abierto?: Props['abierto']
  arrastrado: React.RefObject<number | null>
  resaltada: boolean
  onResaltar: (v: boolean) => void
}) {
  const huboArrastre = useRef(false)
  const caja = useRef<HTMLDivElement>(null)
  const [ancho, setAncho] = useState(0)
  useLayoutEffect(() => {
    const el = caja.current
    if (!el) return
    const medir = () => setAncho(el.clientWidth)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const propios = eventos
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => mismoDia(e.fecha, fecha))
  const lugares = lugaresSolapados(propios.map(({ e }) => e))
  /* Si un grupo no entra, se ven las primeras columnas y el resto va al "+N" del grupo. En una columna angosta (la semana
     en celular) no entra un turno al lado del "+N": el grupo entero va a una pila con la cantidad (scheduling.md, 2026-12-04). */
  const angosta = ancho > 0 && ancho < ANCHO_MIN + ANCHO_MAS + 10
  const entran = ancho ? Math.max(1, Math.floor((ancho - 8) / ANCHO_MIN)) : Infinity
  const conMas = ancho ? Math.max(1, Math.floor((ancho - 10 - ANCHO_MAS) / ANCHO_MIN)) : Infinity
  const visibles = (l: Lugar) => (angosta ? (l.cols > 1 ? 0 : 1) : l.cols > entran ? conMas : l.cols)
  const ocultos = new Map<number, EventoConFecha[]>()
  propios.forEach(({ e }, k) => {
    const l = lugares[k]!
    if (l.col >= visibles(l)) ocultos.set(l.grupo, [...(ocultos.get(l.grupo) ?? []), e])
  })
  /* Un "+N" por tramo de ocultos que se pisan, a su altura: con turnos encadenados el grupo puede ser el día entero. */
  const tramos = [...ocultos.values()].flatMap((lista) => {
    const res: EventoConFecha[][] = []
    let fin = -Infinity
    for (const t of [...lista].sort((a, b) => a.start - b.start)) {
      if (t.start >= fin) res.push([])
      res[res.length - 1]!.push(t)
      fin = Math.max(fin, t.start + t.duration)
    }
    return res
  })

  return (
    <div
      ref={caja}
      onDragOver={(ev) => { ev.preventDefault(); onResaltar(true) }}
      onDragLeave={() => onResaltar(false)}
      onDrop={(ev) => {
        ev.preventDefault()
        onResaltar(false)
        const i = arrastrado.current
        if (i === null) return
        const caja = ev.currentTarget.getBoundingClientRect()
        const bruto = START_HOUR + (ev.clientY - caja.top) / HOUR_PX
        onMover(i, fecha, Math.round(bruto / PASO) * PASO)
        arrastrado.current = null
      }}
      className={cn(
        'relative min-w-0 flex-1 border-l border-line-hair transition-colors',
        resaltada && 'bg-info-subtle',
      )}
    >
      {HORAS.map((h) => (
        <div key={h} style={{ height: HOUR_PX }} className="border-b border-line-hair" />
      ))}

      {BLOCKED.filter((b) => b.day === fecha.getDay()).map((b, i) => (
        <div
          key={i}
          className="absolute inset-x-0 bg-line-row"
          style={{ top: (b.start - START_HOUR) * HOUR_PX, height: b.duration * HOUR_PX }}
        />
      ))}

      {propios.map(({ e, i }, k) => {
        const l = lugares[k]!
        const cols = visibles(l)
        if (l.col >= cols) return null
        const { col } = l
        const span = Math.min(l.span, cols - col)
        const resto = ocultos.has(l.grupo) ? ANCHO_MAS + 2 : 0
        /* Cada lugar mide lo mismo: 2px de aire entre turnos y ninguno sobra al final. */
        const lugar = \`(100% - 6px - \${resto}px) / \${cols}\`
        return (
        <TurnoCalendario
          key={i}
          evento={e}
          forma="bloque"
          seleccionado={e === abierto}
          draggable
          onDragStart={(ev) => {
            arrastrado.current = i
            huboArrastre.current = true
            ev.dataTransfer.effectAllowed = 'move'
            ev.dataTransfer.setData('text/plain', e.patient)
          }}
          onDragEnd={() => { setTimeout(() => { huboArrastre.current = false }, 0) }}
          onClick={(ev) => {
            if (huboArrastre.current) return
            onAbrir(e, ev.currentTarget)
          }}
          className="absolute"
          style={{
            top: (e.start - START_HOUR) * HOUR_PX, height: e.duration * HOUR_PX,
            left: \`calc(4px + \${lugar} * \${col})\`,
            width: \`calc(\${lugar} * \${span} - 2px)\`,
          }}
        />
        )
      })}

      {tramos.map((turnos) => {
        const desde = Math.min(...turnos.map((t) => t.start))
        const hasta = Math.max(...turnos.map((t) => t.start + t.duration))
        return (
          <MasTurnos
            key={\`\${desde}-\${turnos.length}\`}
            turnos={turnos}
            titulo={\`\${fmtExacta(desde)} – \${fmtExacta(hasta)}\`}
            onAbrir={onAbrir}
            abierto={abierto}
            className={cn('absolute flex justify-center pt-1', angosta ? 'flex-col items-center gap-1 overflow-hidden' : 'items-start')}
            style={{
              top: (desde - START_HOUR) * HOUR_PX, height: (hasta - desde) * HOUR_PX,
              ...(angosta ? { left: 2, right: 2 } : { right: 4, width: ANCHO_MAS }),
            }}
          >
            {angosta ? (
              <>
                {turnos.length}
                <Puntos turnos={turnos.slice(0, 3)} tope={3} className="justify-center" />
              </>
            ) : \`+\${turnos.length}\`}
          </MasTurnos>
        )
      })}
    </div>
  )
}

export function Cabecera({ dias, hoy }: { dias: Date[]; hoy: Date }) {
  /* La semana entra entera en el celular, como Google Calendar: el día va centrado y más chico. */
  const semana = dias.length > 1
  return (
    <div className="flex border-b border-line-hair">
      <div className="sticky left-0 z-20 w-[46px] shrink-0 bg-surface" />
      {dias.map((d, i) => (
        <div key={i} className={cn('flex min-w-0 flex-1 flex-col gap-1 border-l border-line-hair px-3 py-3', semana && 'max-md:items-center max-md:px-0 max-md:py-2')}>
          <span className="text-[11px] font-semibold tracking-wide text-ink">
            {DIAS_CORTOS[d.getDay()]}
          </span>
          <span
            className={cn(
              'flex size-8 items-center justify-center rounded-full text-lg font-semibold',
              semana && 'max-md:size-7 max-md:text-sm',
              /* Texto del calendario en negro; azul sólo hoy (scheduling.md, 2026-11-20). */
              mismoDia(d, hoy) ? 'bg-dash-blue text-white' : 'text-ink',
            )}
          >
            {String(d.getDate()).padStart(2, '0')}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ── Day y Week ──────────────────────────────────────────────────────── */

export function VistaHoras({ dias, ...props }: Props & { dias: Date[] }) {
  const arrastrado = useRef<number | null>(null)
  const [destino, setDestino] = useState<number | null>(null)

  return (
    /* En celular la semana entra entera, sin scroll de costado, como Google Calendar; en tablet siete columnas piden un
       ancho mínimo y scroll propio. */
    <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
      <div className={dias.length > 1 ? 'md:min-w-[760px]' : 'min-w-0'}>
        <Cabecera dias={dias} hoy={props.fecha} />
        <div className="relative flex">
          <ColumnaHoras />
          {dias.map((d, i) => (
            <ColumnaDia
              key={i}
              fecha={d}
              eventos={props.eventos}
              onMover={props.onMover}
              onAbrir={props.onAbrir}
              abierto={props.abierto}
              arrastrado={arrastrado}
              resaltada={destino === i}
              onResaltar={(v) => setDestino(v ? i : null)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function VistaDia(props: Props) {
  const movil = useMedia('(max-width: 767px)')
  return movil ? <AgendaDia {...props} /> : <VistaHoras {...props} dias={[props.fecha]} />
}

/* Celular: el día es una lista por hora, con la misma fila de turno que el mes; cinco turnos a la par no se leen en
   columnas de 60 px (scheduling.md, 2026-12-12). Mover un turno, desde su detalle. */
function AgendaDia({ eventos, fecha, onAbrir, abierto }: Props) {
  const delDia = eventos.filter((e) => mismoDia(e.fecha, fecha)).sort((a, b) => a.start - b.start)
  const horas = [...new Set(delDia.map((e) => Math.floor(e.start)))]
  const bloqueos = BLOCKED.filter((b) => b.day === fecha.getDay())
  return (
    <div className="mt-4 rounded-lg border border-line bg-surface">
      <Cabecera dias={[fecha]} hoy={fecha} />
      {bloqueos.map((b, i) => (
        <p key={i} className="border-t border-line-hair bg-line-row px-3 py-2 text-[11px] font-semibold text-ink-muted">{fmtHora(b.start)} – {fmtHora(b.start + b.duration)}</p>
      ))}
      {delDia.length === 0 && <p className="border-t border-line-hair px-3 py-6 text-center text-xs text-ink-muted">No appointments on this day.</p>}
      {horas.map((h) => {
        const turnos = delDia.filter((e) => Math.floor(e.start) === h)
        return (
          <section key={h} aria-label={fmtHora(h)} className="flex gap-2 border-t border-line-hair py-3 pr-3 pl-2">
            <h2 className="sticky top-2 w-11 shrink-0 self-start pt-2 text-right text-[11px] font-semibold text-ink">{fmtHora(h)}</h2>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              {turnos.map((e) => (
                <TurnoCalendario key={eventos.indexOf(e)} evento={e} forma="fila" seleccionado={e === abierto} onClick={(ev) => { ev.stopPropagation(); onAbrir(e, ev.currentTarget) }} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function VistaSemana(props: Props) {
  const inicio = inicioDeSemana(props.fecha)
  return <VistaHoras {...props} dias={Array.from({ length: 7 }, (_, i) => sumarDias(inicio, i))} />
}

/* Un punto por turno, del color de su estado; pasado el tope, "+N" (el mes en celular y la pila de la semana). */
function Puntos({ turnos, tope, className }: { turnos: EventoConFecha[]; tope: number; className?: string }) {
  const sobran = turnos.length > tope ? turnos.length - tope + 1 : 0
  return (
    <span aria-hidden className={cn('flex flex-wrap items-center gap-1', className)}>
      {turnos.slice(0, sobran ? tope - 1 : tope).map((e, k) => (
        <span key={k} className="size-1.5 rounded-full" style={{ backgroundColor: BLOCK_STYLE[e.state].bar }} />
      ))}
      {sobran > 0 && <span className="text-[9px] leading-none font-semibold text-ink-soft">+{sobran}</span>}
    </span>
  )
}

/* ── Month ───────────────────────────────────────────────────────────── */

/* Renglones por celda; con más, el último es "+N more" y abre el día entero, como Google Calendar. */
const TOPE_MES = 3

export function VistaMes({ eventos, fecha, onMover, onAbrir, abierto }: Props) {
  const arrastrado = useRef<number | null>(null)
  const [destino, setDestino] = useState<string | null>(null)
  /* En celular la celda sólo muestra puntos; tocar el día abre su lista
     debajo de la grilla, que es donde se leen los turnos. */
  const [diaAbierto, setDiaAbierto] = useState<Date | null>(null)
  const delDia = diaAbierto
    ? eventos.map((e, j) => ({ e, j })).filter(({ e }) => mismoDia(e.fecha, diaAbierto))
    : []
  const primero = new Date(fecha.getFullYear(), fecha.getMonth(), 1)
  const inicio = inicioDeSemana(primero)
  const celdas = Array.from({ length: 42 }, (_, i) => sumarDias(inicio, i))
  const hoy = new Date()

  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
      {/* En celular el mes entra completo: las celdas muestran un punto por
          turno en vez del chip con nombre, como hace Google Calendar. */}
      <div className="md:min-w-[636px]">
        <div className="grid grid-cols-7 border-b border-line-hair">
          {DIAS_CORTOS.map((d) => (
            <span key={d} className="px-1.5 py-2 text-center text-[10px] font-semibold tracking-wide text-ink md:px-3 md:text-left md:text-[11px]">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {celdas.map((d, i) => {
            const fuera = d.getMonth() !== fecha.getMonth()
            const clave = d.toDateString()
            const propios = eventos.map((e, j) => ({ e, j })).filter(({ e }) => mismoDia(e.fecha, d))
            return (
              <div
                key={i}
                onDragOver={(ev) => { ev.preventDefault(); setDestino(clave) }}
                onDragLeave={() => setDestino((x) => (x === clave ? null : x))}
                onDrop={(ev) => {
                  ev.preventDefault()
                  setDestino(null)
                  if (arrastrado.current === null) return
                  /* En mes se cambia el día y se respeta la hora. */
                  onMover(arrastrado.current, d)
                  arrastrado.current = null
                }}
                onClick={() => setDiaAbierto((x) => (x && mismoDia(x, d) ? null : d))}
                className={cn(
                  'flex min-h-[68px] flex-col gap-1 border-r border-b border-line-hair p-1 transition-colors md:min-h-[104px] md:p-1.5',
                  i % 7 === 6 && 'border-r-0',
                  fuera && 'bg-surface-subtle',
                  destino === clave && 'bg-info-subtle',
                  diaAbierto && mismoDia(diaAbierto, d) && 'bg-info-bg md:bg-transparent',
                  propios.length > 0 && 'cursor-pointer md:cursor-default',
                )}
              >
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center self-start rounded-full text-[11px] font-semibold md:text-[12px]',
                    mismoDia(d, hoy) ? 'bg-dash-blue text-white' : fuera ? 'text-ink-muted' : 'text-ink',
                  )}
                >
                  {d.getDate()}
                </span>

                {/* Puntos en celular, con tope y "+N" para que la celda no se estire; el detalle va en la lista de abajo. */}
                {propios.length > 0 && (
                  <Puntos turnos={propios.map(({ e }) => e)} tope={4} className="px-0.5 md:hidden" />
                )}

                <span className="hidden flex-col gap-1 md:flex">
                {propios.slice(0, propios.length > TOPE_MES ? TOPE_MES - 1 : TOPE_MES).map(({ e, j }) => (
                  <TurnoCalendario
                    key={j}
                    evento={e}
                    forma="chip"
                    draggable
                    onDragStart={(ev) => {
                      arrastrado.current = j
                      ev.dataTransfer.effectAllowed = 'move'
                      ev.dataTransfer.setData('text/plain', e.patient)
                    }}
                    seleccionado={e === abierto}
                    onClick={(ev) => onAbrir(e, ev.currentTarget)}
                  />
                ))}
                {propios.length > TOPE_MES && (
                  <MasTurnos
                    turnos={propios.map(({ e }) => e)}
                    titulo={d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    onAbrir={onAbrir}
                    abierto={abierto}
                    className="h-[22px] px-1.5 text-left text-[10px] pointer-coarse:h-8"
                  >
                    +{propios.length - TOPE_MES + 1} more
                  </MasTurnos>
                )}
                </span>
              </div>
            )
          })}
        </div>

        {/* Lista del día elegido: sólo en celular, que es donde la celda
            muestra puntos en vez de los turnos. */}
        {diaAbierto && (
          <div className="border-t border-line-hair p-3 md:hidden">
            <p className="text-[13px] font-bold text-ink">
              {DIAS_CORTOS[diaAbierto.getDay()]} {diaAbierto.getDate()}
            </p>
            {delDia.length === 0 ? (
              <p className="mt-2 text-xs text-ink-muted">No appointments on this day.</p>
            ) : (
              <div className="mt-2">
                <ShowMore total={delDia.length} limit={6} label="appointments" className="flex flex-col gap-2">
                  {() => delDia.map(({ e, j }) => (
                    <TurnoCalendario
                      key={j}
                      evento={e}
                      forma="fila"
                      seleccionado={e === abierto}
                      onClick={(ev) => { ev.stopPropagation(); onAbrir(e, ev.currentTarget) }}
                    />
                  ))}
                </ShowMore>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};