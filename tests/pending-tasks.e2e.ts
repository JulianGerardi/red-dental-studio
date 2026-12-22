import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Lo que hacen los botones de Pending Task (videos de red.dev de Julián, 2026-11-20; CON-2641 y CON-2643). Ver
   design-reference/figma/modulos/dashboard.md (2026-12-22: pestañas por urgencia y un botón con el paso que sigue). */

type Pantalla = Parameters<Parameters<typeof test>[1]>[0]['screen']
const pestana = (screen: Pantalla, que: 'tasks' | 'documents', cual: RegExp) =>
  screen.getByRole('tablist', `Pending ${que} by due date`).getByRole('tab', cual)

/* James Foster todavía no llegó: su ⋮ funciona igual, sin encuentro abierto (dashboard.md, 2026-11-27). */
test('Sin encuentro abierto las opciones del ⋮ funcionan: Cancel pregunta y saca la orden', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, 'tasks', /^Due this week/).tap()
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await expect(screen.getByRole('menuitem', 'Cancel')).not.toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', 'Cancel').tap()
  await screen.getByRole('dialog', 'Cancel lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toHaveCount(0)
})

/* Un borrador se ve en la ficha y no en el Dashboard; el botón es el paso que sigue: Request y, ya pedida, Delivered. */
test('El botón pide la orden y pasa a Delivered; el borrador no está en el Dashboard', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, 'tasks', /^Later/).tap()
  await expect(screen.getByRole('button', /^Request: /)).toHaveCount(0)

  await app.open('/patients/1')
  await pestana(screen, 'tasks', /^Later/).tap()
  await screen.getByRole('button', /^Request: Lab order/).tap()
  await screen.getByRole('dialog', 'Request lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Requested.')).toBeVisible()
  await screen.getByRole('button', /^Delivered: Lab order/).tap()
  await screen.getByRole('dialog', 'Deliver lab order').getByRole('button', 'Confirm').tap()
  await expect(pestana(screen, 'tasks', /^Later \(3\)/)).toBeVisible()
})

test('Edit abre el detalle de la orden; una ya pedida, en sólo lectura', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, 'tasks', /^Due this week/).tap()
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await screen.getByRole('button', 'Back').tap()
  await expect(screen.getByRole('button', /New lab order/)).toBeVisible()
})

test('Edit abre la orden editable: New laboratory crea el laboratorio y lo elige, y Save pide el trabajo (CON-2218, CON-2285)', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, 'tasks', /^Later/).tap()
  await screen.getByRole('button', 'Actions for Lab order for John Smith').tap()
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
  await screen.getByRole('button', /^Delivery expiration date/).tap()
  await screen.getByRole('button', 'Next year').tap()
  await screen.getByRole('button', / 15, \d{4}$/).tap()
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('The lab order has been successfully updated.')).toBeVisible()
})

test('Sign abre la Clinical Note; se firma con el login y Back to History va a Patient Summary', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, 'tasks', /^Later/).tap()
  await screen.getByRole('button', /^Sign: Clinical note/).tap()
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
test('Edit abre el detalle de la Referral; una ya pedida, en sólo lectura', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, 'tasks', /^Later/).tap()
  /* Sophia Collins todavía no llegó: su derivación (Requested) se ve en sólo lectura. */
  await screen.getByRole('button', 'Actions for Referral for Sophia Collins').tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('heading', 'Referral')).toBeVisible()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toBeDisabled()
  await expect(screen.getByRole('button', 'New provider')).toBeDisabled()
})

test('Una Referral Pending se edita, valida y se pide desde su ⋮', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, 'tasks', /^Later/).tap()
  /* La más vieja primero: la segunda Referral es la Pending. */
  await screen.getByRole('button', 'Actions for Referral for John Smith').last().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByText('Read-only mode')).toHaveCount(0)

  await screen.getByRole('textbox', /^Referral note/).fill('')
  await screen.getByRole('button', 'Save').tap()
  await expect(screen.getByText('This field is required.')).toBeVisible()

  /* Con cambios sin guardar, Request valida antes: con la nota vacía no pregunta (clinical-mode.md, 2026-11-28). */
  await screen.getByRole('button', 'Actions for Referral for John Smith').tap()
  await screen.getByRole('menuitem', 'Request').tap()
  await expect(screen.getByRole('dialog', 'Request referral')).toHaveCount(0)
  await screen.getByRole('textbox', /^Referral note/).fill('Evaluate tooth 14 before the crown.')
  await expect(screen.getByText('This field is required.')).toHaveCount(0)

  await screen.getByRole('button', 'Actions for Referral for John Smith').tap()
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

