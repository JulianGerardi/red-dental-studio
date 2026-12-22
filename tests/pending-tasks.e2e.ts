import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Lo que hacen los botones de Pending Task (videos de red.dev de Julián, 2026-11-20; CON-2641 y CON-2643). Ver
   design-reference/figma/modulos/dashboard.md. */

/* James Foster todavía no llegó: su ⋮ funciona igual, sin encuentro abierto (dashboard.md, 2026-11-27). */
test('Sin encuentro abierto las opciones del ⋮ funcionan: Cancel pregunta y saca la orden', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Lab orders/).tap()
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await expect(screen.getByRole('menuitem', 'Cancel')).not.toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', 'Cancel').tap()
  await screen.getByRole('dialog', 'Cancel lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toHaveCount(0)
})

test('Request pasa la orden a Requested y Cancel la saca de la lista', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Lab orders/).tap()
  await screen.getByRole('button', 'Actions for Lab order for Olivia Brooks').tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await screen.getByRole('dialog', 'Request lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Requested.')).toBeVisible()
  await expect(screen.getByRole('button', 'Open PDF of the lab order for Olivia Brooks')).toBeVisible()

  await screen.getByRole('button', 'Actions for Lab order for Olivia Brooks').tap()
  await screen.getByRole('menuitem', 'Cancel').tap()
  await screen.getByRole('dialog', 'Cancel lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByRole('tab', 'Lab orders (1)')).toBeVisible()
})

test('Complete this Task abre el detalle de la orden; una ya pedida, en sólo lectura', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Lab orders/).tap()
  /* Por vencimiento, la de James Foster (todavía no llegó) va primero. */
  await screen.getByRole('button', /Complete this task/).first().tap()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await screen.getByRole('button', 'Back').tap()
  await expect(screen.getByRole('button', /New lab order/)).toBeVisible()
})

test('Edit abre la orden editable: New laboratory crea el laboratorio y lo elige, y Save pide el trabajo (CON-2218, CON-2285)', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Lab orders/).tap()
  await screen.getByRole('button', 'Actions for Lab order for Olivia Brooks').tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByText('Read-only mode')).toHaveCount(0)

  await screen.getByRole('button', 'New laboratory').tap()
  const drawer = screen.getByRole('dialog', 'New laboratory')
  await drawer.getByPlaceholder('Laboratory').fill('Bay Dental Lab')
  await drawer.getByPlaceholder('laboratory@example.com').fill('bay-dental')
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText('Enter a valid email.')).toBeVisible()
  await drawer.getByPlaceholder('laboratory@example.com').fill('orders@baydental.com')
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByPlaceholder('555').fill('305')
  await drawer.getByPlaceholder('000-0000').fill('5550123')
  await drawer.getByRole('button', /Next step/).tap()
  await drawer.getByPlaceholder('Street name and number').fill('200 Bay St')
  await drawer.getByRole('button', 'Select your region').tap()
  await drawer.getByRole('button', 'Florida').tap()
  await drawer.getByPlaceholder('Your city').fill('Miami')
  await drawer.getByPlaceholder('Postal code (only numbers)').fill('33101')
  await drawer.getByRole('button', /Next step/).tap()
  await expect(drawer.getByText('No credentials added yet.')).toBeVisible()
  await drawer.getByRole('button', /Save/).tap()
  await expect(screen.getByText('The laboratory has been successfully created.')).toBeVisible()
  await expect(screen.getByPlaceholder('Search laboratory')).toHaveValue('Bay Dental Lab')

  await screen.getByLabel(/Dental work requested/).fill('')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Uncompleted fields')).toBeVisible()
  await expect(screen.getByText('This field is required.')).toBeVisible()
  await screen.getByLabel(/Dental work requested/).fill('Porcelain crown')
  /* La orden venció: guardarla así avisa; con una fecha que viene, se guarda (CON-2215). */
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('Date cannot be in the past').first()).toBeVisible()
  await screen.getByRole('button', /^Delivery expiration date/).tap()
  await screen.getByRole('button', 'Next year').tap()
  await screen.getByRole('button', /15, 2027$/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The lab order has been successfully updated.')).toBeVisible()
})

test('Complete this Task abre la Clinical Note; se firma con el login y Back to History va a Patient Summary', async ({ app, screen }) => {
  await app.open('/patients/1')
  await screen.getByRole('tab', /^Clinical note/).tap()
  await screen.getByRole('button', /Complete this task/).first().tap()
  await expect(screen.getByRole('heading', 'Clinical note - John Smith')).toBeVisible()
  await expect(screen.getByText('Dental Clinical Note').first()).toBeVisible()

  await screen.getByRole('button', 'Sign clinical note').tap()
  const login = screen.getByRole('dialog', 'Login to sign document')
  await login.getByRole('button', 'Sign').tap()
  await expect(login.getByText('Enter your email and password to sign.')).toBeVisible()
  await login.getByPlaceholder('example@example.com').fill('sarah@example.com')
  await login.getByPlaceholder('Enter password').fill('secret')
  await login.getByRole('button', 'Sign').tap()
  await expect(screen.getByText('Clinical note signed.')).toBeVisible()
  await expect(screen.getByRole('button', 'Sign clinical note')).toHaveCount(0)

  await screen.getByRole('button', 'Back to history').tap()
  await expect(screen.getByRole('button', 'Patient summary')).toBeVisible()
})

