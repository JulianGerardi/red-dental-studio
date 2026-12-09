/* Los grants del usuario mock, como `currentUser.permissions(locationId)` de CON-4218: lo que le falta en cada Location
   según sus roles del selector (Administrator tiene todo). Ver design-reference/figma/README.md, "Regla: permisos" (2026-12-09). */
export type Grant =
  | 'create.labOrder' | 'update.labOrder'
  | 'create.prescription' | 'update.prescription'
  | 'create.referral' | 'update.referral'
  | 'create.patientProcedure'
  | 'update.account'
  | 'create.ledgerTransaction' | 'read.ledgerTransaction' | 'export.billing'
  | 'update.ledgerAdjustmentType' | 'update.ledgerPaymentMethod'

const FINANZAS: Grant[] = ['update.account', 'export.billing', 'update.ledgerAdjustmentType', 'update.ledgerPaymentMethod']

export const SIN_GRANT: Record<string, Grant[]> = {
  /* Dentist: lo clínico sí; la cuenta, el export y los catálogos del Ledger, no. */
  'Bayside Dental': FINANZAS,
  /* Hygienist: registra condiciones y ve las órdenes, pero no las crea ni las mueve, no planifica procedimientos ni ve el Ledger. */
  'Riverside Care': [
    ...FINANZAS,
    'create.labOrder', 'update.labOrder', 'create.prescription', 'update.prescription', 'create.referral', 'update.referral',
    'create.patientProcedure', 'create.ledgerTransaction', 'read.ledgerTransaction',
  ],
}
