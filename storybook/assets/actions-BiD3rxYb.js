import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { AccionCondicion } from '../accionesCondicion'
import type { FindingStatus } from './data'

/* Las acciones de un finding: las mismas de la Problem List (accionesCondicion). */
export type FindingAction = AccionCondicion

export type ActionCopy = {
  label: string
  title: string
  question: string
  verb: string
  status?: FindingStatus
  destructive?: boolean
}

export const ACTIONS: Record<Exclude<FindingAction, 'edit'>, ActionCopy> = {
  reactivate: { label: 'Reactivate', title: 'Reactivate', question: 'Are you sure you want to reactivate this condition?', verb: 'reactivate this condition', status: 'Active' },
  monitor: { label: 'Monitor', title: 'Monitor', question: 'Are you sure you want to start monitoring this condition?', verb: 'start monitoring', status: 'Monitoring' },
  refer: { label: 'Refer', title: 'Refer', question: 'Are you sure you want to refer this condition?', verb: 'refer this condition', status: 'Referred' },
  'clinic-declined': { label: 'Clinic declined', title: 'Clinic declined', question: 'Are you sure you want to record that the clinic declined treatment?', verb: 'record that the clinic declined', status: 'Clinic declined' },
  treated: { label: 'Treated', title: 'Treated', question: 'Are you sure you want to mark this condition as treated?', verb: 'mark this condition as treated', status: 'Treated' },
  'externally-treated': { label: 'Treated externally', title: 'Treated externally', question: 'Are you sure this condition was treated outside the clinic?', verb: 'mark this condition as treated elsewhere', status: 'Externally treated' },
  'no-treatment': { label: 'No treatment needed', title: 'No treatment needed', question: 'Are you sure this condition needs no treatment?', verb: 'close this condition without treatment', status: 'No treatment needed' },
  'patient-declined': { label: 'Patient declined', title: 'Patient declined', question: 'Are you sure you want to record that the patient declined treatment?', verb: 'record that the patient declined', status: 'Patient declined' },
  discard: { label: 'Discard', title: 'Discard finding', question: 'Are you sure you want to discard this finding?', verb: 'discard this finding', status: 'Discarded', destructive: true },
  /* "This can't be undone" del original no aplica acá: como toda eliminación
     en la app, se puede deshacer desde el toast. */
  delete: { label: 'Delete', title: 'Delete finding', question: 'Are you sure you want to delete this finding?', verb: 'delete this finding', destructive: true },
}
`})))()}export{n,i as r,r as t};