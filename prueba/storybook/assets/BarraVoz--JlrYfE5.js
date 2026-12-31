import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUp, MessagesSquare, MicOff, Square, Undo2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useMedia } from '@/lib/media'
import { Onda, Trazo } from '@/components/clinical/voz/piezas'
import { FOCO, RESPUESTA } from './estilos'

/* La voz en toda pantalla: una pastilla con lo que se oye y lo que se hizo, que también es el campo para escribir, y arriba
   qué se puede decir. Ver clinical-mode.md (2026-12-31, una sola barra de voz). */

const CHIP = cn(RESPUESTA, FOCO, 'flex min-h-10 shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap max-md:border-info-line-strong max-md:shadow-floating md:px-3')

/** Lo que tapa el teclado: iOS no achica la ventana al abrirlo. */
function useTeclado(activo: boolean) {
  const [alto, setAlto] = useState(0)
  useEffect(() => {
    const v = window.visualViewport
    if (!activo || !v) return
    const medir = () => setAlto(Math.max(0, Math.round(window.innerHeight - v.height - v.offsetTop)))
    medir()
    v.addEventListener('resize', medir)
    v.addEventListener('scroll', medir)
    return () => { v.removeEventListener('resize', medir); v.removeEventListener('scroll', medir); setAlto(0) }
  }, [activo])
  return alto
}

