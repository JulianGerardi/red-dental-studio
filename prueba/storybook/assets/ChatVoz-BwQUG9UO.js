import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useLayoutEffect, useRef } from 'react'
import { ArrowUp, ChevronDown, Mic, MicOff, Undo2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Trazo } from '@/components/clinical/voz/piezas'
import { Button } from '@/components/ui/button'
import type { TonoVoz } from '@/components/clinical/voz/modulos'
import { limpiar } from '@/components/clinical/voz/comandos'
import { FOCO, RESPUESTA } from './estilos'

/* La conversación: sólo el chat y el micrófono, en una tarjeta chica que no corre la pantalla. Lo dicho se ve antes de
   mandarlo y va con Send. Ver clinical-mode.md (2026-12-31, el chat: hablar y mandar). */

/** Un ida y vuelta: la pregunta si la había, lo que se dijo y lo que hizo la app. Sólo lo que se entendió. */
export type Turno = { id: number; pregunta?: string; dicho: string; respuesta: string; tono: TonoVoz }

const APP = 'w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-surface-slate px-3 py-2 text-[13px] leading-snug text-ink'
const YO = 'ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm px-3 py-2 text-[13px] leading-snug'
const NACE = 'motion-safe:animate-[mensaje-in_var(--duracion-media)_var(--ease-fluido)]'
/** Si la app hizo algo distinto de lo que se dijo: lo igual no se repite. */
const suma = (t: Turno) => limpiar(t.respuesta) !== limpiar(t.dicho)

export function ChatVoz({ turnos, pregunta, borrador, fallo, sinMic, ayuda, pausada, escucha, onChip, onMic, onEnviar, onBorrar, onDeshacer, onVolver }: {
  turnos: Turno[]
  /** Lo que se está preguntando ahora: las respuestas están en la pantalla. */
  pregunta?: string
  /** Lo dicho que todavía no se mandó, con lo que se está oyendo. */
  borrador: string
  /** Lo último que no se entendió y qué se ofrece. */
  fallo?: { oido: string; texto: string; chips: string[] }
  /** Por qué no se puede hablar. */
  sinMic?: string
  ayuda?: [string, string][]
  pausada: boolean
  escucha: boolean
  onChip: (o: string) => void
  onMic: () => void
  onEnviar: () => void
  onBorrar: () => void
  onDeshacer?: () => void
  /** Vuelve a la barra, donde también se escribe. */
  onVolver: () => void
}) {
  const caja = useRef<HTMLDivElement>(null), lista = useRef<HTMLDivElement>(null)
  /* Lo que flota en la misma esquina (el botón de Scheduling) sube por encima. */
  useLayoutEffect(() => {
    const raiz = document.documentElement
    const ro = new ResizeObserver(() => raiz.style.setProperty('--voz-esquina', \`\${caja.current?.offsetHeight ?? 0}px\`))
    ro.observe(caja.current!)
    return () => { ro.disconnect(); raiz.style.removeProperty('--voz-esquina') }
  }, [])
  useLayoutEffect(() => { const l = lista.current; if (l) l.scrollTop = l.scrollHeight }, [turnos, pregunta, borrador, fallo?.oido, sinMic, ayuda])
  return (
    <div
      ref={caja} role="region" aria-label="Voice assistant" data-voz-chat
      className="fixed inset-x-2 bottom-[calc(var(--barra-inferior,max(0.25rem,env(safe-area-inset-bottom)))+0.5rem)] z-[45] flex max-h-[min(34svh,320px)] flex-col rounded-[24px] border border-line bg-surface shadow-floating motion-safe:animate-[subir_var(--duracion-media)_var(--ease-fluido)] md:right-3 md:left-auto md:w-[360px] print:hidden"
    >
      <div ref={lista} role="log" aria-label="Conversation" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-3 pt-3 pb-1">
        {turnos.map((t, i) => (
          <div key={t.id} className="flex flex-col gap-1.5">
            {t.pregunta && <p className={APP}>{t.pregunta}</p>}
            <p className={cn(YO, 'bg-dash-blue text-white')}>{t.dicho}</p>
            {(suma(t) || (onDeshacer && i === turnos.length - 1)) && (
              <div className="flex min-h-6 items-center gap-1.5">
                {suma(t) && <p className={cn(APP, t.tono === 'warn' && 'text-warn-fg')}>{t.respuesta}</p>}
                {onDeshacer && i === turnos.length - 1 && <Button variant="ghost" size="sm" className="ml-auto shrink-0 rounded-full pointer-coarse:h-10" onClick={onDeshacer}><Undo2 aria-hidden /> Undo</Button>}
              </div>
            )}
          </div>
        ))}
        {ayuda && (
          <div className={cn(APP, NACE)}>
            <p className="font-semibold">You can say</p>
            <dl className="mt-1.5 flex flex-col gap-1 text-[12px]">
              {ayuda.map(([orden, que]) => <div key={orden}><dt className="inline font-medium">“{orden}”</dt> <dd className="inline text-ink-medium">{que}</dd></div>)}
            </dl>
          </div>
        )}
        {fallo && (
          <>
            <p className={cn(YO, 'bg-dash-blue text-white')}>{fallo.oido}</p>
            <div className={cn(APP, NACE)}>
              <p className="font-medium text-warn-fg">{fallo.texto}</p>
              <div role="group" aria-label="Did you mean" className="mt-2 flex flex-wrap gap-1.5">
                {fallo.chips.map((o) => <button key={o} type="button" onClick={() => onChip(o)} className={cn(RESPUESTA, FOCO, 'px-3')}>{o}</button>)}
              </div>
            </div>
          </>
        )}
        {pregunta && !fallo && <p key={pregunta} aria-current="step" className={cn(APP, NACE, 'font-medium')}>{pregunta}</p>}
        {sinMic && <div className={APP}><p className="font-medium text-warn-fg">{sinMic}</p><Button variant="secondary" size="sm" className="mt-2 rounded-full pointer-coarse:h-10" onClick={onVolver}>Type instead</Button></div>}
        {borrador && (
          <div className="flex items-center justify-end gap-1">
            <Button variant="ghost" size="sm" iconOnly className="shrink-0 rounded-full pointer-coarse:size-10" aria-label="Clear message" onClick={onBorrar}><X aria-hidden /></Button>
            <p className={cn(YO, 'ml-0 border border-dash-blue text-ink')}>{borrador}</p>
          </div>
        )}
      </div>
      <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center p-2">
        <Button variant="ghost" iconOnly className="size-11 rounded-full" aria-label="Hide conversation" onClick={onVolver}><ChevronDown aria-hidden /></Button>
        <button type="button" aria-label={pausada ? 'Start listening' : 'Stop listening'} aria-pressed={!pausada} onClick={onMic} className={cn('flex size-12 items-center justify-center rounded-full transition-colors', FOCO, pausada ? 'bg-surface-muted text-ink-medium' : 'bg-dash-blue text-white')}>
          {pausada ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
        </button>
        {borrador && <Button className="h-11 justify-self-end rounded-full px-4" onClick={onEnviar}>Send <ArrowUp aria-hidden /></Button>}
      </div>
      {escucha && <Trazo radio={23} />}
    </div>
  )
}
`})))()}export{n,i as r,r as t};