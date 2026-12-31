import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { ChevronLeft, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PESTANA_TABLET } from '@/lib/estilos'
import { useAsistenteVoz } from './contexto'

/* El botón de la voz: una pestaña más del borde derecho, con Patients y Confibot, y del mismo tamaño. No tapa contenido.
   Ver clinical-mode.md (2026-12-31, una sola barra de voz). */
export function PestanaVoz() {
  const voz = useAsistenteVoz()
  /* Con el panel abierto se cierra desde el panel: la pestaña quedaría sobre el contenido. */
  if (!voz || voz.prendida) return null
  return (
    <button
      type="button" aria-label="Voice" aria-expanded={false} onClick={(e) => voz.prender(e.currentTarget)}
      className={cn('pointer-events-auto group flex h-8 shrink-0 items-center gap-1.5 rounded-l-xl border border-r-0 border-line bg-surface py-0 pr-3 pl-2.5 text-dash-blue shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue print:hidden', PESTANA_TABLET)}
    >
      <ChevronLeft className="size-4 shrink-0" />
      <Mic className="size-3.5 shrink-0 md:max-xl:size-4" />
      <span className="max-w-0 overflow-hidden text-[13px] font-semibold whitespace-nowrap transition-[max-width] duration-200 group-hover:max-w-[70px] group-focus-visible:max-w-[70px]">Voice</span>
    </button>
  )
}
`})))()}export{n,i as r,r as t};