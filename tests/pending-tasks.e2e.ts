import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Lo que hacen los botones de Pending tasks y Pending documents (CON-4321, CON-4323; antes CON-2641 y CON-2643). Ver
   design-reference/figma/modulos/dashboard.md (2026-12-28: pestañas por tipo y filtro de tiempo). */

type Pantalla = Parameters<Parameters<typeof test>[1]>[0]['screen']
const pestana = (screen: Pantalla, cual: RegExp) => screen.getByRole('tablist', 'Pending tasks by type').getByRole('tab', cual)
const rango = (screen: Pantalla, cual: RegExp) => screen.getByRole('group', 'Filter pending tasks by time').getByRole('button', cual)

/* James Foster todavía no llegó: su ⋮ funciona igual, sin encuentro abierto (dashboard.md, 2026-11-27). */
test('Sin encuentro abierto las opciones del ⋮ funcionan: Cancel pregunta y saca la orden', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, /^Lab order/).tap()
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await expect(screen.getByRole('menuitem', 'Cancel')).not.toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', 'Cancel').tap()
  await screen.getByRole('dialog', 'Cancel lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toHaveCount(0)
})

/* Un borrador se ve en la ficha y no en el Dashboard; el botón es el paso que sigue: Request y, ya pedida, Delivered. */
test('El botón pide la orden y pasa a Delivered; el borrador no está en el Dashboard', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, /^Lab order/).tap()
  await expect(screen.getByRole('button', /^Delivered: Lab order/).first()).toBeVisible()
  await expect(screen.getByRole('button', /^Request: /)).toHaveCount(0)

  await app.open('/patients/1')
  await pestana(screen, /^Lab order \(3\)/).tap()
  await rango(screen, /^Later/).tap()
  await screen.getByRole('button', /^Request: Lab order/).tap()
  await screen.getByRole('dialog', 'Request lab order').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The lab order has been successfully marked as Requested.')).toBeVisible()
  await screen.getByRole('button', /^Delivered: Lab order/).tap()
  await screen.getByRole('dialog', 'Deliver lab order').getByRole('button', 'Confirm').tap()
  /* Era la única de Later: el rango queda elegido, vacío, y no salta a otro. */
  await expect(screen.getByText('There are no pending tasks.')).toBeVisible()
  await expect(pestana(screen, /^Lab order \(2\)/)).toHaveAttribute('aria-selected', 'true')
})

test('View abre una orden ya pedida, en sólo lectura y sin Save', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, /^Lab order/).tap()
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toHaveCount(0)
  await screen.getByRole('button', 'Back').tap()
  await expect(screen.getByRole('button', /New lab order/)).toBeVisible()
})

test('Edit abre la orden editable: New laboratory crea el laboratorio y lo elige, y Save pide el trabajo (CON-2218, CON-2285)', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, /^Lab order/).tap()
  await rango(screen, /^Later/).tap()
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
test('View abre una Referral ya pedida, en sólo lectura y sin Save', async ({ app, screen }) => {
  await app.open('/')
  await pestana(screen, /^Referral/).tap()
  /* Sophia Collins todavía no llegó: su derivación (Requested) se ve en sólo lectura. */
  await screen.getByRole('button', 'Actions for Referral for Sophia Collins').tap()
  await screen.getByRole('menuitem', 'View').tap()
  await expect(screen.getByRole('heading', 'View referral')).toBeVisible()
  await expect(screen.getByText('Read-only mode')).toBeVisible()
  await expect(screen.getByRole('button', 'Save')).toHaveCount(0)
  await expect(screen.getByRole('button', 'New provider')).toBeDisabled()
})

test('Una Referral Pending se edita, valida y se pide desde su ⋮', async ({ app, screen }) => {
  await app.open('/patients/1')
  await pestana(screen, /^Referral/).tap()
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

/* La nota no tiene fecha límite ni ⋮: Fulfill (Completed o Discharged) y, ya Fulfilled, Sign (CON-2383, CON-2248). */
test('Clinical note: cuenta los días sin vencer; Fulfill pregunta y pasa a Sign', async ({ app, screen }) => {
  await app.open('/')
  await expect(pestana(screen, /^Clinical note \(3\)/)).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByText('Pending 1 day', { exact: true })).toBeVisible()
  await expect(screen.getByText(/^Overdue \d/)).toHaveCount(0)
  await expect(screen.getByRole('button', /^Actions for Clinical note/)).toHaveCount(0)
  await screen.getByRole('button', /^Fulfill: Clinical note, Henry Richardson/).tap()
  await screen.getByRole('dialog', 'Fulfill encounter').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('The encounter status has been updated to Fulfilled.')).toBeVisible()
  await expect(screen.getByRole('button', /^Sign: Clinical note, Henry Richardson/)).toBeVisible()
  await expect(pestana(screen, /^Clinical note \(3\)/)).toBeVisible()
})

/* ASAP primero en Lab order y Referral; "+N" abre la lista completa, no sólo lo que falta (CON-4323). */
test('Lab order: las ASAP primero y "+N" abre todos los procedimientos', async ({ app, screen, browser }) => {
  await app.open('/')
  await pestana(screen, /^Lab order/).tap()
  await expect(screen.getByRole('button', /^Delivered: Lab order/)).toHaveCount(2)
  const orden = await browser.evaluate(() => [...document.querySelectorAll('button[aria-label^="Delivered: "]')].map((b) => b.getAttribute('aria-label')!.split(', ').pop()))
  expect(orden).toEqual(['Charlotte Reed', 'James Foster'])
  await screen.getByRole('button', 'Show all 3 procedures').tap()
  const lista = screen.getByRole('dialog', 'Procedures')
  await expect(lista.getByText(/^D\d{4} - /)).toHaveCount(3)
})

