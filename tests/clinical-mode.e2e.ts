import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Clinical Mode, el flujo que más se tocó: cargar un procedimiento desde DentAssmt con el drawer de tres pasos. */

test('la app abre en el dashboard', async ({ app, screen }) => {
  await app.open('/')
  await expect(screen.getByRole('link', /patients/i).first()).toBeVisible()
})

test('Add procedure carga un D0120 desde DentAssmt', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('button', 'Add Procedure').tap()

  const drawer = screen.getByRole('dialog', 'New Procedure')
  await expect(drawer).toBeVisible()
  await drawer.getByRole('button', /^D0120\s*-/).first().tap()
  // Sin superficie, Procedure ya es el último paso antes de guardar: el botón dice Save.
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/D0120 charted as planned/)).toBeVisible()
  // Al guardar el procedimiento aparecen los pasos para vincularlo.
  await expect(drawer.getByText('You can link clinical findings that may be resolved by this procedure.')).toBeVisible()
  await drawer.getByRole('button', /Next step/).tap()
  // El buscador no muestra nada hasta escribir; lo elegido queda debajo con su ✕.
  await drawer.getByPlaceholder('Search by code or surface').fill('K05')
  await drawer.getByRole('button', /^K05\.31/).first().tap()
  await expect(drawer.getByRole('button', /^Remove K05\.31/).first()).toBeVisible()
  await drawer.getByRole('button', /^Save/).tap()
})

test('Surfaces aparece sólo con un procedimiento de diente + superficie', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('option', /^13$/).first().tap()
  await screen.getByRole('button', 'Add Procedure').tap()

  const drawer = screen.getByRole('dialog', 'New Procedure')
  await drawer.getByRole('button', 'D2140 on surface').tap()
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText('Apply to unset')).toBeVisible()
  // Surfaces es el último paso antes de guardar: el botón ya dice Save y, sin superficie, avisa qué falta.
  await drawer.getByRole('button', /^Save/).tap()
  await expect(drawer.getByText('Select at least one surface.')).toBeVisible()
  await drawer.getByRole('checkbox', 'Occlusal').tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/D2140 charted as planned/)).toBeVisible()
  // Al guardar el procedimiento aparecen los pasos para vincularlo.
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByRole('button', /^Save/).tap()
})

/* New Condition como red.dev (2026-11-28): la lista del examen, validada contra lo elegido en el chart, y Descriptors como
   paso opcional antes de guardar. */
test('New Condition de DentAssmt: la pieza elegida es el Selected area y Descriptors es opcional', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('option', /^14$/).first().tap()
  await screen.getByRole('button', 'Add Condition').tap()

  const drawer = screen.getByRole('dialog', 'New Condition')
  await expect(drawer.getByRole('button', 'Remove 14')).toBeVisible()
  await drawer.getByRole('option', /^Enamel caries/).tap()
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText(/tap a pill again to clear it/i)).toBeVisible()
  await drawer.getByRole('button', 'Painful').tap()
  await drawer.getByRole('button', 'Round').tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/Enamel caries charted on tooth 14/)).toBeVisible()
  await expect(screen.getByText('Descriptors: Painful, Round')).toBeVisible()

  await screen.getByRole('button', /^Actions for Tooth 14$/).tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  const editar = screen.getByRole('dialog', 'Edit finding')
  await expect(editar.getByText('14 · Permanent')).toBeVisible()
  await editar.getByLabel('Notes').fill('Check again at next visit.')
  await editar.getByRole('button', /^Save/).tap()
  await expect(screen.getByText('Descriptors: Painful, Round')).toBeVisible()

  /* Discard cierra el finding: después sólo se puede editar (CON-1451; clinical-mode.md, 2026-12-28). */
  await screen.getByRole('button', /^Actions for Tooth 14$/).tap()
  await screen.getByRole('menuitem', 'Discard').tap()
  await screen.getByRole('dialog', 'Discard finding').getByRole('button', 'Confirm').tap()
  await screen.getByRole('button', /^Actions for Tooth 14$/).tap()
  await expect(screen.getByRole('menuitem')).toHaveCount(1)
  await expect(screen.getByRole('menuitem', 'Edit')).toBeVisible()
})

