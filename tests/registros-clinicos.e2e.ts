import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* El flujo completo de Lab order, Prescription y Referral en Clinical Mode: la misma tabla, la misma ficha (New, Edit y
   sólo lectura) y la máquina de estados de cada uno, con las preguntas de red.dev y los avisos de Jira (CON-2214,
   CON-2212, CON-2321). Ver design-reference/figma/modulos/clinical-mode.md (2026-11-27). */

/* 2026-11-28: sólo Filter en la barra, Edit apagado fuera de Pending, tacho en la fila y Cancel / Confirm en azul. */
/* Sin Start encounter: en Clinical Mode estos registros no piden un encuentro abierto. */
const abrir = async (app: { open: (u: string) => Promise<unknown> }, _screen: unknown, tab: string) => {
  await app.open(`/patients/john-smith/clinical-mode?tab=${encodeURIComponent(tab)}`)
}

test('Sin encuentro abierto se crea y se edita; lo que ya no está en Pending se abre en sólo lectura', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode?tab=Prescription')
  /* En Clinical Mode nada pide un encuentro abierto: New y la ficha de una Pending se cargan igual. */
  await screen.getByRole('button', /New prescription/).tap()
  await expect(screen.getByText('Read-only mode')).toHaveCount(0)
  await expect(screen.getByRole('button', 'Save')).toBeEnabled()
  await screen.getByRole('button', 'Cancel').tap()
  /* "+N" despliega el resto de las medicaciones en la fila, sin abrir la ficha. */
  await expect(screen.getByText('Ibuprofen 400 mg')).toHaveCount(0)
  await screen.getByRole('button', /^Show 1 more medications/).first().tap()
  await expect(screen.getByText('Ibuprofen 400 mg').first()).toBeVisible()
  await expect(screen.getByRole('button', /New prescription/)).toBeVisible()
  await screen.getByRole('button', /^Actions for prescription of Chlorhexidine gluconate 0.12%/).first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByText('Read-only mode')).toHaveCount(0)
  await expect(screen.getByRole('button', 'Save')).toBeEnabled()
  await screen.getByRole('button', 'Back to prescriptions').tap()
  /* Una receta Active no se edita, con o sin encuentro: el ⋮ trae View en vez de Edit y la ficha no lleva Save (README, 2026-12-26). A la ficha se entra sólo desde el ⋮ (Julián, 2026-11-28). */
  await screen.getByRole('button', /^Actions for prescription of Ibuprofen 600 mg, Active/).tap()
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByText('This prescription cannot be edited because it is not in an editable state.')).toBeVisible()
  await expect(screen.getByRole('heading', 'View prescription')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toHaveCount(0)
  await expect(screen.getByRole('button', 'Back', { exact: true })).toBeVisible()
})

/* El paginador de todas las tablas: con más de 10 registros aparece y pasa de página, como red.dev. */
test('Las tres tablas paginan como el resto de la app', async ({ app, screen }) => {
  for (const [tab, total] of [['Lab order', 15], ['Prescription', 20], ['Referral', 14]] as const) {
    await abrir(app, screen, tab)
    await expect(screen.getByText(new RegExp(`Showing 1 to 10 of ${total} results`))).toBeVisible()
    await screen.getByRole('button', 'Next page').tap()
    await expect(screen.getByText(new RegExp(`Showing 11 to ${total} of ${total} results`))).toBeVisible()
  }
})

/* Código y nombre, como en Pending task (Abril, clinical-mode.md, 2026-12-22). */
test('La columna Procedures muestra código y nombre, y "+N" despliega el resto', async ({ app, screen }) => {
  await abrir(app, screen, 'Lab order')
  await expect(screen.getByText('D2750 - Crown – porcelain fused to high noble metal').first()).toBeVisible()
  const mas = screen.getByRole('button', /^Show \d+ more procedures: /)
  const antes = await mas.count()
  await mas.first().tap()
  await expect(mas).toHaveCount(antes - 1)
})

/* Como red.dev, la barra de la tabla trae sólo Filter (a la izquierda) y New: sin buscador ni filtro de fecha. */
test('La tabla sólo trae Filter: sin buscador ni filtro de fecha', async ({ app, screen }) => {
  for (const [tab, plural] of [['Lab order', 'lab orders'], ['Prescription', 'prescriptions'], ['Referral', 'referrals']] as const) {
    await abrir(app, screen, tab)
    await expect(screen.getByRole('button', `Filter ${plural}`)).toBeVisible()
    await expect(screen.getByRole('searchbox')).toHaveCount(0)
    await expect(screen.getByRole('button', 'Today')).toHaveCount(0)
  }
  await screen.getByRole('button', 'Filter referrals').tap()
  await screen.getByRole('menuitemcheckbox', /^Requested/).tap()
  await screen.getByRole('menuitemcheckbox', /^Requested/).press('Escape')
  await expect(screen.getByText(/Showing 1 to 2 of 2 results/)).toBeVisible()
})

