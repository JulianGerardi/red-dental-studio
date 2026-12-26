import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Treatment plan desde el switch Exams / Records: los planes por fecha y qué se puede hacer según el estado del caso. */

test('el switch Records muestra los registros y Exams vuelve al último examen', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Intraoral').tap()
  await screen.getByRole('tab', 'Records').tap()
  for (const r of ['Treatment plan', 'Treatment', 'Patient summary', 'Lab order', 'Prescription', 'Referral']) {
    await expect(screen.getByRole('button', r)).toBeVisible()
  }
  await expect(screen.getByRole('button', 'Unassigned items')).toBeVisible()
  await expect(screen.getByRole('tab', 'Records')).toHaveAttribute('aria-selected', 'true')
  await screen.getByRole('tab', 'Exams').tap()
  await expect(screen.getByRole('button', 'Intraoral')).toHaveAttribute('aria-current', 'page')
})

test('en Planning se edita y desde Presented no', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  const planes = screen.getByRole('navigation', 'Treatment plans')

  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Periodontists Recommended')
  await planes.getByRole('button', /Periodontists Recommended, Planning/).tap()
  await planes.getByLabel('Search cases').fill('')
  await expect(planes.getByRole('button', /Periodontist Alternative, Planning/)).toBeVisible()
  // Como red.dev: New alternative case y Move to piden un encuentro en curso.
  await expect(screen.getByRole('button', /New alternative case/)).toBeDisabled()
  await expect(screen.getByRole('button', /Move to/)).toBeDisabled()
  await expect(screen.getByText('Drag procedure here to create new visit')).toBeVisible()

  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Crown Option')
  await planes.getByRole('button', /Crown Option, Presented/).tap()
  await planes.getByLabel('Search cases').fill('')
  await expect(screen.getByText('Crown Option').first()).toBeVisible()
  await expect(screen.getByRole('button', /Move to/)).toBeDisabled()
  await expect(screen.getByText('Drag procedure here to create new visit')).toHaveCount(0)
  await expect(screen.getByText(/You cannot create new visits on a treatment plan that has already been presented/)).toBeVisible()
  // Preview, como red.dev: el consentimiento del caso sin firmas.
  await screen.getByRole('button', 'Preview').tap()
  await expect(screen.getByRole('heading', 'Informed Consent for Dental Treatment – Crown Option')).toBeVisible()
  await screen.getByRole('button', 'Back to case').tap()
})

/* Expire y Cancel, como red.dev: con lab orders o referrals en Requested no se confirman (clinical-mode.md, 2026-11-29). */
test('Expire pide resolver los lab orders y referrals activos', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c3')
  await screen.getByRole('button', 'Actions for this case').tap()
  await screen.getByRole('menuitem', 'Expire').tap()
  const dialogo = screen.getByRole('dialog', 'Expire treatment plan')
  await expect(dialogo.getByText(/Resolve all items below before you can confirm the expiry/)).toBeVisible()
  await expect(dialogo.getByRole('button', 'Confirm (Resolve items first)')).toBeDisabled()
  await dialogo.getByRole('button', 'Cancel').tap()
})

test('las filas de las visitas se marcan y el menú cambia con el estado', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  const planes = screen.getByRole('navigation', 'Treatment plans')
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Periodontists Recommended')
  await planes.getByRole('button', /Periodontists Recommended, Planning/).tap()
  await planes.getByLabel('Search cases').fill('')

  await screen.getByRole('checkbox', 'Select all procedures').first().tap()
  await expect(screen.getByText('4 selected')).toBeVisible()
  await screen.getByRole('button', 'Clear').tap()

  await screen.getByRole('button', 'Actions for this case').tap()
  // Delete del caso (grupo Case) y del tratamiento (grupo Treatment): los textos sólo nombran la acción.
  await expect(screen.getByRole('menuitem', /^Delete$/)).toHaveCount(2)
  await expect(screen.getByRole('menuitem', /^Present$/)).toBeVisible()
})

/* CON-4052: el menú ⋮ según el estado del procedimiento y del plan. Antes de aceptar, Complete está pero bloqueado; en
   Waiting for consent, Start y Complete también; con el plan aceptado, Complete pasa por el consentimiento. */