/* Con un cuadrante elegido, un procedimiento de arcada frena con el Validation warning de red.dev. */
test('New Procedure: el área elegida no coincide con la del procedimiento', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('button', 'Q1').tap()
  await screen.getByRole('button', 'Add Procedure').tap()

  const drawer = screen.getByRole('dialog', 'New Procedure')
  await expect(drawer.getByRole('button', 'Remove Q1')).toBeVisible()
  await drawer.getByRole('button', /^D5110\s*-/).first().tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/does not match the anatomical configuration/)).toBeVisible()
})

test('Overview: el chart de DentAssmt muestra la última condición y sigue a Add condition', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await expect(screen.getByText(/Last Condition: Caries/)).toBeVisible()
  await expect(screen.getByText('Last update: 06/20/2025')).toBeVisible()

  // Show details lleva a DentAssmt con la pieza elegida, donde se carga otra con Add Condition.
  await screen.getByRole('button', 'Show details').tap()
  await screen.getByRole('button', 'Add Condition').tap()
  const drawer = screen.getByRole('dialog', 'New Condition')
  await drawer.getByRole('option', /^Dental plaque on tooth/).tap()
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/Dental plaque on tooth charted on/)).toBeVisible()

  await screen.getByRole('tab', 'Overview').tap()
  await expect(screen.getByText(/Last Condition: Dental plaque on tooth/)).toBeVisible()
})

/* Periodontal como red.dev: selector de exámenes con New exam, Maxilar / Mandibular y cada examen con su sondaje. */
test('Periodontal: el examen de octubre trae su sondaje y New exam arranca en blanco', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Periodontal')
  await expect(screen.getByText('To record findings, a periodontal exam must exist.')).toBeVisible()
  await screen.getByRole('button', /01\/16\/2026/).first().tap()
  await screen.getByRole('button', '10/13/2025 12:51 PM').last().tap()
  await screen.getByRole('button', 'Periodontal summary').tap()
  await expect(screen.getByText('26.7%').last()).toBeVisible()
  await screen.getByRole('button', 'Periodontal summary').tap()

  // New exam abre un borrador en blanco: el examen existe recién con Save measures (red.dev).
  await screen.getByRole('button', 'New exam').tap()
  await expect(screen.getByRole('button', 'Add Condition')).toHaveCount(0)
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText(/Periodontal exam saved on/)).toBeVisible()
  await screen.getByRole('button', 'Periodontal summary').tap()
  await expect(screen.getByText('26.7%')).toHaveCount(0)
  await screen.getByRole('button', 'Periodontal summary').tap()

  await screen.getByRole('tab', 'Mandibular').tap()
  await expect(screen.getByText('Lingual PD').first()).toBeVisible()
})

test('CC y TR siguen a los workflows de Treatment: completar Triage pone TR en verde', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await expect(screen.getByRole('button', 'Chief Complaint: completed').first()).toBeVisible()
  await screen.getByRole('button', 'Triage: not completed').first().tap()
  await screen.getByRole('button', 'Answer in treatment').tap()

  // Sin encuentro se contesta pero no se guarda (red.dev: "Encounter required").
  await expect(screen.getByText('Encounter required')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await screen.getByRole('button', /Start encounter/).first().tap()
  await expect(screen.getByText('Encounter required')).toHaveCount(0)
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Answer the required questions to save this step.')).toBeVisible()
  for (const pregunta of [/traveled/, /first visit/, /unsafe/, /in any danger/, /alcohol/, /dental emergency/]) {
    await screen.getByRole('group', pregunta).getByRole('button', 'No').tap()
  }
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Triage completed.')).toBeVisible()
  await expect(screen.getByRole('button', 'Triage: completed').first()).toBeVisible()
})

/* La tabla ya no va abajo del chart: el Overview entra en la pantalla y la tabla flota desde View problem list
   (clinical-mode.md, 2026-10-29). */