/* Referral (video de red.dev de Julián, 2026-11-25; CON-2322, CON-2323, CON-2394). Ver clinical-mode.md. */
test('Complete this task abre el detalle de la Referral; una ya pedida, en sólo lectura', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Referrals/).tap()
  /* Sophia Collins todavía no llegó: su derivación (Requested) se ve en sólo lectura. */
  await screen.getByRole('button', /Complete this task/).first().tap()
  await expect(screen.getByRole('heading', 'Referral')).toBeVisible()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await expect(screen.getByRole('button', 'New provider')).toBeDisabled()
})

test('Una Referral Pending se edita, valida y se pide desde su ⋮', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Referrals/).tap()
  await screen.getByRole('button', /Complete this task/).last().tap()
  await expect(screen.getByText('Read-only mode')).toHaveCount(0)

  await screen.getByRole('textbox', /^Referral note/).fill('')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('This field is required.')).toBeVisible()

  /* Con cambios sin guardar, Request valida antes: con la nota vacía no pregunta (clinical-mode.md, 2026-11-28). */
  await screen.getByRole('button', 'Actions for Referral for Olivia Brooks').tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await expect(screen.getByRole('dialog', 'Request referral')).toHaveCount(0)
  await screen.getByRole('textbox', /^Referral note/).fill('Evaluate tooth 14 before the crown.')
  await expect(screen.getByText('This field is required.')).toHaveCount(0)
  /* La tarea de ejemplo venció (04/15/2026): Request también pide un vencimiento válido (clinical-mode.md, 2026-12-22).
     El calendario abre en abril de 2026; se avanza hasta pasado el mes que viene. */
  await screen.getByRole('button', /^Expiration date/).tap()
  const hoy = new Date()
  for (let i = 0; i < (hoy.getFullYear() - 2026) * 12 + hoy.getMonth() - 3 + 2; i++) await screen.getByRole('button', 'Next month').tap()
  await screen.getByRole('button', / 15, \d{4}$/).tap()

  await screen.getByRole('button', 'Actions for Referral for Olivia Brooks').tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await screen.getByRole('dialog', 'Request referral').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The referral has been successfully marked as Requested.')).toBeVisible()
  await expect(screen.getByText('This referral cannot be edited because it is not in an editable state.')).toBeVisible()
})

/* Teeth & surface como red.dev: lo marcado en Permanent queda al pasar a Primary, y Toggle all marca las cinco
   superficies del diente elegido (Lingual arriba en la mandíbula). */
test('Lab order: dentición mixta y Toggle all por diente', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode?tab=Lab%20order')
  await screen.getByRole('button', /New lab order/).tap()
  /* Arranca en Permanent con el dibujo a la vista, como red.dev (sin Initialize). */
  await screen.getByRole('button', 'Tooth 17').tap()
  await screen.getByRole('tab', 'Primary').tap()
  await screen.getByRole('button', 'Tooth I').tap()
  await expect(screen.getByRole('button', 'Edit surfaces of tooth 17')).toBeVisible()
  await screen.getByRole('button', 'Edit surfaces of tooth 17').tap()
  await expect(screen.getByRole('checkbox', 'Lingual')).toBeVisible()
  await screen.getByRole('button', 'Toggle all').tap()
  await expect(screen.getByRole('checkbox', 'Occlusal')).toHaveAttribute('aria-checked', 'true')
  await expect(screen.getByRole('checkbox', 'Buccal')).toHaveAttribute('aria-checked', 'true')
})

/* Una Referral Requested se completa o se rechaza desde su ⋮, con la pregunta de red.dev (video del 2026-11-27). */
test('Referral Requested: Complete pregunta y la saca de Pending Task', async ({ app, screen }) => {
  await app.open('/patients/john-smith/clinical-mode?tab=Referral&task=paciente-referrals-1')
  await screen.getByRole('button', /^Actions for Referral/).tap()
  await expect(screen.getByRole('menuitem', 'Reject')).toBeVisible()
  await screen.getByRole('menuitem', 'Complete').tap()
  await screen.getByRole('dialog', 'Complete referral').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The referral has been successfully completed.')).toBeVisible()
})

/* Sin la pill Expired date: debajo de la fecha, Expired o Expires, y el tooltip dice cuántos días (dashboard.md, 2026-12-03). */
test('El vencimiento dice Expired o Expires y el tooltip cuenta los días', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('tab', /^Lab orders/).tap()
  await expect(screen.getByText('Expired date')).toHaveCount(0)
  await expect(screen.getByText('Expiration date')).toHaveCount(0)
  await screen.getByText(/^Expire[sd]$/).first().hover()
  await expect(screen.getByText(/^(Expired \d+ days? ago|Expires today|Expires in \d+ days?)$/).first()).toBeVisible()
})