test('Complete bloqueado mientras se planea o espera el consentimiento; aceptado pide Consent required', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  const planes = screen.getByRole('navigation', 'Treatment plans')

  // Planning: Complete deshabilitado, sin Start, con Delete; sin columna Consent.
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Periodontists Recommended')
  await planes.getByRole('button', /Periodontists Recommended, Planning/).tap()
  await planes.getByLabel('Search cases').fill('')
  await expect(screen.getByRole('columnheader', 'Consent')).toHaveCount(0)
  await screen.getByRole('button', /Actions for D0120/).first().tap()
  await expect(screen.getByRole('menuitem', /Complete/)).toHaveAttribute('aria-disabled', 'true')
  await expect(screen.getByRole('menuitem', /Start/)).toHaveCount(0)
  await screen.getByRole('menuitem', /Delete/).press('Escape')

  // Presented: igual que Planning.
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Crown Option')
  await planes.getByRole('button', /Crown Option, Presented/).tap()
  await planes.getByLabel('Search cases').fill('')
  await expect(screen.getByRole('columnheader', 'Consent')).toHaveCount(0)
  await screen.getByRole('button', /Actions for D0120/).first().tap()
  await expect(screen.getByRole('menuitem', /Complete/)).toHaveAttribute('aria-disabled', 'true')
  await expect(screen.getByRole('menuitem', /Start/)).toHaveCount(0)
  await screen.getByRole('menuitem', /Delete/).press('Escape')

  // Waiting for consent: Start y Complete deshabilitados, sin Delete.
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Restorative Plan')
  await planes.getByRole('button', /Restorative Plan, Waiting for consent/).tap()
  await planes.getByLabel('Search cases').fill('')
  await screen.getByRole('button', /Actions for D2392/).tap()
  await expect(screen.getByRole('menuitem', /Start/)).toHaveAttribute('aria-disabled', 'true')
  await expect(screen.getByRole('menuitem', /Complete/)).toHaveAttribute('aria-disabled', 'true')
  await expect(screen.getByRole('menuitem', /Delete/)).toHaveCount(0)
  await screen.getByRole('menuitem', /Edit/).press('Escape')

  // Aceptado: Complete con el consentimiento sin generar (D2954) lo manda y sigue.
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Endodontic Treatment')
  await planes.getByRole('button', /Endodontic Treatment, Accepted/).tap()
  await planes.getByLabel('Search cases').fill('')
  await screen.getByRole('button', /Complete D2954/).tap()
  const dialogo = screen.getByRole('dialog', 'Consent required')
  await expect(dialogo.getByText(/This procedure requires a consent document/)).toBeVisible()
  await expect(dialogo.getByText(/Case: Endodontic Treatment/)).toBeVisible()
  await dialogo.getByRole('button', 'Send consent and sign later').tap()
  await expect(screen.getByText(/Procedure completed\. Consent sent to the patient\./)).toBeVisible()
  await expect(screen.getByRole('button', /Open consent for D2954: Requested/)).toBeVisible()
})

/* Sign now lleva al consentimiento (no abre un drawer); ahí se firma en el pop up del portal y, con las dos firmas, se
   confirma el Start; el plan aceptado pasa a In progress. */
test('Start con Sign now lleva al consentimiento, se firma ahí y deja el plan In progress', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c5')
  await screen.getByRole('button', /Actions for D2950/).tap()
  await screen.getByRole('menuitem', /Start/).tap()
  await screen.getByRole('button', 'Sign now').tap()
  await expect(screen.getByRole('heading', /Procedure Consent - D2950/)).toBeVisible()
  await expect(screen.getByText('Sign to start this procedure')).toBeVisible()
  // Como red.dev: el consentimiento del procedimiento lo firma el paciente.
  await screen.getByRole('button', /Patient signature/).tap()
  const paciente = screen.getByRole('dialog', 'Patient signature')
  await expect(paciente.getByText('Secure signing portal')).toBeVisible()
  await paciente.getByRole('button', /Adopt and sign/).tap()
  const firmado = screen.getByRole('dialog', 'Consent signed')
  await firmado.getByRole('button', 'Confirm Start').tap()
  await expect(screen.getByText(/Procedure started\. Consent signed\./)).toBeVisible()
  await expect(screen.getByRole('button', /Open consent for D2950: Accepted/)).toBeVisible()
  await expect(screen.getByText('In progress').first()).toBeVisible()
})

