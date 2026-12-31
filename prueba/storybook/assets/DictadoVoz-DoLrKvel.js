import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { ArrowUp, ChevronDown, Mic, MicOff, Undo2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Onda, Trazo } from '@/components/clinical/voz/piezas'
import { Button } from '@/components/ui/button'
import { FOCO, RESPUESTA } from './estilos'

/* La conversación, como el dictado de Claude: micrófono, onda y enviar. No se ve lo que se dijo, sólo lo que contesta la app.
   Ver clinical-mode.md (2026-12-31, hablar y mandar). */

const BOTON = 'size-11 shrink-0 rounded-full'

export function DictadoVoz({ respuesta, alerta, chips, ayuda, listo, viva, pausada, escucha, onChip, onMic, onEnviar, onBorrar, onDeshacer, onEscribir, onVolver }: {
  /** Lo último que contestó la app. */
  respuesta?: string
  alerta?: boolean
  /** Lo que se pudo haber querido decir. */
  chips: string[]
  ayuda?: [string, string][]
  /** Hay algo dicho sin mandar. */
  listo: boolean
  /** Están llegando palabras. */
  viva: boolean
  pausada: boolean
  escucha: boolean
  onChip: (o: string) => void
  onMic: () => void
  onEnviar: () => void
  onBorrar: () => void
  onDeshacer?: () => void
  /** Sólo sin micrófono: vuelve a la barra, donde se escribe. */
  onEscribir?: () => void
  onVolver: () => void
}) {
  return (
    <div
      role="region" aria-label="Voice assistant" data-voz-dictado
      className="pointer-events-none fixed inset-x-2 bottom-[calc(var(--barra-inferior,max(0.25rem,env(safe-area-inset-bottom)))+0.5rem)] z-[45] mx-auto flex max-w-[640px] flex-col items-start gap-3 *:pointer-events-auto motion-safe:animate-[subir_var(--duracion-media)_var(--ease-fluido)] print:hidden"
    >
      {(respuesta || ayuda) && (
        <div key={respuesta} className="flex max-h-[34svh] max-w-full flex-col gap-2 overflow-y-auto overscroll-contain rounded-[20px] rounded-bl-md border border-info-line-strong bg-surface px-4 py-2.5 text-[14px] leading-snug text-ink shadow-voz motion-safe:animate-[mensaje-in_var(--duracion-media)_var(--ease-fluido)]">
          {respuesta && (
            <div className="flex items-center gap-2">
              <p role="status" className={cn('min-w-0 font-medium', alerta && 'text-warn-fg')}>{respuesta}</p>
              {onDeshacer && <Button variant="ghost" size="sm" className="shrink-0 rounded-full pointer-coarse:h-10" onClick={onDeshacer}><Undo2 aria-hidden /> Undo</Button>}
              {onEscribir && <Button variant="secondary" size="sm" className="shrink-0 rounded-full pointer-coarse:h-10" onClick={onEscribir}>Type instead</Button>}
            </div>
          )}
          {chips.length > 0 && (
            <div role="group" aria-label="Did you mean" className="flex flex-wrap gap-1.5">
              {chips.map((o) => <button key={o} type="button" onClick={() => onChip(o)} className={cn(RESPUESTA, FOCO, 'px-3')}>{o}</button>)}
            </div>
          )}
          {ayuda && (
            <dl aria-label="You can say" className="flex flex-col gap-1 text-[13px]">
              {ayuda.map(([orden, que]) => <div key={orden}><dt className="inline font-medium">“{orden}”</dt> <dd className="inline text-ink-medium">{que}</dd></div>)}
            </dl>
          )}
        </div>
      )}
      <div className="relative flex h-16 w-full items-center gap-2 rounded-full border border-info-line-strong bg-surface px-2.5 shadow-voz">
        <button type="button" aria-label={pausada ? 'Start listening' : 'Stop listening'} aria-pressed={!pausada} onClick={onMic} className={cn('flex size-11 shrink-0 items-center justify-center rounded-full transition-colors', FOCO, pausada ? 'bg-surface-muted text-ink-medium' : 'bg-dash-blue text-white')}>
          {pausada ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
        </button>
        <Onda viva={viva} />
        <span role="status" className="sr-only">{listo && !viva ? 'Ready to send' : ''}</span>
        {listo
          ? <Button variant="ghost" iconOnly className={BOTON} aria-label="Clear message" onClick={onBorrar}><X aria-hidden /></Button>
          : <Button variant="ghost" iconOnly className={BOTON} aria-label="Hide conversation" onClick={onVolver}><ChevronDown aria-hidden /></Button>}
        <Button iconOnly className={BOTON} aria-label="Send" disabled={!listo} onClick={onEnviar}><ArrowUp aria-hidden /></Button>
        {escucha && <Trazo radio={31} />}
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};