test('la tabla del Overview flota desde View problem list y tiene Problem list y Procedures', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await expect(screen.getByText('Generally unwell')).toHaveCount(0)
  await screen.getByRole('button', 'View problem list').tap()
  await expect(screen.getByText('Generally unwell')).toBeVisible()
  await screen.getByRole('tab', 'Procedures').tap()
  await expect(screen.getByText(/D0220 - Intraoral/)).toBeVisible()
})

test('Create Narrative arma el borrador con lo guardado de Chief Complaint', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Chief Complaint: completed').first().tap()
  await screen.getByRole('button', 'Open in treatment').tap()
  await screen.getByRole('button', 'Create Narrative').tap()
  const editor = screen.getByRole('dialog', 'AI narrative editor')
  await expect(editor.getByText(/Original clinical draft/)).toBeVisible()
  await expect(editor.getByRole('button', /Apply changes/)).toBeDisabled()
})

test('el detalle de un procedimiento lleva a su caso y a su hallazgo', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'View problem list').tap()
  await screen.getByRole('tab', 'Procedures').tap()
  await screen.getByText(/D7286 - Incisional biopsy/).tap()
  await expect(screen.getByRole('button', /View full record/)).toHaveCount(0)
  await expect(screen.getByRole('button', 'Collapse all')).toBeVisible()
  // El hallazgo vinculado abre Problem list con esa fila desplegada.
  await screen.getByRole('button', /^Abscess \(morphologic abnormality\) · Soft palate/).tap()
  await expect(screen.getByRole('tab', 'Problem list')).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByText('Source exam')).toBeVisible()

  await screen.getByRole('tab', 'Procedures').tap()
  await screen.getByText(/D7140 - Extraction/).tap()
  await screen.getByRole('button', /^Bridge Option/).tap()
  await expect(screen.getByRole('button', /Bridge Option, Accepted/)).toBeVisible()
})

/* Lab order sobre la tabla estándar: Filter filtra por estado; el flujo completo está en registros-clinicos.e2e.ts. */
test('Lab order filtra por estado', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('tab', 'Records').tap()
  await screen.getByRole('button', 'Lab order').tap()
  await expect(screen.getByText(/Showing 1 to 10 of 15 results/)).toBeVisible()

  await screen.getByRole('button', 'Filter lab orders').tap()
  await screen.getByRole('menuitemcheckbox', /Requested/).tap()
  await screen.getByRole('menuitemcheckbox', /Requested/).press('Escape')
  await expect(screen.getByText(/Showing 1 to 2 of 2 results/)).toBeVisible()
})

/* Procedures del Overview con el menú de CON-4052 y el consentimiento del procedimiento (prototipo de Julián). */
test('Procedures: Start bloqueado mientras el caso no está aceptado o espera el consentimiento', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'View problem list').tap()
  await screen.getByRole('tab', 'Procedures').tap()
  // Su caso está en Presented: Planned no tiene Start y Complete está bloqueado.
  await screen.getByPlaceholder('Search problem list').fill('D2740')
  await screen.getByRole('button', /Actions for D2740/).tap()
  await expect(screen.getByRole('menuitem', /Start/)).toHaveCount(0)
  await expect(screen.getByRole('menuitem', /Complete/)).toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', /Edit/).press('Escape')
  // Waiting for consent: Start bloqueado.
  await screen.getByPlaceholder('Search problem list').fill('D2391')
  await screen.getByRole('button', /Actions for D2391/).tap()
  await expect(screen.getByRole('menuitem', /Start/)).toHaveAttribute('aria-disabled', 'true')
})

