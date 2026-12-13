import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { CircleCheck, Play, type LucideIcon } from 'lucide-react'

/* Estados del encuentro de CON-1612 que maneja la app, como el botón de red.dev: sin encuentro (no hay uno creado, o se
   canceló o se dio el alta: no hay botón), sin empezar (Planned), en curso (In progress), en pausa (On hold) y completado
   (Completed). Lo comparten la ficha del paciente y Clinical Mode, fuera de React para que no se pierda al cambiar de
   pantalla (clinical-mode.md, 2026-11-13 y 2026-11-30). */
export type EstadoEncuentro = 'sinEncuentro' | 'sinEmpezar' | 'enCurso' | 'enPausa' | 'completado'

let estado: EstadoEncuentro = 'sinEmpezar'
const oyentes = new Set<() => void>()

/** Deja el encuentro en un estado (también desde Storybook). */
export function setEstadoEncuentro(v: EstadoEncuentro) {
  estado = v
  oyentes.forEach((f) => f())
}

/** El estado de ahora, fuera de React. */
export const estadoEncuentro = () => estado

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
const VERDE = 'bg-green-deep text-white hover:brightness-110 dark:bg-green dark:hover:bg-green'
export const BOTON_ENCUENTRO: Record<Exclude<EstadoEncuentro, 'sinEncuentro'>, { label: string; clase: string; Icono: LucideIcon }> = {
  sinEmpezar: { label: 'Start encounter', clase: VERDE, Icono: Play },
  enCurso: { label: 'Complete encounter', clase: VERDE, Icono: CircleCheck },
  enPausa: { label: 'Resume encounter', clase: 'bg-amber text-amber-fg hover:bg-amber-hover', Icono: Play },
  /* red.dev: Completed queda como botón apagado, sin menú. */
  completado: { label: 'Completed', clase: 'bg-surface-muted text-ink-faint cursor-default', Icono: CircleCheck },
}

/** Cómo lo nombra red.dev en el aviso "The encounter has been updated to …". */
export const NOMBRE_ESTADO: Record<EstadoEncuentro, string> = {
  sinEncuentro: 'Cancelled', sinEmpezar: 'Planned', enCurso: 'In progress', enPausa: 'On hold', completado: 'Completed',
}

/* Los motivos de Cancel Encounter de red.dev (su enum de cancelación), con el texto como lo arma red.dev. */
export const MOTIVOS_CANCELACION = [
  'ADMINISTRATIVE_ERROR', 'CANCELLED_BY_PATIENT', 'CHANGE_OF_DENTIST', 'CLINICAL_EMERGENCY', 'CLINIC_CLOSURE',
  'EQUIPMENT_UNAVAILABLE', 'FAMILY_EMERGENCY', 'FINANCIAL_REASONS', 'INSURANCE_CHANGE', 'OVERBOOKING', 'PATIENT_ILLNESS',
  'PATIENT_MISSED_COMMUNICATION', 'PATIENT_TREATMENT_DECLINED', 'PROVIDER_EMERGENCY', 'PROVIDER_ILLNESS',
  'PROVIDER_SCHEDULE_CHANGE', 'RESCHEDULED_BY_PATIENT', 'STAFF_SHORTAGE', 'TRANSPORTATION_ISSUE',
  'WEATHER_UNSAFE_CONDITIONS', 'WORK_CONFLICT',
].map((m) => { const s = m.replaceAll('_', ' ').toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1) })
`})))()}export{n,i as r,r as t};