/* Back del consentimiento que vino de Sign now: el procedimiento queda como estaba. El paciente había rechazado el
   anterior (Rejected): Sign now pide uno nuevo, que queda Requested (CON-4119). */
test('Sign now y Back deja el procedimiento sin cambios', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c5')
  await screen.getByRole('button', /Actions for D2750/).tap()
  await screen.getByRole('menuitem', /Start/).tap()
  await screen.getByRole('button', 'Sign now').tap()
  await expect(screen.getByRole('heading', /Procedure Consent - D2750/)).toBeVisible()
  await screen.getByRole('button', 'Back').tap()
  await expect(screen.getByText(/The procedure has not changed/).first()).toBeVisible()
  await expect(screen.getByRole('button', /Open consent for D2750: Requested/)).toBeVisible()
})

/* CON-4119: los estados de la columna Consent. Not required es texto, sin tooltip ni nada que abrir; Not generated
   avisa cuándo se genera; Rejected y Discarded abren el documento, que ya no se firma. */
test('la columna Consent muestra los estados de CON-4119', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c5')
  for (const estado of ['D2950: Requested', 'D3330: Accepted', 'D2954: Not generated', 'D2750: Rejected']) {
    await expect(screen.getByRole('button', new RegExp(`Open consent for ${estado}`))).toBeVisible()
  }
  await expect(screen.getByText('Not required')).toBeVisible()
  await expect(screen.getByRole('button', /Open consent for D0230/)).toHaveCount(0)
  await screen.getByRole('button', /Open consent for D2954: Not generated/).tap()
  await expect(screen.getByText(/Consent will be automatically generated 24h before the appointment, or when starting\/completing the procedure\./).first()).toBeVisible()

  await screen.getByRole('button', /Open consent for D2750: Rejected/).tap()
  await expect(screen.getByRole('heading', /Procedure Consent - D2750/)).toBeVisible()
  await expect(screen.getByText(/Consent rejected by patient\. It can no longer be signed\./)).toBeVisible()
  await expect(screen.getByRole('button', /Patient signature/)).toHaveCount(0)

  // El plan cancelado después de aceptar: sus consentimientos quedaron Discarded.
  await app.open('/patients/patient-0001/clinical-mode?case=c10')
  await expect(screen.getByRole('button', /Open consent for D9972: Discarded/).first()).toBeVisible()
})

/* La columna Consent: con documento abre el consentimiento, donde firman paciente y provider. */
test('la columna Consent abre el consentimiento y ahí firma el paciente', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c3')
  await screen.getByRole('button', /Open consent for D2391: Requested/).tap()
  await expect(screen.getByRole('heading', /Procedure Consent - D2391/)).toBeVisible()
  // Como red.dev: sólo Patient signature, sin casillas previas.
  await expect(screen.getByRole('button', /Provider signature/)).toHaveCount(0)
  await screen.getByRole('button', /Patient signature/).tap()
  const paciente = screen.getByRole('dialog', 'Patient signature')
  await expect(paciente.getByLabel('Initials')).toHaveValue('JP')
  await paciente.getByRole('button', /Adopt and sign/).tap()
  await screen.getByRole('button', 'Back').tap()
  await expect(screen.getByRole('button', /Open consent for D2391: Accepted/)).toBeVisible()
})

/* Consent history, como red.dev: un popover con las versiones del consentimiento del caso. */
test('el historial del consentimiento lista sus versiones', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c5')
  await screen.getByRole('button', 'Consent history').tap()
  const historial = screen.getByRole('dialog', 'Consent history')
  await expect(historial.getByText('Version 3')).toBeVisible()
  await expect(historial.getByText('Version 1')).toBeVisible()
})

/* El menú ⋮ en un caso: Delete pregunta el alcance; Delete from Tx lo pasa a Unassigned. */
test('Remove from case lo deja en Unassigned', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c1')
  await screen.getByRole('button', /Actions for D4341/).tap()
  await screen.getByRole('menuitem', 'Remove from case').tap()
  const dialogo = screen.getByRole('dialog', 'Remove from case')
  await expect(dialogo.getByText(/so it will be removed from this case and return to Unassigned/)).toBeVisible()
  await dialogo.getByRole('button', 'Confirm').tap()
  await expect(screen.getByText(/D4341 removed from the case and moved to Unassigned\./)).toBeVisible()
  await screen.getByRole('button', 'Unassigned items').tap()
  await expect(screen.getByText(/^D4341 Periodontal scaling/)).toBeVisible()
})