test('Procedures: Start con la firma pendiente, Cancel no cambia nada y Continue sigue sin firmar', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'View problem list').tap()
  await screen.getByRole('tab', 'Procedures').tap()
  await screen.getByPlaceholder('Search problem list').fill('D2950')
  await screen.getByRole('button', /Actions for D2950/).tap()
  await screen.getByRole('menuitem', /Start/).tap()
  const dialogo = screen.getByRole('dialog', 'Consent required')
  await expect(dialogo.getByText(/A consent document already exists/)).toBeVisible()
  await expect(dialogo.getByRole('button', /View consent/)).toBeVisible()
  await dialogo.getByRole('button', 'Cancel').tap()
  await expect(screen.getByRole('dialog', 'Consent required')).toHaveCount(0)

  await screen.getByRole('button', /Actions for D2950/).tap()
  await screen.getByRole('menuitem', /Start/).tap()
  await screen.getByRole('button', 'Continue without signed consent').tap()
  await expect(screen.getByText(/D2950 moved to In progress\. Consent signature pending\./)).toBeVisible()
  await expect(screen.getByRole('cell', 'In progress')).toBeVisible()
})

test('Procedures: Edit abre Edit procedure, guarda la nota y Refer pide confirmar', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'View problem list').tap()
  await screen.getByRole('tab', 'Procedures').tap()
  await screen.getByPlaceholder('Search problem list').fill('D2954')
  await screen.getByRole('button', /Actions for D2954/).tap()
  await screen.getByRole('menuitem', /Edit/).tap()
  // El mismo Edit procedure del examen, con el estimado en su pestaña (2026-11-25).
  const editar = screen.getByRole('dialog', 'Edit procedure')
  await editar.getByLabel('Notes').fill('Wait for the core buildup to set.')
  await editar.getByRole('button', /^Save/).tap()
  await expect(screen.getByRole('button', /Note: Wait for the core buildup to set\./)).toBeVisible()

  await screen.getByRole('button', /Actions for D2954/).tap()
  await screen.getByRole('menuitem', /Refer/).tap()
  const dialogo = screen.getByRole('dialog', 'Refer procedure')
  await expect(dialogo.getByText(/from Pending to Referred/)).toBeVisible()
  await dialogo.getByRole('button', 'Refer').tap()
  await expect(screen.getByText(/D2954 moved to Referred\./)).toBeVisible()
})

/* Extraoral: el gráfico de regiones reemplaza el odontograma. Add condition abre el drawer propio (por región, no por
   diente), con lo ya elegido en el gráfico. */
test('Extraoral: elegir regiones en el gráfico y cargar una condition', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Extraoral').tap()

  await screen.getByRole('button', /^Scalp$/).tap()
  await screen.getByRole('button', /^Right forehead$/).first().tap()
  await screen.getByRole('button', 'Add Condition').tap()

  const drawer = screen.getByRole('dialog', 'New condition')
  await expect(drawer.getByText('Scalp')).toBeVisible()
  await expect(drawer.getByText('Right forehead')).toBeVisible()
  await drawer.getByPlaceholder('Search conditions').fill('Atro')
  await drawer.getByRole('button', /^Atrophy/).tap()
  await drawer.getByRole('button', /select descriptors/i).tap()
  await drawer.getByRole('button', 'Painful').tap()
  await drawer.getByRole('button', /^Save/).tap()

  await expect(screen.getByText(/Atrophy charted on Scalp, Right forehead/)).toBeVisible()
  await expect(screen.getByText('Condition: Atrophy (morphologic abnormality)')).toBeVisible()
  await expect(screen.getByText('Descriptors: Painful')).toBeVisible()
})

/* Intraoral: el mismo Add condition por región que Extraoral. Sin región elegida, Add condition y Add procedure no
   abren: avisan que hay que elegir una (red.dev, 2026-10-28). */
