import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Activity, CheckCheck, CircleCheck, CircleOff, CircleX, Pencil, RotateCcw, Send, ShieldX, Trash2, UserRoundX, type LucideIcon } from 'lucide-react'
import type { EstadoProblema } from '@/data/clinical-mode'

/* El ⋮ de un finding, igual en la Problem List y en el examen (README, "botoneras"; Discard, clinical-mode.md 2026-12-28). */
export type AccionCondicion =
  | 'edit' | 'reactivate' | 'monitor' | 'refer' | 'clinic-declined'
  | 'treated' | 'externally-treated' | 'no-treatment' | 'patient-declined' | 'discard' | 'delete'

export const ACCION_CONDICION: Record<AccionCondicion, { label: string; icono: LucideIcon; a?: EstadoProblema }> = {
  edit: { label: 'Edit', icono: Pencil },
  reactivate: { label: 'Reactivate', icono: RotateCcw, a: 'Active' },
  monitor: { label: 'Monitor', icono: Activity, a: 'Monitoring' },
  refer: { label: 'Refer', icono: Send, a: 'Referred' },
  'clinic-declined': { label: 'Clinic declined', icono: ShieldX, a: 'Clinic declined' },
  treated: { label: 'Treated', icono: CircleCheck, a: 'Treated' },
  'externally-treated': { label: 'Treated externally', icono: CheckCheck, a: 'Externally treated' },
  'no-treatment': { label: 'No treatment needed', icono: CircleOff, a: 'No treatment needed' },
  'patient-declined': { label: 'Patient declined', icono: UserRoundX, a: 'Patient declined' },
  discard: { label: 'Discard', icono: CircleX, a: 'Discarded' },
  delete: { label: 'Delete', icono: Trash2 },
}

export const SIN_COMPLETADO = 'Requires at least one linked procedure in COMPLETED status.'

const ACTIVOS: string[] = ['Active', 'In treatment', 'Monitoring', 'Referred', 'Clinic declined']

/** Las acciones válidas en el estado; Treated, gris con su motivo si no hay un procedimiento vinculado Completed. */
export function accionesCondicion(e: string, conCompletado = true): { accion: AccionCondicion; motivo?: string }[] {
  const activo = ACTIVOS.includes(e)
  const si = (cond: boolean, accion: AccionCondicion, motivo?: string) => (cond ? [{ accion, motivo }] : [])
  return [
    { accion: 'edit' },
    ...si(['Monitoring', 'Patient declined', 'No treatment needed'].includes(e), 'reactivate'),
    ...si(activo && e !== 'Monitoring', 'monitor'),
    ...si(activo && e !== 'Referred', 'refer'),
    ...si(activo && e !== 'Clinic declined', 'clinic-declined'),
    ...si(activo, 'treated', conCompletado ? undefined : SIN_COMPLETADO),
    ...si(activo, 'externally-treated'),
    ...si(activo, 'no-treatment'),
    ...si(activo, 'patient-declined'),
    ...si(['Active', 'In treatment', 'Monitoring'].includes(e), 'discard'),
    ...si(!['In treatment', 'Treated', 'Externally treated', 'Discarded'].includes(e), 'delete'),
  ]
}
`})))()}export{n,i as r,r as t};