export function BarraVoz({ titulo, texto, avance, compacta, alerta, propone, chips, onChip, viva, pausada, escucha, tipeado, onTipeado, onEnviar, onMic, onDeshacer, onConversacion, onCerrar }: {
  /** Lo que se dijo o la pregunta que se contestó. */
  titulo?: string
  /** Lo que se oye, lo que se hizo o qué hacer ahora. */
  texto: string
  /** Por dónde va ("7 of 40"). */
  avance?: string
  /** Tablet sin nadie hablando: sin las palabras y más angosta, para no tapar. */
  compacta: boolean
  alerta?: boolean
  /** Las palabras de arriba son lo que se quiso decir, no lo que se puede decir. */
  propone: boolean
  chips: string[]
  onChip: (o: string) => void
  /** Están llegando palabras. */
  viva: boolean
  pausada: boolean
  escucha: boolean
  tipeado: string
  onTipeado: (t: string) => void
  onEnviar: (e: FormEvent) => void
  onMic: () => void
  onDeshacer?: () => void
  /** Sólo si ya se habló algo. */
  onConversacion?: () => void
  onCerrar: () => void
}) {
  const [foco, setFoco] = useState(false)
  const campo = useRef<HTMLInputElement>(null)
  const teclado = useTeclado(foco)
  /* Con teclado físico el foco queda en el campo: vacío, se sigue leyendo la respuesta. */
  const dedo = useMedia('(pointer: coarse)')
  const escribe = !!tipeado || (foco && dedo)
  const soltar = () => { if (dedo) campo.current?.blur() }
  const chica = compacta && !foco && !tipeado
  /* Con el dedo, tocar un botón no tiene que cerrar el teclado antes de tiempo. */
  const retener = (e: { preventDefault: () => void }) => e.preventDefault()
  return (
    <div
      role="region" aria-label="Voice assistant" data-voz-barra data-quieta={chica || undefined}
      style={teclado > 80 ? { bottom: teclado + 8 } : undefined}
      className="pointer-events-none fixed inset-x-2 bottom-[calc(var(--barra-inferior,max(0.25rem,env(safe-area-inset-bottom)))+0.5rem)] z-[45] mx-auto flex max-w-[720px] flex-col gap-1 md:gap-3 motion-safe:animate-[subir_var(--duracion-media)_var(--ease-fluido)] print:hidden"
    >
      {/* Separa lo de la voz de la pantalla: flotando sobre las respuestas de Treatment parecían una más. */}
      <div aria-hidden className="absolute -inset-x-2 -top-5 -bottom-2 -z-10 bg-linear-to-t from-page-background from-70% to-transparent md:hidden" />
      {!chica && <div role="group" aria-label={propone ? 'Did you mean' : 'You can say'} className="pointer-events-auto -mx-2 flex gap-2 overflow-x-auto overscroll-x-contain px-2 py-1.5 [scrollbar-width:none] md:border md:border-info-line-strong md:bg-surface md:shadow-voz md:mx-auto md:w-fit md:max-w-full md:flex-wrap md:justify-center md:rounded-[26px] md:p-1.5">
        {onDeshacer && <button type="button" onPointerDown={retener} onClick={onDeshacer} className={CHIP}><Undo2 className="size-4" aria-hidden />Undo</button>}
        {chips.map((o) => <button key={o} type="button" onPointerDown={retener} onClick={() => { onChip(o); soltar() }} className={cn(CHIP, propone && 'border-dash-blue text-dash-blue')}>{o}</button>)}
        {onConversacion && !escribe && <button type="button" onClick={onConversacion} className={cn(CHIP, 'md:hidden')}><MessagesSquare className="size-4" aria-hidden />Conversation</button>}
      </div>}
      <form
        onSubmit={(e) => { onEnviar(e); soltar() }}
        className={cn('pointer-events-auto relative mx-auto flex h-16 w-full items-center gap-1 rounded-full border border-info-line-strong bg-surface pr-2.5 pl-5 shadow-voz transition-[max-width] duration-(--duracion-lenta) ease-fluido focus-within:border-dash-blue motion-reduce:transition-none', chica ? 'max-w-[300px]' : 'max-w-[640px]')}
      >
        <div className="relative flex h-full min-w-0 flex-1 items-center">
          <input
            ref={campo} enterKeyHint="send" autoComplete="off" value={tipeado} onChange={(e) => onTipeado(e.target.value)} onFocus={() => setFoco(true)} onBlur={() => setFoco(false)}
            aria-label="Type your answer or command" placeholder={escribe ? 'Type what you need' : ''} className="absolute inset-0 w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-medium"
          />
          <p role="status" className={cn('pointer-events-none min-w-0 flex-1', escribe && 'sr-only')}>
            {titulo && <span className="block truncate text-[12px] text-ink-medium">{titulo}</span>}
            <span className={cn('text-[15px] leading-snug font-medium', titulo ? 'block truncate' : 'line-clamp-2', alerta ? 'text-warn-fg' : 'text-ink')}>{texto}</span>
          </p>
        </div>
        {avance && !escribe && <span className="shrink-0 px-1 text-[12px] font-medium text-ink-medium tabular-nums max-sm:hidden">{avance}</span>}
        {onConversacion && !escribe && !chica && <Button variant="ghost" iconOnly className="size-11 shrink-0 rounded-full max-md:hidden" aria-label="Conversation" onClick={onConversacion}><MessagesSquare aria-hidden /></Button>}
        {!escribe && (
          <button type="button" aria-label={pausada ? 'Start listening' : 'Stop listening'} aria-pressed={!pausada} onClick={onMic} className={cn('flex size-11 shrink-0 items-center justify-center rounded-full px-1.5 active:bg-surface-muted', FOCO)}>
            {escucha ? <Onda viva={viva} /> : <MicOff className="size-5 text-ink-medium" aria-hidden />}
          </button>
        )}
        {tipeado.trim() ? (
          <button type="submit" aria-label="Send" onPointerDown={retener} className={cn('flex size-11 shrink-0 items-center justify-center rounded-full bg-dash-blue text-white', FOCO)}><ArrowUp className="size-5" aria-hidden /></button>
        ) : (
          <button type="button" aria-label="Turn off voice" onClick={onCerrar} className={cn('flex size-11 shrink-0 items-center justify-center rounded-full bg-dash-blue text-white', FOCO)}><Square className="size-4 fill-current" aria-hidden /></button>
        )}
        {escucha && !escribe && <Trazo radio={31} />}
      </form>
    </div>
  )
}
`})))()}export{n,i as r,r as t};