test('Intraoral: sin región elegida no deja cargar; con una, la condition va a esa región', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Intraoral').tap()

  await screen.getByRole('button', 'Add Condition').tap()
  await expect(screen.getByText('Select at least one area on the chart to add a condition.')).toBeVisible()
  await expect(screen.getByRole('dialog', 'New condition')).toHaveCount(0)
  await screen.getByRole('button', 'Add Procedure').tap()
  await expect(screen.getByText('Select at least one area on the chart to add a procedure.')).toBeVisible()
  await expect(screen.getByRole('dialog', 'New Procedure')).toHaveCount(0)

  await screen.getByRole('button', /^Left hard palate$/).tap()
  await screen.getByRole('button', 'Add Condition').tap()
  const drawer = screen.getByRole('dialog', 'New condition')
  await expect(drawer.getByText('Left hard palate')).toBeVisible()
  await drawer.getByPlaceholder('Search conditions').fill('Absc')
  await drawer.getByRole('button', /^Abscess/).tap()
  await drawer.getByRole('button', /select descriptors/i).tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/Abscess charted on Left hard palate/)).toBeVisible()

  // Edit finding: el área con el tipo con que se guardó (CON-3700) y los descriptores en su pestaña.
  await screen.getByRole('button', /^Actions for Left hard palate$/).tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  const editar = screen.getByRole('dialog', 'Edit finding')
  await expect(editar.getByText('Intraoral').first()).toBeVisible()
  await editar.getByRole('tab', 'Descriptors').tap()
  await expect(editar.getByText('Selected descriptors')).toBeVisible()
})

/* Extraoral: Add procedure se carga sobre las regiones elegidas, no sobre un diente (red.dev, 2026-10-28). */
test('Extraoral: Add procedure va a la región elegida en el gráfico', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Extraoral').tap()
  await screen.getByRole('button', /^Scalp$/).tap()
  await screen.getByRole('button', 'Add Procedure').tap()

  const nuevo = screen.getByRole('dialog', 'New Procedure')
  await expect(nuevo.getByRole('button', 'Remove Scalp')).toBeVisible()
  await nuevo.getByRole('button', /^D0120\s*-/).first().tap()
  await nuevo.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/D0120 charted as planned on Scalp/)).toBeVisible()
  await nuevo.getByRole('button', 'Close').tap()

  await screen.getByRole('button', /^Actions for Scalp$/).first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  const editar = screen.getByRole('dialog', 'Edit procedure')
  await expect(editar.getByText('Extraoral').first()).toBeVisible()
})

/* Edit procedure (Figma 5294:85084): tres pestañas; Findings y Diagnostic traen lo vinculable y un solo Save guarda todo. */
test('Edit procedure: pestañas General information, Findings y Diagnostic', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('option', /^13$/).first().tap()
  await screen.getByRole('button', 'Add Procedure').tap()
  const nuevo = screen.getByRole('dialog', 'New Procedure')
  await nuevo.getByRole('button', /^D2740\s*-/).first().tap()
  await nuevo.getByRole('button', /^Save/).tap()
  await nuevo.getByRole('button', 'Close').tap()

  await screen.getByRole('button', /^Actions for Tooth 13$/).tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  const editar = screen.getByRole('dialog', 'Edit procedure')
  await expect(editar.getByText('Creation date')).toBeVisible()
  await expect(editar.getByText('Fee')).toBeVisible()
  // El área de tratamiento con que se guardó (CON-3700): D2740 sobre la pieza 13, la elegida en el chart.
  await expect(editar.getByText(/^Tooth$/)).toBeVisible()
  await editar.getByRole('tab', 'Findings').tap()
  await expect(editar.getByText('Link findings')).toBeVisible()
  await editar.getByRole('tab', 'Diagnostic').tap()
  await expect(editar.getByText('Link diagnosis')).toBeVisible()
  // Link findings y Link diagnosis arrancan con uno cargado y sin bajada.
  await editar.getByRole('tab', 'Findings').tap()
  await expect(editar.getByText('Linked findings')).toBeVisible()
  await editar.getByRole('tab', 'Diagnostic').tap()
  await expect(editar.getByText('Linked diagnoses')).toBeVisible()
  // Estimate (CON-4211): un monto del seguro que supera el cargo no deja guardar.
  await editar.getByRole('tab', 'Estimate').tap()
  await expect(editar.getByText('Outstanding insurance estimates')).toBeVisible()
  await editar.getByRole('checkbox', 'Calculate insurance estimates automatically').tap()
  await editar.getByLabel('Primary insurance portion').fill('99999')
  await editar.getByLabel('Primary insurance portion').press('Tab')
  await editar.getByRole('button', /^Save/).tap()
  await expect(editar.getByText(/can't add up to more than the amount charged/)).toBeVisible()
  await editar.getByLabel('Primary insurance portion').fill('10')
  await editar.getByLabel('Primary insurance portion').press('Tab')
  await editar.getByRole('button', /^Save/).tap()
  await expect(screen.getByRole('dialog', 'Edit procedure')).toHaveCount(0)
})

/* Problem List: Edit del ⋮ abre el mismo Edit finding del examen (2026-11-25). */
test('Problem list: Edit abre Edit finding y guarda la nota', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'View problem list').tap()
  await screen.getByPlaceholder('Search problem list').fill('calculus')
  await screen.getByRole('button', /Actions for Dental calculus/).first().tap()
  await screen.getByRole('menuitem', /Edit/).tap()
  const editar = screen.getByRole('dialog', 'Edit finding')
  await expect(editar.getByText('22 · Permanent')).toBeVisible()
  await editar.getByLabel('Notes').fill('Scaling done on the lingual side.')
  await editar.getByRole('button', /^Save/).tap()
  await expect(screen.getByRole('button', /Note: Scaling done on the lingual side\./)).toBeVisible()
})