/* Remove from visit y Remove from case, sólo con el caso en Planning (README, "botoneras por entidad y estado"). */
test('un caso presentado no ofrece Remove en sus procedimientos', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c4')
  await screen.getByRole('button', /Actions for D/).first().tap()
  await expect(screen.getByRole('menuitem', 'Discard')).toBeVisible()
  await expect(screen.getByRole('menuitem', /^Remove from/)).toHaveCount(0)
})

/* Cada fila se despliega con el detalle de la Problem list: en un caso, con el estado de su consentimiento. */
test('las filas del caso y las sueltas se despliegan con su detalle', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  await screen.getByText(/^D0120 Periodic oral evaluation$/).first().tap()
  await expect(screen.getByText('No treatment linked.')).toBeVisible()
  // El primero es el del rail (las fechas); el de las filas va después.
  await expect(screen.getByRole('button', 'Collapse all').last()).toBeVisible()

  const planes = screen.getByRole('navigation', 'Treatment plans')
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Restorative Plan')
  await planes.getByRole('button', /Restorative Plan, Waiting for consent/).tap()
  await planes.getByLabel('Search cases').fill('')
  await screen.getByText(/^D2391 Resin-based composite/).tap()
  await expect(screen.getByText('Procedure consent')).toBeVisible()
  await expect(screen.getByRole('button', /^Procedure Consent - D2391/)).toBeVisible()
  // El hallazgo vinculado se abre en el drawer, sin salir de Treatment plan.
  await screen.getByRole('button', /^Chronic enamel dental caries · Tooth 3/).tap()
  await expect(screen.getByRole('dialog', /Chronic enamel dental caries/)).toBeVisible()
})

/* Estimate details (CON-3710, CON-2529): el Total amount abre el desglose; si el plan cambió, se actualiza desde ahí o
   desde el aviso del caso. */
test('el Total amount de la card abre Estimate details y se actualiza', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', /Total amount .* View estimate details/).first().tap()
  await expect(screen.getByRole('heading', 'Estimate details')).toBeVisible()
  await expect(screen.getByText('Update needed').first()).toBeVisible()
  await screen.getByRole('button', /Update estimates/).tap()
  await expect(screen.getByRole('button', /Recalculate/)).toBeVisible()
  await screen.getByRole('button', 'Back to case').tap()
  await expect(screen.getByRole('button', /Ins\. est\. update available/)).toHaveCount(0)
})

test('el aviso del caso pide confirmar y desde Presented la estimación queda bloqueada', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  const planes = screen.getByRole('navigation', 'Treatment plans')
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Periodontists Recommended')
  await planes.getByRole('button', /Periodontists Recommended, Planning/).tap()
  await planes.getByLabel('Search cases').fill('')

  await screen.getByRole('button', /Ins\. est\. update available/).tap()
  await expect(screen.getByText('Insurance estimate update available')).toBeVisible()
  await screen.getByRole('button', 'Update').tap()
  await screen.getByRole('button', /Total amount .* View estimate details/).last().tap()
  await expect(screen.getByRole('button', /Recalculate/)).toBeVisible()

  await screen.getByRole('button', 'Back to case').tap()
  // Las fechas del rail arrancan plegadas: se busca el caso.
  await planes.getByLabel('Search cases').fill('Crown Option')
  await planes.getByRole('button', /Crown Option, Presented/).tap()
  await planes.getByLabel('Search cases').fill('')
  await screen.getByRole('button', /Total amount .* View estimate details/).last().tap()
  await expect(screen.getByText('Locked at presentation')).toBeVisible()
  await expect(screen.getByRole('button', /Update estimates|Recalculate/)).toHaveCount(0)
})

