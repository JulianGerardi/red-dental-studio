import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactElement } from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useEstadoEncuentro } from '@/lib/encuentro'

/* El motivo de red.dev para las acciones apagadas sin encuentro en curso: lo muestra en cada control, en un tooltip
   (clinical-mode.md, 2026-11-30). */
export const SIN_ENCUENTRO_ACCIONES = 'You cannot perform actions without an active encounter.'

/** true con el encuentro en curso: lo que red.dev pide para cargar o cambiar algo en un examen. */
export function useConEncuentro() {
  const [estado] = useEstadoEncuentro()
  return estado === 'enCurso'
}

/** Envuelve un botón apagado sin encuentro con el tooltip del motivo; con encuentro, lo deja como está. */
export function MotivoSinEncuentro({ activo, children }: { activo: boolean; children: ReactElement }) {
  if (!activo) return children
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        {/* El span recibe el hover: un botón apagado no dispara eventos. */}
        <TooltipTrigger asChild><span tabIndex={0} className="inline-flex">{children}</span></TooltipTrigger>
        <TooltipContent side="bottom">{SIN_ENCUENTRO_ACCIONES}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
`})))()}export{n,i as r,r as t};