/* La nota de un encuentro cerrado cuenta las 48 h: se da por Fulfilled a mano (CON-2383, CON-2248) y pasa a Later, a firmar. */
test('Clinical note: Fulfill pregunta y la nota pasa a Later con Sign', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, 'tasks', /^Due this week/).tap()
  await expect(screen.getByText(/^Auto-fulfills /).first()).toBeVisible()
  await expect(screen.getByRole('button', /^Actions for Clinical note/)).toHaveCount(0)
  await screen.getByRole('button', /^Fulfill: Clinical note/).first().tap()
  await screen.getByRole('dialog', 'Fulfill encounter').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The encounter status has been updated to Fulfilled.')).toBeVisible()
  await expect(pestana(screen, 'tasks', /^Due this week \(3\)/)).toBeVisible()
  await pestana(screen, 'tasks', /^Later/).tap()
  await expect(screen.getByRole('button', /^Sign: Clinical note/)).toHaveCount(2)
})

/* La firma del provider está sólo en el consentimiento del plan; el del procedimiento lo firma el paciente y no lleva botón. */
test('Pending documents: Sign firma como provider y el consentimiento completo sale de la lista', async ({ app, screen }) => {
  await app.open('/')
  await expect(screen.getByText(/^Consent – Procedures – D2950/)).toBeVisible()
  await expect(screen.getByRole('button', /^Sign: Consent – Procedures/)).toHaveCount(0)
  await screen.getByRole('button', /^Sign: Consent – Treatment plan – Restorative Plan/).tap()
  const firma = screen.getByRole('dialog', 'Provider signature')
  await firma.getByPlaceholder('example@example.com').fill('sarah@example.com')
  await firma.getByPlaceholder('Enter password').fill('secret')
  await firma.getByRole('button', 'Sign').tap()
  await expect(screen.getByText('Consent for Henry Richardson signed as provider.')).toBeVisible()
  await expect(pestana(screen, 'documents', /^Overdue \(1\)/)).toBeVisible()
})

/* El punto rojo del documento sale sólo si le falta una firma (Abril, dashboard.md, 2026-12-22). */
test('El documento lleva el punto rojo sólo cuando le falta una firma', async ({ app, screen, browser }) => {
  const puntos = () => browser.evaluate(() => [...document.querySelectorAll('button[aria-label^="Open PDF"]')]
    .map((b) => `${/lab order|referral|prescription/.exec(b.getAttribute('aria-label') ?? '')?.[0] ?? 'firma'}:${!!b.querySelector('[data-slot="globo"]')}`))
  await app.open('/')
  await pestana(screen, 'tasks', /^Later/).tap()
  await expect(screen.getByRole('button', /^Sign: Clinical note/)).toBeVisible()
  /* Pending documents (dos consentimientos), dos Referral y la nota Fulfilled que espera la firma. */
  expect(await puntos()).toEqual(['firma:true', 'firma:true', 'referral:false', 'referral:false', 'firma:true'])
})

test('Pending documents: el ⋮ abre el documento con Edit y Discard pregunta', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, 'documents', /^Later/).tap()
  await screen.getByRole('button', 'Actions for Consent for John Smith').last().tap()
  await expect(screen.getByRole('menuitem', 'Sign')).toHaveCount(0)
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('button', 'Patient signature')).toBeVisible()
  await screen.getByRole('button', 'Back').tap()
  await screen.getByRole('button', 'Actions for Consent for John Smith').last().tap()
  await screen.getByRole('menuitem', 'Discard').tap()
  await screen.getByRole('dialog', 'Discard consent').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('Consent discarded.')).toBeVisible()
  await expect(pestana(screen, 'documents', /^Later \(1\)/)).toBeVisible()
})
