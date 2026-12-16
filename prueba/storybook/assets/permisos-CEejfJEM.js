import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Los grants del usuario mock, como \`currentUser.permissions(locationId)\` de CON-4218: lo que le falta en cada Location
   según sus roles del selector (Administrator tiene todo). Ver design-reference/figma/README.md, "Regla: permisos" (2026-12-09). */
export type Grant =
  | 'create.labOrder' | 'update.labOrder'
  | 'create.prescription' | 'update.prescription'
  | 'create.referral' | 'update.referral'
  | 'create.patientProcedure'
  | 'update.account'
  | 'create.ledgerTransaction' | 'read.ledgerTransaction' | 'export.billing'
  | 'update.ledgerAdjustmentType' | 'update.ledgerPaymentMethod'
  /* Read Claim y Manage Claim (CON-4224): Manage implica Read. */
  | 'read.claim' | 'manage.claim'

const FINANZAS: Grant[] = ['update.account', 'export.billing', 'update.ledgerAdjustmentType', 'update.ledgerPaymentMethod']

export const SIN_GRANT: Record<string, Grant[]> = {
  /* Dentist: lo clínico sí; la cuenta, el export y los catálogos del Ledger, no. Los claims, sólo verlos. */
  'Bayside Dental': [...FINANZAS, 'manage.claim'],
  /* Hygienist: registra condiciones y ve las órdenes, pero no las crea ni las mueve, no planifica procedimientos ni ve el Ledger. */
  'Riverside Care': [
    ...FINANZAS,
    'create.labOrder', 'update.labOrder', 'create.prescription', 'update.prescription', 'create.referral', 'update.referral',
    'create.patientProcedure', 'create.ledgerTransaction', 'read.ledgerTransaction',
    'read.claim', 'manage.claim',
  ],
}
`})))()}export{r as n,n as r,i as t};