test('Prototype controls: el cálculo que falla deja el anterior y el escenario bloqueado no se edita', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', /Total amount .* View estimate details/).first().tap()
  await screen.getByRole('checkbox', 'Fail next calculation').tap()
  await screen.getByRole('button', /Update estimates/).tap()
  await expect(screen.getByText('Estimates couldn’t be updated')).toBeVisible()
  await screen.getByRole('button', /Retry update/).tap()
  await expect(screen.getByRole('button', /Recalculate/)).toBeVisible()

  await screen.getByRole('button', /Simulate plan change/).tap()
  await expect(screen.getByRole('button', /Update estimates/)).toBeVisible()
  await screen.getByRole('button', /Estimate scenario/).tap()
  await screen.getByRole('button', 'Presented / locked').tap()
  await expect(screen.getByText('Locked at presentation')).toBeVisible()
  await expect(screen.getByRole('button', /Update estimates|Recalculate/)).toHaveCount(0)
})

/* Prototipo de CON-4052: un suelto también pasa por su consentimiento; si el envío falla, el procedimiento no cambia. */
test('Unassigned: Complete pide el consentimiento del procedimiento suelto', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  // Como red.dev: las acciones de Unassigned piden un encuentro en curso.
  await screen.getByRole('button', 'Start encounter').tap()
  await screen.getByRole('tab', 'Records').tap()
  await screen.getByRole('button', /Actions for D2330/).tap()
  await screen.getByRole('menuitem', /Complete/).tap()
  const dialogo = screen.getByRole('dialog', 'Consent required')
  await expect(dialogo.getByText(/This procedure requires a consent document/)).toBeVisible()
  await expect(dialogo.getByText(/Case:/)).toHaveCount(0)
  await dialogo.getByRole('button', 'Send consent and sign later').tap()
  await expect(screen.getByText(/Procedure completed\. Consent sent to the patient\./)).toBeVisible()
})

test('si el consentimiento no se puede mandar, el procedimiento no cambia', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c9')
  await screen.getByRole('button', /Actions for D1110/).tap()
  await screen.getByRole('menuitem', /Start/).tap()
  const dialogo = screen.getByRole('dialog', 'Consent required')
  await dialogo.getByRole('button', 'Send consent and sign later').tap()
  await expect(dialogo.getByText(/The consent could not be sent\. The procedure has not changed\./)).toBeVisible()
  await dialogo.getByRole('button', 'Cancel').tap()
  // El documento sin mandar (PENDING interno) no se muestra: sigue Not generated (CON-4119).
  await expect(screen.getByRole('button', /Open consent for D1110: Not generated/)).toBeVisible()
})

/* Una sola card de Informed consent por caso: al cambiar de caso no se apila otra debajo (antes la key repetida del bloque
   y de la vista del caso las duplicaba). */
test('al cambiar de caso queda una sola card de Informed consent', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c5')
  await screen.getByLabel('Search cases').fill('Implant Option')
  await screen.getByRole('button', /^Implant Option, /).tap()
  await screen.getByLabel('Search cases').fill('')
  await screen.getByLabel('Search cases').fill('Bridge Option')
  await screen.getByRole('button', /^Bridge Option, /).tap()
  await screen.getByLabel('Search cases').fill('')
  await expect(screen.getByRole('button', 'Informed Consent for Dental Treatment – Bridge Option')).toHaveCount(1)
  await expect(screen.getByRole('button', /Informed Refusal of Dental Treatment/)).toHaveCount(0)
})

/* El consentimiento del caso, como red.dev: el título abre la hoja de src/pdfs (aceptación, o rechazo si el caso se
   descartó) con las firmas abajo (clinical-mode.md, 2026-11-29). */
test('el consentimiento del caso abre su documento y el caso descartado lleva el rechazo', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?case=c3')
  await screen.getByRole('button', 'Informed Consent for Dental Treatment – Restorative Plan').tap()
  await expect(screen.getByRole('heading', 'Informed Consent for Dental Treatment – Restorative Plan')).toBeVisible()
  await screen.getByRole('button', /Provider signature/).tap()
  await expect(screen.getByRole('dialog', 'Provider signature')).toBeVisible()
  await screen.getByRole('button', 'Cancel').tap()
  await screen.getByRole('button', 'Back').tap()

  await app.open('/patients/patient-0001/clinical-mode?case=c6')
  await screen.getByRole('button', 'Informed Refusal of Dental Treatment – Implant Option').tap()
  await expect(screen.getByText(/Consent discarded/)).toBeVisible()
  await expect(screen.getByRole('button', /Provider signature|Patient signature/)).toHaveCount(0)
})