test('Prescription: sólo en la ficha, con todas las medicaciones en chips y Activate aunque haya vencido', async ({ app, screen }) => {
  await app.open('/')
  await expect(pestana(screen, /^Prescription/)).toHaveCount(0)
  await app.open('/patients/1')
  await pestana(screen, /^Prescription \(2\)/).tap()
  await expect(screen.getByText('Amoxicillin 500 mg', { exact: true })).toBeVisible()
  await expect(screen.getByText('Ibuprofen 400 mg', { exact: true })).toBeVisible()
  await rango(screen, /^Overdue/).tap()
  await expect(screen.getByText('Overdue 2 days')).toBeVisible()
  await expect(screen.getByRole('button', 'Activate: Prescription')).toBeEnabled()
})

/* Riverside Care no mueve órdenes: la acción no se muestra, ni en el botón ni en el ⋮, que deja sólo View (CON-4323). */
test('Sin permiso no hay botón y el ⋮ deja sólo View', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /^Location:/).tap()
  await screen.getByRole('button', /Riverside Care/).first().tap()
  await pestana(screen, /^Lab order/).tap()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toBeVisible()
  await expect(screen.getByRole('button', /^Delivered: /)).toHaveCount(0)
  await screen.getByRole('button', 'Actions for Lab order for James Foster').tap()
  await expect(screen.getByRole('menuitem')).toHaveCount(1)
  await expect(screen.getByRole('menuitem', 'View')).toBeVisible()
})

/* Con una sola firma sigue en Requested; con las dos sale de la lista. El paciente firma dentro del documento (CON-4321). */
test('Pending documents: Sign firma como provider y el consentimiento completo sale de la lista', async ({ app, screen }) => {
  await app.open('/patients/1')
  const firmar = async () => {
    const firma = screen.getByRole('dialog', 'Provider signature')
    await firma.getByPlaceholder('example@example.com').fill('sarah@example.com')
    await firma.getByPlaceholder('Enter password').fill('secret')
    await firma.getByRole('button', 'Sign').tap()
    await expect(screen.getByText('Consent for John Smith signed as provider.').first()).toBeVisible()
  }
  await screen.getByRole('button', /^Sign: Consent – Procedures – D2950/).tap()
  await firmar()
  await expect(screen.getByRole('button', /^View document · Signature missing: Consent – Procedures – D2950/)).toBeVisible()
  await expect(screen.getByRole('button', /^Sign: Consent – Procedures – D2950/)).toHaveCount(0)

  await screen.getByRole('button', /^Sign: Consent – Treatment plan – Restorative Plan/).tap()
  await firmar()
  await expect(screen.getByRole('button', /: Consent – Treatment plan – Restorative Plan/)).toHaveCount(0)
})

/* El punto rojo del documento sale sólo si le falta una firma (Abril, dashboard.md, 2026-12-22). */
test('El documento lleva el punto rojo sólo cuando le falta una firma', async ({ app, screen, browser }) => {
  const puntos = () => browser.evaluate(() => [...document.querySelectorAll('button[aria-label^="View document"]')]
    .map((b) => `${b.getAttribute('aria-label')!.split(':')[0]}|${!!b.querySelector('[data-slot="globo"]')}`))
  await app.open('/')
  await expect(screen.getByRole('button', /^Sign: Clinical note/)).toBeVisible()
  expect(await puntos()).toEqual(['View document · Signature missing|true', 'View document|false', 'View document|false'])
  await pestana(screen, /^Referral/).tap()
  await expect(screen.getByRole('button', /^Complete: Referral/)).toHaveCount(2)
  expect(await puntos()).toEqual(['View document|false', 'View document|false'])
})

test('Pending documents: un Pending se pide desde su botón y Discard pregunta', async ({ app, screen }) => {
  await app.open('/patients/1')
  await screen.getByRole('button', /^Filter pending documents/).tap()
  await screen.getByRole('menuitemradio', /^Consent – Treatment plan/).tap()
  await screen.getByRole('menuitemradio', /^Consent – Treatment plan/).press('Escape')
  await expect(screen.getByRole('button', /: Consent – Treatment plan – Crown Option/)).toHaveCount(1)
  await screen.getByRole('button', 'Request: Consent – Treatment plan – Crown Option').tap()
  await screen.getByRole('dialog', 'Request consent').getByRole('button', 'Confirm').tap()
  await expect(screen.getByRole('button', 'View document · Signature missing: Consent – Treatment plan – Crown Option')).toBeVisible()

  await screen.getByRole('button', 'Actions for Consent for John Smith').last().tap()
  await screen.getByRole('menuitem', 'Edit').tap()
  await expect(screen.getByRole('button', 'Patient signature')).toBeVisible()
  await screen.getByRole('button', 'Back').tap()
  await screen.getByRole('button', 'Actions for Consent for John Smith').last().tap()
  await screen.getByRole('menuitem', 'Discard').tap()
  await screen.getByRole('dialog', 'Discard consent').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('Consent discarded.')).toBeVisible()
  await expect(screen.getByRole('button', /: Consent – Treatment plan – Crown Option/)).toHaveCount(0)
})
