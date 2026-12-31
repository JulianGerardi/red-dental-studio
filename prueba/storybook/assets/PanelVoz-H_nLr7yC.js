import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useLayoutEffect, useRef, type FormEvent, type ReactNode } from 'react'
import { ArrowUp, Check, Mic, MicOff, Undo2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BOLA, COLOR_TONO, Trazo } from '@/components/clinical/voz/piezas'
import { Button } from '@/components/ui/button'
import { sinMovimiento } from '@/lib/accesibilidad'
import type { TonoVoz } from '@/components/clinical/voz/modulos'

/* La voz como conversación: un panel redondeado a la derecha que le hace lugar a la pantalla en vez de taparla. Desde 1280;
   más chico va abajo. Las burbujas son las de Confibot; el título, el cierre y el campo flotan en vidrio (\`vidrio\`, index.css)
   y las pastillas van planas, sobre fondo liso. Ver clinical-mode.md (2026-12-31, pastillas planas y sin azul de fondo). */

/** Un ida y vuelta: la pregunta si la había, lo que se dijo y lo que hizo la app. Sólo lo que se entendió. */
export type Turno = { id: number; pregunta?: string; dicho: string; respuesta: string; tono: TonoVoz }

const APP = 'w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-surface-slate px-3 py-2 text-[13px] leading-relaxed text-ink'
const YO = 'ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-dash-blue px-3 py-2 text-[13px] leading-relaxed text-white'
const NACE = 'motion-safe:animate-[mensaje-in_var(--duracion-media)_var(--ease-fluido)]'
const FOCO = 'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue'
/* Respuestas: como los botones de respuesta de Treatment. Órdenes: grises y sin línea, para que no compitan. */
const RESPUESTA = 'min-h-9 rounded-[18px] border border-line bg-surface px-4 py-1.5 text-left text-[13px] font-medium text-ink transition-colors hover:border-dash-blue hover:text-dash-blue active:bg-surface-muted'
const ORDEN = 'h-7 shrink-0 rounded-full bg-surface-muted dark:bg-line px-3 text-[12px] font-medium text-ink-soft transition-colors hover:bg-line hover:text-ink'
const CURVA = 'cubic-bezier(.32,.72,0,1)'