test('Prescription: New valida, crea en Pending, se edita, se activa y se cancela (CON-2230, CON-2354, CON-2355)', async ({ app, screen }) => {
  await abrir(app, screen, 'Prescription')
  await expect(screen.getByText(/Showing 1 to 10 of 20 results/)).toBeVisible()
  await screen.getByRole('button', /New prescription/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Uncompleted fields')).toBeVisible()

  await screen.getByRole('button', /^Expiration date/).tap()
  await screen.getByRole('button', 'Next month').tap()
  await screen.getByRole('button', / 15, \d{4}$/).tap()
  await screen.getByPlaceholder('Search by drug name or brand name').fill('ibu')
  await screen.getByRole('button', 'Ibuprofen').tap()
  await screen.getByRole('textbox', /^Strength/).fill('400')
  await screen.getByRole('button', 'Select strength unit').tap()
  await screen.getByRole('button', 'mg').tap()
  await screen.getByRole('button', 'Select dosage form').tap()
  await screen.getByRole('button', 'Oral tablet').tap()
  await screen.getByRole('textbox', /^Quantity to dispense/).fill('20')
  await screen.getByRole('textbox', /^Dose/).fill('1')
  await screen.getByRole('button', 'Select dose unit').tap()
  await screen.getByRole('button', 'Tablets').tap()
  await screen.getByRole('button', 'Select route').tap()
  await screen.getByRole('button', 'Oral').tap()
  await screen.getByRole('button', 'Select frequency').tap()
  await screen.getByRole('button', 'Three times daily').tap()
  await screen.getByRole('textbox', /^Duration/).fill('5')
  await expect(screen.getByText('Take 1 tablet orally three times daily for 5 days').first()).toBeVisible()

  /* Una segunda medicación vacía frena el guardado y la pestaña la marca; se saca y guarda. */
  await screen.getByRole('button', /New medication/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Uncompleted fields')).toBeVisible()
  await screen.getByRole('button', /Remove medication/).tap()
  /* CON-2846: el paciente ya tiene Ibuprofen activo; con Update patient medications, Save pregunta si se reutiliza. */
  await screen.getByRole('switch', 'Update patient medications').tap()
  await screen.getByRole('button', 'Save').tap()
  await screen.getByRole('dialog', 'Medication already active').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The prescription has been successfully created.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 21 results/)).toBeVisible()

  /* Edit desde el ⋮: lo guardado está en la ficha; se cambia y vuelve a la tabla. */
  await screen.getByRole('button', /^Actions for prescription of Ibuprofen 400 mg, Pending/).tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('textbox', /^Strength/)).toHaveValue('400')
  /* Reuse ya respondió la pregunta: Update patient medications quedó sin tildar y no vuelve a preguntar. */
  await expect(screen.getByRole('switch', 'Update patient medications')).toHaveAttribute('aria-checked', 'false')
  await screen.getByRole('textbox', /^Strength/).fill('600')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The prescription has been successfully updated.')).toBeVisible()

  /* Activate desde la ficha con un cambio sin guardar y la medicación ya activa: pregunta si se reutiliza, guarda el
     cambio y sigue con la pregunta de Activate (clinical-mode.md, 2026-11-28). */
  await screen.getByRole('button', /^Actions for prescription of Ibuprofen 600 mg, Pending/).tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await screen.getByRole('switch', 'Update patient medications').tap()
  await screen.getByRole('textbox', /^Quantity to dispense/).fill('25')
  await screen.getByRole('button', /^Actions for Prescription/).tap()
  await screen.getByRole('menuitem', 'Activate').tap()
  await screen.getByRole('dialog', 'Medication already active').getByRole('button', 'Confirm').tap()
  await screen.getByRole('dialog', 'Activate prescription').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('textbox', /^Quantity to dispense/)).toHaveValue('25')
  await screen.getByRole('button', 'Back to prescriptions').tap()
  await expect(screen.getByText('The prescription has been successfully marked as Active.')).toBeVisible()
  /* El documento existe desde que está Active: el ⋮ de la fila suma View PDF (clinical-mode.md, 2026-12-22). */
  await screen.getByRole('button', /^Actions for prescription of Ibuprofen 600 mg, Active, created (?!10\/30)/).tap()
  await expect(screen.getByRole('menuitem', 'View PDF')).toBeEnabled()
  await expect(screen.getByRole('menuitem').first()).toHaveText('View')
  await expect(screen.getByRole('menuitem', 'Edit')).toHaveCount(0)
  await expect(screen.getByRole('menuitem', 'Expire')).toHaveCount(0)
  await screen.getByRole('menuitem', 'Cancel').tap()
  /* Toda pregunta se contesta con Cancel / Confirm, en azul (red.dev). */
  await screen.getByRole('dialog', 'Cancel prescription').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The prescription has been successfully marked as Canceled.')).toBeVisible()
})