/* New procedure: el buscador es independiente de la lista (red.dev): busca en todo el catálogo y elegir un resultado lo
   marca en la lista, sin filtrarla. */
test('New procedure: el buscador independiente elige un procedimiento de la lista', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', 'Dental assessment').first().tap()
  await screen.getByRole('option', /^13$/).first().tap()
  await screen.getByRole('button', 'Add Procedure').tap()
  const drawer = screen.getByRole('dialog', 'New Procedure')
  await drawer.getByPlaceholder('Search by code or description').fill('crown')
  await drawer.getByRole('button', /^D2740 - Crown.*Quadrant/).tap()
  await expect(drawer.getByRole('button', /^D0120\s*-/).first()).toBeVisible()
  await drawer.getByRole('button', 'D2740 on tooth').tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText(/D2740 charted as planned/)).toBeVisible()
})

/* El encuentro como el botón de red.dev (CON-1612; clinical-mode.md, 2026-11-30): en curso se pausa o se da el alta, en
   pausa se retoma con Resume encounter, y con el alta el botón se va. */
test('el encuentro empieza, se pausa, se retoma y se da el alta desde su menú', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode')
  await screen.getByRole('button', /Start encounter/).first().tap()
  await expect(screen.getByRole('button', /Complete encounter/).first()).toBeVisible()
  await screen.getByRole('button', 'Encounter options').tap()
  await screen.getByRole('menuitem', /Pause encounter/).tap()
  await expect(screen.getByRole('button', /Resume encounter/).first()).toBeVisible()
  await screen.getByRole('button', 'Encounter options').tap()
  await expect(screen.getByRole('menuitem', /Complete encounter/)).toHaveCount(0)
  await screen.getByRole('menuitem', /Discharge patient/).tap()
  await expect(screen.getByText('The encounter has been updated to Discharged.')).toBeVisible()
  await expect(screen.getByRole('button', /Start encounter|Complete encounter|Resume encounter/)).toHaveCount(0)
})

/* Planned: el menú cancela el encuentro con un motivo obligatorio, como red.dev; cancelado, no hay botón. */
test('Cancel encounter pide un motivo y saca el botón', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode')
  await screen.getByRole('button', 'Encounter options').tap()
  await screen.getByRole('menuitem', /Cancel encounter/).tap()
  const dialogo = screen.getByRole('dialog', 'Cancel encounter')
  await dialogo.getByRole('button', 'Confirm').tap()
  await expect(dialogo.getByText('A reason is required.')).toBeVisible()
  await dialogo.getByRole('button', 'Reason').tap()
  await dialogo.getByRole('button', 'Patient illness').tap()
  await dialogo.getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The encounter has been updated to Cancelled.')).toBeVisible()
  await expect(screen.getByRole('button', /Start encounter/)).toHaveCount(0)
})

