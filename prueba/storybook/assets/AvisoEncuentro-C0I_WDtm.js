import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactElement } from 'react'
import { ConMotivo } from '@/components/ui/tooltip'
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
  return <ConMotivo motivo={activo ? SIN_ENCUENTRO_ACCIONES : undefined}>{children}</ConMotivo>
}
`})))()}export{n,i as r,r as t};