test('Prescription: Filter por estado y provider, sin Expire a mano y Delete sólo en Pending (CON-2286, CON-2356)', async ({ app, screen }) => {
  await abrir(app, screen, 'Prescription')
  /* Los filtros: Status y Provider. */
  await screen.getByRole('button', 'Filter prescriptions').tap()
  await screen.getByRole('menuitemcheckbox', /^Active/).tap()
  await screen.getByRole('menuitemcheckbox', /Dr\. Daniel Anderson/).tap()
  await screen.getByRole('menuitemcheckbox', /^Active/).press('Escape')
  await expect(screen.getByText(/Showing 1 to 1 of 1 results/)).toBeVisible()
  await screen.getByRole('button', /^Actions for prescription of Ibuprofen 600 mg, Active/).tap()
  /* Expired lo pone el sistema: el ⋮ de una Active trae View PDF, Edit y Cancel (README, botoneras; clinical-mode.md, 2026-12-22). */
  await expect(screen.getByRole('menuitem')).toHaveCount(3)
  await expect(screen.getByRole('menuitem', 'Expire')).toHaveCount(0)
  await screen.getByRole('menuitem', 'Cancel').press('Escape')
  await screen.getByRole('button', /^Filter prescriptions(?! by)/).tap()
  await screen.getByRole('menuitem', 'Clear all').tap()
  await screen.getByRole('menuitemcheckbox', /^Active/).press('Escape')
  /* Delete va en el ⋮ (Julián, 2026-11-28): Pending trae Edit, Activate, Cancel y Delete; la fila no tiene tacho. */
  await expect(screen.getByRole('button', /^Delete the prescription/)).toHaveCount(0)
  await screen.getByRole('button', /^Actions for prescription of Clonazepam 1 mg, Pending/).tap()
  await screen.getByRole('menuitem', 'Delete').tap()
  await screen.getByRole('dialog', 'Delete prescription').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The prescription has been successfully deleted.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 19 results/)).toBeVisible()
  /* En un estado final el ⋮ trae sólo View, que abre la ficha en sólo lectura. */
  await screen.getByRole('button', /^Actions for prescription of .*Expired/).first().tap()
  await expect(screen.getByRole('menuitem')).toHaveCount(1)
  /* La ficha muestra el documento siempre, como red.dev: en una receta vencida está disponible (la tabla, sólo en Active). */
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByRole('button', 'PDF')).not.toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('button', 'Back to prescriptions').tap()
  /* En Pending, apagado y dice por qué. */
  await screen.getByRole('button', /^Actions for prescription of .*Pending/).first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('button', /^PDF: The document is available once the prescription is active/)).toHaveAttribute('aria-disabled', 'true')
})

test('Referral: Delete va en el ⋮ de una Pending, como en Lab order y Prescription', async ({ app, screen }) => {
  await abrir(app, screen, 'Referral')
  await expect(screen.getByRole('button', /^Delete the referral/)).toHaveCount(0)
  await screen.getByRole('button', /^Actions for referral to .*, Pending/).first().tap()
  await screen.getByRole('menuitem', 'Delete').tap()
  await screen.getByRole('dialog', 'Delete referral').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The referral has been successfully deleted.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 13 results/)).toBeVisible()
})

/* Request desde la ficha deja la orden sin edición: lo que se cambió y no se guardó sale igual en el pedido, y lo creado
   aparece en Pending tasks del paciente (clinical-mode.md, 2026-11-28). */