/* CON-4153: Complete encounter abre End Encounter con los procedimientos del turno. Las fases van en orden en el mismo
   encuentro, completar antes de tiempo pide confirmación y el historial muestra lo registrado; Edit y el historial se
   abren en el mismo drawer (clinical-mode.md, 2026-11-25 y 2026-11-27). */
test('End Encounter registra fases en orden, completa antes de tiempo y cierra el encuentro', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode')
  await screen.getByRole('button', /Start encounter/).first().tap()
  await screen.getByRole('button', /Complete encounter/).first().tap()
  const drawer = screen.getByRole('dialog', 'End Encounter')
  await expect(drawer.getByRole('listitem')).toHaveCount(5)
  await expect(drawer.getByText(/Appointment procedures/)).toHaveCount(0)

  // El implante, de tres fases: Start procedure, y en el mismo encuentro la fase 2 y el cierre.
  await drawer.getByRole('button', 'Start procedure').tap()
  await expect(screen.getByText(/Phase 1 completed\. Phase 2 is now available/)).toBeVisible()
  await expect(drawer.getByRole('button', 'Complete phase 2')).toHaveCount(2)

  // La endodoncia termina en la fase 2 de 4: Cancel no cambia nada; confirmar la deja Completed.
  await drawer.getByRole('button', 'Actions for Endodontic therapy, molar tooth').tap()
  await screen.getByRole('menuitem', /^Complete$/).tap()
  const confirmar = screen.getByRole('dialog', 'Complete procedure?')
  await expect(confirmar.getByText(/It will finish at phase 2 of 4/)).toBeVisible()
  await confirmar.getByRole('button', 'Cancel').tap()
  await expect(drawer.getByRole('button', 'Complete phase 2')).toHaveCount(2)
  await drawer.getByRole('button', 'Actions for Endodontic therapy, molar tooth').tap()
  await screen.getByRole('menuitem', /^Complete$/).tap()
  await screen.getByRole('dialog', 'Complete procedure?').getByRole('button', 'Complete procedure').tap()
  await expect(drawer.getByText(/Last completed: phase 2 of 4 · Completed early/)).toBeVisible()

  // El historial: sólo lo registrado, con la nota de cada encuentro.
  await drawer.getByRole('button', 'Actions for Endodontic therapy, molar tooth').tap()
  await screen.getByRole('menuitem', /View history/).tap()
  const historial = screen.getByRole('dialog', 'Execution history')
  await expect(historial.getByRole('row')).toHaveCount(3)
  await expect(historial.getByText('Finished')).toBeVisible()
  // Se abre en el mismo drawer: no hay otro encima, y Back vuelve a la lista.
  await expect(screen.getByRole('dialog')).toHaveCount(1)
  await historial.getByRole('button', 'Back').tap()
  await expect(drawer.getByRole('listitem')).toHaveCount(5)

  // Edit es el Edit procedure de las tablas, también en el mismo drawer; Save vuelve a la lista con lo guardado.
  await drawer.getByRole('button', 'Actions for Endodontic therapy, molar tooth').tap()
  await screen.getByRole('menuitem', /^Edit$/).tap()
  const editar = screen.getByRole('dialog', 'Edit procedure')
  await expect(screen.getByRole('dialog')).toHaveCount(1)
  await expect(editar.getByRole('tab', 'Estimate')).toBeVisible()
  await editar.getByLabel('Notes').fill('Canals irrigated and dried.')
  await editar.getByRole('button', 'Save').tap()
  await expect(screen.getByText('D3330 updated.')).toBeVisible()
  await drawer.getByRole('button', 'Actions for Endodontic therapy, molar tooth').tap()
  await screen.getByRole('menuitem', /^Edit$/).tap()
  await expect(editar.getByLabel('Notes')).toHaveValue('Canals irrigated and dried.')
  await editar.getByRole('button', 'Cancel').tap()

  await drawer.getByRole('button', 'End Encounter').tap()
  await expect(screen.getByText('The encounter has been updated to Completed.')).toBeVisible()
  await expect(screen.getByRole('dialog', 'Encounter completed')).toBeVisible()
})

