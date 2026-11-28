import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { CircleCheck, Pause, Play, type LucideIcon } from 'lucide-react'

/* Estados del encuentro de CON-1612 que maneja la app: sin empezar (Planned), en curso (In progress) y en pausa (On
   hold). Lo comparten la ficha del paciente y Clinical Mode, fuera de React para que no se pierda al cambiar de pantalla
   (clinical-mode.md, 2026-11-13). */
export type EstadoEncuentro = 'sinEmpezar' | 'enCurso' | 'enPausa'

let estado: EstadoEncuentro = 'sinEmpezar'
const oyentes = new Set<() => void>()

/** Deja el encuentro en un estado (también desde Storybook). */
export function setEstadoEncuentro(v: EstadoEncuentro) {
  estado = v
  oyentes.forEach((f) => f())
}

export function useEstadoEncuentro() {
  const [, redibujar] = useState(0)
  useEffect(() => {
    const f = () => redibujar((n) => n + 1)
    oyentes.add(f)
    return () => { oyentes.delete(f) }
  }, [])
  return [estado, setEstadoEncuentro] as const
}

/* El botón del encuentro, igual en la ficha del paciente y en Clinical Mode (clinical-mode.md, 2026-11-28). */
const VERDE = 'bg-green text-white hover:bg-green-deep dark:hover:bg-green dark:hover:brightness-110'
export const BOTON_ENCUENTRO: Record<EstadoEncuentro, { label: string; clase: string; Icono: LucideIcon }> = {
  sinEmpezar: { label: 'Start encounter', clase: VERDE, Icono: Play },
  enCurso: { label: 'Complete encounter', clase: VERDE, Icono: CircleCheck },
  enPausa: { label: 'Pending encounter', clase: 'bg-amber text-amber-fg hover:bg-amber-hover', Icono: Pause },
}
`})))()}export{n,i as r,r as t};