/* New provider valida el formato como New laboratory, y su teléfono, mail y dirección llegan al documento (Referred to). */
test('Referral: New provider valida el formato y sus datos salen en el documento', async ({ app, screen }) => {
  await abrir(app, screen, 'Referral')
  await screen.getByRole('button', /New referral/).tap()
  await screen.getByRole('button', /New provider/).tap()
  const drawer = screen.getByRole('dialog', 'New provider')
  await drawer.getByPlaceholder('John').fill('Ana')
  await drawer.getByPlaceholder('Doe').fill('Quiroga')
  await drawer.getByPlaceholder('provider@email.com').fill('no-es-mail')
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText('Enter a valid email.')).toBeVisible()
  await drawer.getByPlaceholder('provider@email.com').fill('ana@quiroga.com')
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByPlaceholder('Street name and number').fill('100 Main St')
  await drawer.getByRole('button', 'Select your region').tap()
  await screen.getByRole('button', 'Texas').tap()
  await drawer.getByPlaceholder('Your city').fill('Austin')
  await drawer.getByPlaceholder('Postal code (only numbers)').fill('ab78701')
  await expect(drawer.getByPlaceholder('Postal code (only numbers)')).toHaveValue('78701')
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByPlaceholder('555').fill('51')
  await drawer.getByPlaceholder('000-0000').fill('5551234')
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText('Enter 3 digits.')).toBeVisible()
  await drawer.getByPlaceholder('555').fill('512')
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByRole('button', /^Save/).tap()
  await expect(screen.getByText('Ana Quiroga added and selected.')).toBeVisible()
})

test('Lab order: Request desde la ficha guarda los cambios pendientes y la orden entra a Pending tasks del paciente', async ({ app, screen }) => {
  await abrir(app, screen, 'Lab order')
  await screen.getByRole('button', /New lab order/).tap()
  /* El laboratorio escrito a mano vale si coincide con uno de la lista. */
  await screen.getByPlaceholder('Search laboratory').fill('smile lab studio')
  await screen.getByRole('button', /^Delivery expiration date/).tap()
  await screen.getByRole('button', 'Next month').tap()
  await screen.getByRole('button', / 15, \d{4}$/).tap()
  await screen.getByLabel(/Dental work requested/).fill('First draft.')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The lab order has been successfully created.')).toBeVisible()

  await screen.getByRole('button', /^Actions for lab order for Smile Lab Studio, Pending/).first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await screen.getByLabel(/Dental work requested/).fill('Final: zirconia crown, shade B2.')
  await screen.getByRole('button', /^Actions for Lab order/).tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await screen.getByRole('dialog', 'Request lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await screen.getByRole('button', 'Back to lab orders').tap()
  /* Ya no está en Pending: View la abre en sólo lectura. */
  await screen.getByRole('button', /^Actions for lab order for Smile Lab Studio, Requested/).first().tap()
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByLabel(/Dental work requested/)).toHaveValue('Final: zirconia crown, shade B2.')

  await screen.getByRole('link', 'Exit Clinical Mode').tap()
  await expect(screen.getByRole('tablist', 'Pending tasks by type').getByRole('tab', /^Lab order \(4\)/)).toBeVisible()
})

test('Lab order: New crea en Pending; Request, Delay y Deliver siguen la máquina de estados (CON-2215, CON-2221, CON-2226)', async ({ app, screen }) => {
  await abrir(app, screen, 'Lab order')
  await screen.getByRole('button', /New lab order/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Uncompleted fields')).toBeVisible()

  await screen.getByPlaceholder('Search laboratory').fill('Smile')
  await screen.getByRole('button', 'Smile Lab Studio').tap()
  await screen.getByRole('button', /^Delivery expiration date/).tap()
  await screen.getByRole('button', 'Next month').tap()
  await screen.getByRole('button', / 15, \d{4}$/).tap()
  /* CON-2215: vincular un procedimiento con diente lo trae marcado en Teeth & surface. */
  await screen.getByLabel('Search procedures').fill('D2750')
  await screen.getByRole('button', /D2750/).tap()
  await expect(screen.getByRole('button', 'Edit surfaces of tooth 19')).toBeVisible()
  await screen.getByLabel(/Dental work requested/).fill('Zirconia crown, shade A2.')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The lab order has been successfully created.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 16 results/)).toBeVisible()

  const fila = (estado: string) => screen.getByRole('button', new RegExp(`^Actions for lab order for Smile Lab Studio, ${estado}`)).first()
  await fila('Pending').tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await screen.getByRole('dialog', 'Request lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Requested.')).toBeVisible()

  await fila('Requested').tap()
  await screen.getByRole('menuitem', 'Delayed').tap()
  await screen.getByRole('dialog', 'Delay lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Delayed.')).toBeVisible()

  /* La ficha de una orden que ya no se edita: sólo lectura, con lo cargado y su ⋮. */
  await screen.getByRole('button', /^Actions for lab order .*Delayed/).first().tap()
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByText('This lab order cannot be edited because it is not in an editable state.')).toBeVisible()
  await expect(screen.getByLabel(/Dental work requested/)).toHaveValue('Zirconia crown, shade A2.')
  await screen.getByRole('button', /^Actions for Lab order/).tap()
  await screen.getByRole('menuitem', 'Delivered').tap()
  await screen.getByRole('dialog', 'Deliver lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Delivered.')).toBeVisible()
  await expect(screen.getByRole('button', /^Actions for Lab order/)).toHaveCount(0)
  await screen.getByRole('button', 'Back to lab orders').tap()
  await expect(screen.getByText(/Showing 1 to 10 of 16 results/)).toBeVisible()
})