/* Vitals como red.dev (CON-1575, CON-2827 a CON-2830, CON-3188): arranca vacío, cada valor muestra su categoría de Jira, el
   BMI se calcula y Save lo suma a Vital measures (2026-11-29). */
test('Vitals: categorías de Jira, BMI calculado y Save al historial', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Vitals')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Enter at least one measurement to save.')).toBeVisible()

  await screen.getByRole('textbox', 'Systolic').fill('135')
  await screen.getByRole('textbox', 'Diastolic').fill('85')
  await expect(screen.getByText('Stage 1 HTN')).toBeVisible()
  await screen.getByRole('textbox', 'Temperature').fill('100.2')
  await expect(screen.getByText('Out of range')).toBeVisible()
  await screen.getByRole('textbox', 'Temperature').fill('120')
  await expect(screen.getByText('Temperature must be between 93.0°F and 108.0°F')).toBeVisible()
  await screen.getByRole('textbox', 'Temperature').fill('100.2')

  await screen.getByRole('textbox', 'Weight in lb').fill('180')
  await screen.getByRole('tab', 'Height').tap()
  await screen.getByLabel('Height feet').fill('5')
  await screen.getByLabel('Height inches').fill('9')
  await screen.getByRole('tab', 'BMI').tap()
  await expect(screen.getByText('26.58')).toBeVisible()
  await expect(screen.getByText('Overweight')).toBeVisible()

  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Vital measures saved.')).toBeVisible()
  await screen.getByRole('button', 'Vital measures').tap()
  const flotante = screen.getByRole('dialog', 'Vital measures')
  await expect(flotante.getByText(/Showing 1 to 10 of 15 results/)).toBeVisible()
})

/* ROS y Physical como red.dev (clinical-mode.md, 2026-12-02): Negative All Categories, Save con encuentro y la misma
   condición Positive en los dos exámenes como un solo finding. */
test('ROS: negativos, Save con encuentro y Muscle weakness compartido con Physical', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=ROS')
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await screen.getByRole('checkbox', 'Negative All Categories').tap()
  await expect(screen.getByRole('checkbox', 'Mark Category as Negative')).toHaveAttribute('aria-checked', 'true')
  await screen.getByRole('radiogroup', 'Abnormal weight gain result').getByRole('radio', 'Positive').tap()
  await expect(screen.getByRole('checkbox', 'Negative All Categories')).toHaveAttribute('aria-checked', 'false')
  await screen.getByRole('checkbox', 'Negative All Categories').tap()
  await screen.getByRole('checkbox', 'Negative All Categories').tap()
  await screen.getByRole('button', /Start encounter/).first().tap()

  await screen.getByRole('tab', 'Musculoskeletal').tap()
  await screen.getByRole('radiogroup', 'Muscle weakness result').getByRole('radio', 'Positive').tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The condition has been successfully saved to the exam.')).toBeVisible()

  await screen.getByRole('button', 'Physical').tap()
  await screen.getByRole('tab', 'Musculoskeletal').tap()
  await screen.getByRole('radiogroup', 'Muscle weakness result').getByRole('radio', 'Positive').tap()
  await screen.getByRole('button', 'Save').tap()
  // Headache ya venía compartido; Muscle weakness es el segundo.
  await expect(screen.getByText('ROS, Physical')).toHaveCount(2)
})

/* Tipo de imagen de una radiografía (clinical-mode.md, 2026-12-14): se ve sobre la placa y en cada miniatura. */
test('Radiographic dice qué es cada imagen', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Radiographic')
  await screen.getByRole('button', /Open radiographic exam from 05\/14\/2026/).tap()
  await expect(screen.getByRole('button', 'Image 1, Panoramic, 7 findings')).toBeVisible()
  await screen.getByRole('button', /^Image 2, Bitewing/).tap()
  await expect(screen.getByText(/Image 2 of 3/).first()).toBeVisible()
  await expect(screen.getByText('Bitewing').first()).toBeVisible()
})