export function PanelVoz({ desde, ancho, turnos, pregunta, pista, opciones, tituloOpciones, sugerencias, avance, vivo, aviso, tono, pausada, escucha, ayuda, leer, tipeado, onTipeado, onEnviar, onDecir, onMic, onReintentar, onCerrar, puedeDeshacer }: {
  /** El botón que lo abrió: el panel nace y se guarda ahí. */
  desde?: DOMRect
  /** Al costado, cuánto mide; sin esto va abajo, de lado a lado. */
  ancho?: number
  turnos: Turno[]
  /** Lo que se está preguntando ahora, con sus respuestas para tocar. */
  pregunta?: string
  pista?: string
  opciones: string[]
  /** "Did you mean", cuando son lo que más se parece a lo oído. */
  tituloOpciones?: string
  sugerencias: string[]
  avance?: string
  /** Lo que se está oyendo, palabra por palabra. */
  vivo: string
  /** Lo que hay que saber ya: no se entendió, no hay micrófono, está en pausa. */
  aviso?: string
  tono: TonoVoz | 'hear'
  pausada: boolean
  escucha: boolean
  ayuda?: [string, string][]
  leer?: ReactNode
  tipeado: string
  onTipeado: (t: string) => void
  onEnviar: (e: FormEvent) => void
  onDecir: (t: string) => void
  onMic: () => void
  onReintentar?: () => void
  onCerrar: () => void
  puedeDeshacer: boolean
}) {
  const caja = useRef<HTMLDivElement>(null), lista = useRef<HTMLDivElement>(null), controles = useRef<HTMLDivElement>(null)
  /* Dónde estaba cada respuesta antes de contestar: la elegida se convierte en la burbuja. */
  const lugares = useRef(new Map<string, DOMRect>())
  const ultimo = turnos.at(-1)

  const recorte = () => {
    const p = caja.current!.getBoundingClientRect()
    const b = desde ?? new DOMRect(p.right - 40, p.top + p.height / 2 - 16, 40, 32)
    const m = (n: number, tope: number) => \`\${Math.max(0, Math.min(tope, n))}px\`
    return \`inset(\${m(b.top - p.top, p.height - 32)} \${m(p.right - b.right, p.width - 40)} \${m(p.bottom - b.bottom, p.height - 32)} \${m(b.left - p.left, p.width - 40)} round 16px)\`
  }
  /* El panel se abre desde el botón y vuelve a él. */
  useLayoutEffect(() => {
    if (sinMovimiento()) return
    const a = caja.current!.animate([{ clipPath: recorte(), opacity: 0.4 }, { opacity: 1, offset: 0.35 }, { clipPath: 'inset(0 0 0 0 round 24px)', opacity: 1 }], { duration: 560, easing: CURVA })
    return () => a.cancel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const cerrar = () => {
    if (sinMovimiento()) return onCerrar()
    caja.current!.animate([{ clipPath: 'inset(0 0 0 0 round 24px)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { clipPath: recorte(), opacity: 0 }], { duration: 320, easing: CURVA, fill: 'forwards' }).onfinish = onCerrar
  }

  useLayoutEffect(() => {
    const l = lista.current
    if (l) l.scrollTop = l.scrollHeight
    const burbuja = ultimo && l?.querySelector<HTMLElement>(\`[data-turno="\${ultimo.id}"]\`)
    const de = ultimo && (lugares.current.get(ultimo.respuesta) ?? lugares.current.get(ultimo.dicho))
    if (burbuja && de && !burbuja.dataset.visto && !sinMovimiento()) {
      const a = burbuja.getBoundingClientRect()
      burbuja.animate([
        { transform: \`translate(\${de.left - a.left}px, \${de.top - a.top}px) scale(\${de.width / a.width}, \${de.height / a.height})\`, borderRadius: '18px', filter: 'blur(1px)' },
        { transform: 'none', filter: 'none' },
      ], { duration: 460, easing: CURVA, composite: 'replace' })
    }
    if (burbuja) burbuja.dataset.visto = '1'
  }, [ultimo])
  useLayoutEffect(() => {
    lugares.current = new Map([...(controles.current?.querySelectorAll<HTMLElement>('[data-opcion]') ?? [])].map((b) => [b.dataset.opcion!, b.getBoundingClientRect()]))
  })
  useEffect(() => { const l = lista.current; if (l) l.scrollTop = l.scrollHeight }, [pregunta, vivo, aviso, ayuda])

  /* Lo de abajo flota: la conversación termina donde empiezan los controles, midan lo que midan. */
  useLayoutEffect(() => {
    const c = controles.current!, l = lista.current!
    const ro = new ResizeObserver(() => {
      l.style.paddingBottom = \`\${c.offsetHeight + 26}px\`
      l.style.setProperty('--pie', \`\${c.offsetHeight}px\`)
      l.scrollTop = l.scrollHeight
    })
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={caja} role="region" aria-label="Voice assistant" data-voz-panel style={ancho ? { width: ancho } : undefined}
      className={cn('panel-voz fixed z-[45] overflow-hidden rounded-[24px] text-popover-foreground shadow-floating ring-1 ring-foreground/5 print:hidden', ancho ? 'top-3 right-3 bottom-3' : 'inset-x-2 bottom-[calc(var(--barra-inferior,0px)+0.5rem)] h-[var(--voz-alto,52svh)]')}
    >
      <div ref={lista} className="borde-voz absolute inset-0 flex flex-col gap-2.5 overflow-y-auto px-4 pt-16">
        {/* Los mensajes se apoyan abajo, cerca de los controles. */}
        <span aria-hidden className="mt-auto" />
        {!turnos.length && !pregunta && <p className={APP}>Tell me what you need. I’ll open it on the screen.</p>}
        {turnos.map((t, i) => (
          <div key={t.id} className="flex flex-col gap-2">
            {t.pregunta && <p className={APP}>{t.pregunta}</p>}
            <p data-turno={t.id} className={cn(YO, 'origin-top-left')}>{t.dicho}</p>
            <p className={cn('flex min-h-6 items-center gap-1.5 text-[12px] font-medium', COLOR_TONO[t.tono].texto)}>
              {t.tono === 'ok' && <Check className="size-3.5 shrink-0" aria-hidden />}
              <span className="min-w-0">{t.respuesta}</span>
              {puedeDeshacer && i === turnos.length - 1 && <Button variant="ghost" size="sm" className="ml-auto shrink-0 rounded-full" onClick={() => onDecir('undo')}><Undo2 aria-hidden /> Undo</Button>}
            </p>
          </div>
        ))}
        {ayuda && (
          <div className={cn(APP, NACE, 'w-full max-w-full')}>
            <p className="font-semibold">You can say</p>
            <dl className="mt-1.5 flex flex-col gap-1 text-[12px]">
              {ayuda.map(([orden, que]) => <div key={orden}><dt className="inline font-medium">“{orden}”</dt> <dd className="inline text-ink-medium">{que}</dd></div>)}
            </dl>
          </div>
        )}
        {pregunta && <p key={pregunta} aria-current="step" className={cn(APP, NACE, 'font-medium')}><span>{pregunta}</span>{pista && <span className="mt-0.5 block text-[11px] font-medium text-ink-medium">{pista}</span>}</p>}
        {vivo && <p className={cn(YO, 'opacity-70')}>{vivo}</p>}
      </div>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center gap-2">
        <h2 className="vidrio flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold text-ink">Voice{avance && <span className="text-[11px] font-medium text-ink-medium tabular-nums">{avance}</span>}</h2>
        <span className="flex-1" />
        <span className="vidrio pointer-events-auto flex h-9 items-center rounded-full px-1">
          {leer}
          <Button variant="ghost" size="sm" iconOnly className="rounded-full" aria-label="Turn off voice" onClick={cerrar}><X aria-hidden /></Button>
        </span>
      </div>

      <div ref={controles} className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-2">
        {aviso && (
          <p role="status" className="vidrio pointer-events-auto flex min-h-9 w-fit max-w-full items-center gap-2 rounded-[18px] px-3.5 py-1.5 text-[12px] font-medium text-warn-fg">
            {aviso}{onReintentar && <button type="button" onClick={onReintentar} className={cn('shrink-0 rounded font-semibold text-dash-blue hover:underline', FOCO)}>Try again</button>}
          </p>
        )}
        {opciones.length > 0 && (
          <div role="group" aria-label={tituloOpciones ?? 'Answers'} className="pointer-events-auto -mx-1 flex max-h-[min(156px,20svh)] flex-wrap items-center gap-2 overflow-y-auto p-1 [scrollbar-width:none]">
            {tituloOpciones && <span className="text-[12px] font-medium text-ink-medium">{tituloOpciones}</span>}
            {opciones.map((o, i) => (
              <button
                key={\`\${pregunta}-\${o}\`} type="button" data-opcion={o} onClick={() => onDecir(o)} style={{ animationDelay: \`\${Math.min(i, 8) * 35}ms\` }}
                className={cn(RESPUESTA, 'motion-safe:animate-[vidrio-nace_.5s_var(--ease-fluido)_backwards]', FOCO)}
              >{o}</button>
            ))}
          </div>
        )}
        <div role="group" aria-label="Suggestions" className="pointer-events-auto -mx-3 flex gap-1.5 overflow-x-auto py-1 pr-9 pl-3 [mask-image:linear-gradient(to_right,#000_calc(100%-36px),transparent)] [scrollbar-width:none]">
          {sugerencias.map((o) => <button key={o} type="button" onClick={() => onDecir(o)} className={cn(ORDEN, FOCO)}>{o}</button>)}
        </div>
        <form onSubmit={onEnviar} className="vidrio pointer-events-auto relative flex h-12 items-center gap-2 rounded-full p-1.5">
          <button type="button" aria-label={pausada ? 'Start listening' : 'Stop listening'} aria-pressed={!pausada} onClick={onMic} className={cn(BOLA, 'text-white transition-colors', FOCO, COLOR_TONO[tono].orbe)}>
            {pausada ? <MicOff className="size-4" aria-hidden /> : <Mic className="size-4" aria-hidden />}
          </button>
          <input value={tipeado} onChange={(e) => onTipeado(e.target.value)} aria-label="Type your answer or command" placeholder={escucha ? 'Listening… or type here' : 'Type here'} className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-medium" />
          <Button type="submit" size="sm" iconOnly className="mr-1 shrink-0 rounded-full" aria-label="Send" disabled={!tipeado.trim()}><ArrowUp aria-hidden /></Button>
          {escucha && <Trazo radio={23} />}
        </form>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};