test('Referral: New crea en Pending, se pide y se rechaza (CON-2322, CON-2394, CON-2392)', async ({ app, screen }) => {
  await abrir(app, screen, 'Referral')
  await expect(screen.getByText(/Showing 1 to 10 of 14 results/)).toBeVisible()
  await screen.getByRole('button', /New referral/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Uncompleted fields')).toBeVisible()

  await screen.getByPlaceholder('Search by name or surname').fill('Priya')
  await screen.getByRole('button', /^Dr\. Priya Shah/).tap()
  await screen.getByLabel('Search procedures').fill('D7210')
  await screen.getByRole('button', /D7210/).tap()
  await screen.getByRole('textbox', /^Referral note/).fill('Please evaluate for periodontal surgery.')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The referral has been successfully created.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 15 results/)).toBeVisible()

  /* Edit, desde el ⋮, abre la ficha; desde el ⋮ de la ficha se pide y después se rechaza. */
  await screen.getByRole('button', /^Actions for referral to Dr. Priya Shah/).first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('textbox', /^Referral note/)).toHaveValue('Please evaluate for periodontal surgery.')
  await screen.getByRole('button', /^Actions for Referral/).tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await screen.getByRole('dialog', 'Request referral').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The referral has been successfully marked as Requested.')).toBeVisible()
  await expect(screen.getByText('This referral cannot be edited because it is not in an editable state.')).toBeVisible()
  await expect(screen.getByRole('button', 'PDF')).toBeVisible()
  await screen.getByRole('button', /^Actions for Referral/).tap()
  await screen.getByRole('menuitem', 'Reject').tap()
  await screen.getByRole('dialog', 'Reject referral').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The referral has been successfully rejected.')).toBeVisible()
  await expect(screen.getByRole('button', 'PDF')).toHaveCount(0)
})

test('Pending tasks → Prescription: Edit abre la receta y Activate la saca de las pendientes (CON-2643)', async ({ app, screen }) => {
  await app.open('/patients/1')
  await screen.getByRole('tablist', 'Pending tasks by type').getByRole('tab', /^Prescription/).tap()
  await screen.getByRole('button', 'Actions for Prescription for John Smith').first().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('heading', 'Edit prescription')).toBeVisible()
  await expect(screen.getByText('Directions for use')).toBeVisible()
  await screen.getByRole('button', /^Actions for Prescription/).tap()
  await screen.getByRole('menuitem', 'Activate').tap()
  await screen.getByRole('dialog', 'Activate prescription').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The prescription has been successfully marked as Active.')).toBeVisible()
  await expect(screen.getByRole('button', 'PDF')).toBeVisible()
})

/* Regresión: New después de entrar por una tarea crea un registro nuevo, en Pending, y no pisa el de la tarea. */
test('New después de entrar por una tarea suma un registro y deja el de la tarea como estaba', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode?tab=Referral&task=paciente-referrals-1')
  await expect(screen.getByRole('heading', 'View referral')).toBeVisible()
  await screen.getByRole('button', 'Back to referrals').tap()
  await expect(screen.getByText(/Showing 1 to 10 of 15 results/)).toBeVisible()
  await screen.getByRole('button', /New referral/).tap()
  await expect(screen.getByRole('heading', 'New referral')).toBeVisible()
  await screen.getByPlaceholder('Search by name or surname').fill('Omar')
  await screen.getByRole('button', /^Dr\. Omar Haddad/).tap()
  await screen.getByRole('textbox', /^Referral note/).fill('Please evaluate for surgical extraction.')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The referral has been successfully created.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 10 of 16 results/)).toBeVisible()
})
