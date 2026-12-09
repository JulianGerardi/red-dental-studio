/* Permisos (canX). Ver design-reference/figma/README.md, "Regla: permisos". */
import { clic, pasos } from './_util.mjs'

/* Los permisos dependen de la Location y recargar vuelve a Abril: se elige desde la app y se navega sin recargar.
   Se espera a que se vaya el toast "Switched to …" (3 s) para que no entre en la primera pantalla del flujo. */
const sede = (nombre) => pasos(clic(/^Location:/), (p) => p.getByText(nombre, { exact: true }).first().click(), (p) => p.waitForTimeout(3600))
const ir = (ruta) => async (p) => {
  await p.evaluate((r) => { history.pushState({}, '', r); dispatchEvent(new PopStateEvent('popstate')) }, ruta)
  await p.waitForTimeout(800)
}
/* El motivo aparece al pasar el mouse por lo apagado. */
const motivo = (nombre, rol = 'button') => async (p) => {
  await p.getByRole(rol, { name: nombre }).first().hover({ force: true })
  await p.waitForTimeout(500)
}

export default {
  pagina: '🔒 Permissions',
  orden: 19.5,
  resumen: 'Cómo se ve lo que el usuario no puede hacer: apagado con el motivo en un tooltip, o un aviso arriba si es una ficha o una pantalla. Los permisos dependen de la Location.',
  jira: ['CON-4218', 'CON-4131'],
  flujos: [
    {
      nombre: 'Permissions — Record actions · Referral',
      rol: 'Hygienist (Riverside Care)',
      jira: ['CON-4218', 'CON-4131'],
      resumen: 'Variantes A, D y E1: New apagado, el ⋮ con las acciones apagadas (Edit queda) y la ficha de sólo lectura. Igual en Lab order y Prescription.',
      pantallas: [
        { nombre: 'New referral without permission', ruta: '/', hacer: pasos(sede('Riverside Care'), ir('/patients/1/clinical-mode?tab=Referral'), motivo('New referral')), alto: 'fijo', nota: 'New referral apagado: el tooltip dice "You don\'t have permission to create referrals."' },
        { nombre: 'Row actions without permission', hacer: pasos(clic(/Actions for referral to Dr\. Priya Shah, Pending/), motivo('Request', 'menuitem')), alto: 'fijo', nota: 'El ⋮ pide los permisos al abrirse (spinner) y se abre solo. Edit queda; Request, Cancel y Delete apagados con el motivo del backend.' },
        { nombre: 'Record · Update permission denied', hacer: (p) => p.getByRole('menuitem', { name: 'Edit' }).click({ force: true }), alto: 'fijo', nota: 'Edit abre la ficha de sólo lectura con el aviso Update permission denied. Back en vez de Cancel.' },
        { nombre: 'Record · Save disabled', hacer: async (p) => { await p.getByRole('button', { name: 'Save', exact: true }).scrollIntoViewIfNeeded(); await motivo('Save')(p) }, alto: 'fijo', nota: 'Save apagado con el mismo motivo.' },
      ],
    },
    {
      nombre: 'Permissions — Create from an exam · Add Procedure',
      rol: 'Hygienist (Riverside Care)',
      jira: ['CON-4218', 'CON-4131'],
      resumen: 'Variante C: el botón de crear desde otra pantalla se apaga con el motivo; el examen sigue igual.',
      pantallas: [
        { nombre: 'Add Procedure without permission', ruta: '/', hacer: pasos(sede('Riverside Care'), ir('/patients/1/clinical-mode'), clic('Exams', 'tab'), clic('Extraoral'), motivo('Add Procedure')), alto: 'fijo', nota: 'Add Procedure apagado: "You don\'t have permission to create patient procedures." Add Condition sigue.' },
      ],
    },
    {
      nombre: 'Permissions — Patient Ledger',
      rol: 'Hygienist (Riverside Care)',
      jira: ['CON-4218', 'CON-4131', 'CON-3517'],
      resumen: 'Sin postear ni ver movimientos en esa Location: los tres botones apagados y el aviso de lectura arriba de la tabla.',
      pantallas: [
        { nombre: 'Ledger without permission', ruta: '/', hacer: pasos(sede('Riverside Care'), ir('/patients/1/ledger'), motivo(/Patient payment/)), nota: 'Patient payment, Credit adjustment y Charge adjustment apagados con el motivo; aviso Read permission denied.' },
      ],
    },
    {
      nombre: 'Permissions — Billing export',
      rol: 'Dentist (Bayside Dental)',
      jira: ['CON-4218', 'CON-4057'],
      resumen: 'Variante D: Export CSV apagado con el motivo; el resto de Billing sigue igual.',
      pantallas: [
        { nombre: 'Export CSV without permission', ruta: '/', hacer: pasos(sede('Bayside Dental'), ir('/billing'), motivo(/Export CSV/)), nota: '"You don\'t have permission to export billing."' },
      ],
    },
    {
      nombre: 'Permissions — Settings · Account & Ledger',
      rol: 'Dentist (Bayside Dental)',
      jira: ['CON-4218', 'CON-3519', 'CON-3520'],
      resumen: 'Variantes E2 y D: la cuenta de sólo lectura con su aviso, y los switches del Ledger apagados (un tipo del sistema también, en cualquier Location).',
      pantallas: [
        { nombre: 'Account · Read-only access', ruta: '/', hacer: pasos(sede('Bayside Dental'), ir('/settings/account')), nota: 'Aviso Read-only access, los campos de sólo lectura y Save apagado. Subscription no cambia.' },
        { nombre: 'Ledger options · switches', hacer: pasos(ir('/settings/ledger'), motivo('Enable Courtesy Discount', 'switch')), nota: 'Los switches de Adjustment types apagados con "You do not have permission to update adjustment types."' },
        { nombre: 'Insurance Write-off · system type', ruta: '/settings/ledger', hacer: motivo('Enable Insurance Write-off', 'switch'), nota: 'En Abril (todos los permisos) Insurance Write-off sigue apagado: "System adjustment types cannot be deactivated."' },
      ],
    },
  ],
}
