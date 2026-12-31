import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState, type FormEvent } from 'react'
import { ArrowUp, Keyboard, MessagesSquare, Mic, MicOff, Undo2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { COLOR_TONO, Trazo } from '@/components/clinical/voz/piezas'
import { Button } from '@/components/ui/button'
import type { TonoVoz } from '@/components/clinical/voz/modulos'
import { FOCO, RESPUESTA } from './estilos'

/* La voz en tablet y celular: una barra de 64 px con lo que se entendió. La pregunta y sus respuestas ya están en la
   pantalla, así que no se repiten. Ver clinical-mode.md (2026-12-31, tablet y 40 opciones). */

const BOTON = 'size-10 shrink-0 rounded-full'

export function BarraVoz({ quieta, titulo, texto, alerta, opciones, onOpcion, tono, pausada, escucha, tipeado, onTipeado, onEnviar, onMic, onDeshacer, onConversacion, onCerrar }: {
  /** Nadie habla ni hay una pregunta abierta: se achica a los botones. */
  quieta: boolean
  /** La pregunta que se contestó, o lo que se dijo. */
  titulo?: string
  /** La respuesta que quedó, lo que se está oyendo o qué se puede decir. */
  texto: string
  /** No se entendió, no hay micrófono o está en pausa. */
  alerta?: boolean
  /** Sólo cuando hay que elegir entre parecidas. */
  opciones: string[]
  onOpcion: (o: string) => void
  tono: TonoVoz | 'hear'
  pausada: boolean
  escucha: boolean
  tipeado: string
  onTipeado: (t: string) => void
  onEnviar: (e: FormEvent) => void
  onMic: () => void
  onDeshacer?: () => void
  onConversacion: () => void
  onCerrar: () => void
}) {
  const [escribe, setEscribe] = useState(false)
  const chica = quieta && !escribe
  return (
    <div
      role="region" aria-label="Voice assistant" data-voz-barra
      className="fixed inset-x-2 bottom-[calc(var(--barra-inferior,max(0.25rem,env(safe-area-inset-bottom)))+0.5rem)] z-[45] mx-auto flex max-w-[560px] flex-col gap-2 pointer-events-none *:pointer-events-auto motion-safe:animate-[subir_var(--duracion-media)_var(--ease-fluido)] print:hidden"
    >
      {opciones.length > 0 && (
        <div role="group" aria-label="Did you mean" className="flex max-h-[30svh] flex-wrap gap-2 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-2 shadow-floating">
          {opciones.map((o) => <button key={o} type="button" onClick={() => onOpcion(o)} className={cn(RESPUESTA, FOCO)}>{o}</button>)}
        </div>
      )}
      <div data-quieta={chica || undefined} className={cn('relative mx-auto flex h-16 w-full items-center gap-1 rounded-full border border-line bg-surface px-2.5 shadow-floating transition-[max-width] duration-(--duracion-lenta) ease-fluido motion-reduce:transition-none', chica ? 'max-w-[162px] sm:max-w-[206px]' : 'max-w-[560px]')}>
        <button type="button" aria-label={pausada ? 'Start listening' : 'Stop listening'} aria-pressed={!pausada} onClick={onMic} className={cn('flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-colors', FOCO, COLOR_TONO[tono].orbe)}>
          {pausada ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
        </button>
        {escribe ? (
          <form onSubmit={(e) => { onEnviar(e); setEscribe(false) }} className="flex min-w-0 flex-1 items-center gap-1 pl-2">
            <input autoFocus enterKeyHint="send" value={tipeado} onChange={(e) => onTipeado(e.target.value)} aria-label="Type your answer or command" placeholder="Type here" className="h-11 min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-medium" />
            <Button type="submit" iconOnly className={BOTON} aria-label="Send" disabled={!tipeado.trim()}><ArrowUp aria-hidden /></Button>
            <Button variant="ghost" iconOnly className={BOTON} aria-label="Stop typing" onClick={() => { onTipeado(''); setEscribe(false) }}><X aria-hidden /></Button>
          </form>
        ) : (
          <>
            <p role="status" className={cn('min-w-0 flex-1 overflow-hidden transition-opacity', chica ? 'opacity-0' : 'px-2')}>
              {titulo && !alerta && <span className="block truncate text-[12px] text-ink-medium">{titulo}</span>}
              <span className={cn('text-[14px] leading-snug font-medium', alerta ? 'line-clamp-2 text-warn-fg' : 'block truncate text-ink')}>{texto}</span>
            </p>
            {onDeshacer && !chica && <Button variant="ghost" iconOnly className={BOTON} aria-label="Undo" onClick={onDeshacer}><Undo2 aria-hidden /></Button>}
            <Button variant="ghost" iconOnly className={cn(BOTON, 'max-sm:hidden')} aria-label="Type" onClick={() => setEscribe(true)}><Keyboard aria-hidden /></Button>
            <Button variant="ghost" iconOnly className={BOTON} aria-label="Show conversation" onClick={onConversacion}><MessagesSquare aria-hidden /></Button>
            <Button variant="ghost" iconOnly className={BOTON} aria-label="Turn off voice" onClick={onCerrar}><X aria-hidden /></Button>
          </>
        )}
        {escucha && <Trazo radio={31} />}
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};