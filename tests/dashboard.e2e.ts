import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Dashboard: la fecha es el bloque ‹ Today › + calendario (ui/date-nav, el mismo de Scheduling); el campo dice
   "Feb 28, 2026". Ver design-reference/figma/modulos/dashboard.md (2026-11-24). */

test('La fecha se lee "Feb 28, 2026"; elegir un día lo cambia y Today vuelve a hoy', async ({ app, screen }) => {
  await app.open('/')
  const fecha = screen.getByRole('button', 'Feb 28, 2026')
  await expect(fecha).toBeVisible()

  await fecha.tap()
  await expect(screen.getByRole('dialog', 'Select date')).toBeVisible()
  await screen.getByRole('button', 'Friday, February 27, 2026').tap()
  await expect(screen.getByRole('dialog')).toHaveCount(0)
  await expect(screen.getByRole('button', 'Feb 27, 2026')).toBeVisible()

  // Las flechas mueven un día; Today vuelve al hoy de la demo y queda activo (ui/date-nav, dashboard.md 2026-11-26).
  await expect(screen.getByRole('button', 'Today')).toHaveAttribute('aria-pressed', 'false')
  await screen.getByRole('button', 'Next day').tap()
  await screen.getByRole('button', 'Next day').tap()
  await expect(screen.getByRole('button', 'Mar 1, 2026')).toBeVisible()
  await screen.getByRole('button', 'Today').tap()
  await expect(screen.getByRole('button', 'Feb 28, 2026')).toBeVisible()
  await expect(screen.getByRole('button', 'Today')).toHaveAttribute('aria-pressed', 'true')
})

/* Cada columna lleva su total en el título (comparativa del 2026-11-19, dashboard.md) y el resto queda con scroll
   adentro, sin "Show N more" (dashboard.md, 2026-12-03). Con ?day=busy quedan 12 turnos por llegar. */
test('Con muchos turnos cada columna lleva su total y scroll adentro', async ({ app, screen }) => {
  await app.open('/?day=busy')
  await expect(screen.getByRole('heading', 'To check in 12 appointments')).toBeVisible()
  await expect(screen.getByRole('region', 'All appointments')).toBeVisible()
  await expect(screen.getByRole('button', /^Check in/)).toHaveCount(12)
  await expect(screen.getByRole('button', /Show \d+ more (?!procedures|medications)/)).toHaveCount(0)
})

/* Check in saca la cita de Appointments y la deja en Checked in de la Waiting room; Check out la saca de la sala
   (comparativa del 2026-11-19, CON-1670). */
test('Check in pasa la cita a la Waiting room y Check out la saca', async ({ app, screen }) => {
  await app.open('/')
  await expect(screen.getByRole('heading', 'To check in 9 appointments')).toBeVisible()
  await expect(screen.getByText(/^Checked in\s*·\s*1 patients?$/)).toBeVisible()
  await expect(screen.getByText(/^On hold\s*·\s*2 patients?$/)).toBeVisible()
  await expect(screen.getByText(/^Ready to check out\s*·\s*5 patients?$/)).toBeVisible()
  /* La fila dibuja su versión angosta y la ancha; se ve una. */
  await expect(screen.getByText(/^Waiting · 12 min$/).first()).toBeVisible()

  await screen.getByRole('button', /^Check in/).first().tap()
  await expect(screen.getByRole('heading', 'To check in 8 appointments')).toBeVisible()
  await expect(screen.getByRole('heading', 'Waiting room 9 patients in the waiting room')).toBeVisible()
  await expect(screen.getByText(/^Checked in\s*·\s*2 patients?$/)).toBeVisible()

  await screen.getByRole('button', /^Check out/).first().tap()
  await expect(screen.getByRole('heading', 'Waiting room 8 patients in the waiting room')).toBeVisible()
  await expect(screen.getByText(/^Ready to check out\s*·\s*4 patients?$/)).toBeVisible()
})

/* Las salas cerradas dicen quién está ahora y quién sigue; sin turnos, No bookings y no Unavailable. */
test('Rooms: Now y Next en la sala cerrada y No bookings sin turnos', async ({ app, screen }) => {
  await app.open('/')
  const salas = screen.getByRole('group', 'Rooms')
  await expect(salas.getByRole('button', /^Emergency.*No bookings/)).toBeVisible()
  await expect(salas.getByText('Now: Olivia Brooks · Dr. Elena Martinez')).toBeVisible()
  await expect(salas.getByText('Next: 10:30 · Zoe Phillips · Dr. Daniel Anderson')).toBeVisible()
  await expect(salas.getByText('Unavailable')).toHaveCount(0)
})

/* Pestañas por tipo y chips de tiempo que se tocan y se destocan; sin Prescription, sin borradores y sin Pending documents
   (CON-4321, CON-4323; dashboard.md, 2026-12-28). */
test('Pending tasks: pestañas por tipo y filtro de tiempo', async ({ app, screen }) => {
  await app.open('/')
  await expect(screen.getByRole('heading', 'Pending documents')).toHaveCount(0)
  const tabs = screen.getByRole('tablist', 'Pending tasks by type')
  await expect(tabs.getByRole('tab')).toHaveCount(3)
  await expect(tabs.getByRole('tab', /^Clinical note \(3\)/)).toHaveAttribute('aria-selected', 'true')

  await tabs.getByRole('tab', /^Lab order \(2\)/).tap()
  const rangos = screen.getByRole('group', 'Filter pending tasks by time')
  await rangos.getByRole('button', /^Overdue/).tap()
  await expect(rangos.getByRole('button', /^Overdue/)).toHaveAttribute('aria-pressed', 'true')
  await expect(screen.getByText('Overdue 4 days')).toBeVisible()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toHaveCount(0)
  await rangos.getByRole('button', /^Later/).tap()
  await expect(screen.getByText('There are no pending tasks.')).toBeVisible()
  await rangos.getByRole('button', /^Later/).tap()
  await expect(screen.getByRole('button', 'Actions for Lab order for James Foster')).toBeVisible()

  /* Al cambiar de pestaña el rango se restablece y cambia: la Referral cuenta desde que se creó. */
  await rangos.getByRole('button', /^Overdue/).tap()
  await tabs.getByRole('tab', /^Referral \(2\)/).tap()
  await expect(rangos.getByText('Pending since')).toBeVisible()
  await expect(rangos.getByRole('button', /^Over 7 days/)).toHaveAttribute('aria-pressed', 'false')
  await expect(screen.getByRole('button', /^Show \d+ more pending/)).toHaveCount(0)
})

/* Cada acción del turno avisa lo suyo y el escudo de al lado de Today lleva a las preguntas frecuentes (dashboard.md,
   2026-10-13). */
test('Check in avisa; FAQ lleva a Help', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /^Check in/).first().tap()
  await expect(screen.getByText('Noah James checked in.')).toBeVisible()

  await screen.getByRole('link', 'Frequently asked questions').tap()
  await expect(screen.getByRole('heading', 'What can we help you with?')).toBeVisible()
})

/* Las salas son acordeones: tocar una despliega su línea del día y no filtra la Waiting room, que tiene su propio Filter
   (dashboard.md, 2026-10-19). */
test('Tocar una sala despliega su día sin filtrar la Waiting room', async ({ app, screen }) => {
  await app.open('/')
  const salas = screen.getByRole('group', 'Rooms')
  await expect(screen.getByRole('list', 'Operatory 1 today')).toHaveCount(0)

  await salas.getByRole('button', /^Operatory 1/).tap()
  await expect(screen.getByRole('list', 'Operatory 1 today')).toBeVisible()
  await expect(screen.getByText('Complete')).toBeVisible()
  /* La Waiting room muestra las 8 sin tope (dashboard.md, 2026-12-03): las 5 de Ready to check out llevan Check out. */
  await expect(screen.getByRole('button', /^Check out/)).toHaveCount(5)

  await salas.getByRole('button', /^Operatory 1/).tap()
  await expect(screen.getByRole('list', 'Operatory 1 today')).toHaveCount(0)
})

/* La Waiting room se filtra por etapa visible; la cuenta del título sigue al filtro (dashboard.md, 2026-11-19). */
test('La Waiting room se filtra por Visit stage', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /Filter waiting room/).tap()
  await screen.getByRole('menuitemcheckbox', /Ready to check out/).tap()
  await screen.getByRole('menuitemcheckbox', /Ready to check out/).press('Escape')
  await expect(screen.getByRole('heading', 'Waiting room 5 patients in the waiting room')).toBeVisible()
  await expect(screen.getByText(/^On hold\s*·\s*2 patients?$/)).toHaveCount(0)
  await expect(screen.getByRole('button', /^Check out/)).toHaveCount(5)
})

/* Provider y Room se combinan; la cuenta del título es la de las citas que quedan (dashboard.md, 2026-11-19). */
test('Appointments se filtra por Provider y Room combinados', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /Filter appointments/).tap()
  await screen.getByRole('menuitemcheckbox', /Dr\. Elena Martinez/).tap()
  await screen.getByRole('menuitemcheckbox', /Operatory 2/).tap()
  await screen.getByRole('menuitemcheckbox', /Operatory 2/).press('Escape')
  await expect(screen.getByRole('heading', 'To check in 2 appointments')).toBeVisible()
  await expect(screen.getByRole('button', /^Check in/)).toHaveCount(2)
})

/* El kebab de una cita Booked: No-show gris hasta que pasa la hora (CON-1828); Cancel pide motivo (CON-1827). */
test('Booked: No show sólo con la hora pasada y Cancel con motivo', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', 'Actions for Sophia Collins').first().tap()
  await expect(screen.getByRole('menuitem', 'No-show')).toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', /^Cancel$/).tap()
  await screen.getByRole('button', 'Cancel appointment').tap()
  await expect(screen.getByText('A reason is required.')).toBeVisible()
  await screen.getByText('Select a reason').tap()
  await screen.getByText('Patient illness').tap()
  await screen.getByRole('button', 'Cancel appointment').tap()
  await expect(screen.getByText(/updated to Canceled/)).toBeVisible()
  await expect(screen.getByRole('heading', 'To check in 8 appointments')).toBeVisible()

  await screen.getByRole('button', 'Actions for Noah James').first().tap()
  await screen.getByRole('menuitem', 'No-show').tap()
  await screen.getByRole('button', 'Mark as no show').tap()
  await expect(screen.getByText('The appointment status has been updated to No show.')).toBeVisible()
  await expect(screen.getByRole('heading', 'To check in 7 appointments')).toBeVisible()
})

/* En la Waiting room el menú depende de la etapa: Cancel sólo en Checked in; On hold sólo deja cambiar la sala. */
test('Waiting room: el menú y Edit appointment según la etapa', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', 'Actions for Zoe Phillips').first().tap()
  await expect(screen.getByRole('menuitem', /^Cancel$/)).toBeVisible()
  await screen.getByRole('menuitem', /^Cancel$/).press('Escape')

  await screen.getByRole('button', 'Actions for Henry Richardson').first().tap()
  await expect(screen.getByRole('menuitem', /^Cancel$/)).toHaveCount(0)
  /* On hold no se puede cerrar la visita (CON-1682). */
  await expect(screen.getByRole('menuitem', 'Check out')).toHaveAttribute('aria-disabled', 'true')
  await screen.getByRole('menuitem', 'Edit appointment').tap()
  await expect(screen.getByText('This visit is on hold')).toBeVisible()
  await expect(screen.getByRole('tab', 'Schedule')).toHaveAttribute('aria-selected', 'true')
})

/* Tocar el turno abre la ficha flotante del paciente; el botón de acción no (dashboard.md, 2026-10-19). */
test('Tocar un turno abre la ficha flotante y Check in no', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /^Check in/).first().tap()
  await expect(screen.getByRole('dialog', /Details for/)).toHaveCount(0)

  /* Noah James ya pasó a la Waiting room: el primero de Appointments es Sophia Collins. */
  await screen.getByText(/Dr\. Elena Martinez/).first().tap()
  await expect(screen.getByRole('dialog', 'Details for Sophia Collins')).toBeVisible()
  /* Una cita Booked todavía no tiene encounter: sin Start encounter (CON-4179). */
  await expect(screen.getByText('Start encounter')).toHaveCount(0)
  await expect(screen.getByText('Reason for visit')).toBeVisible()
  /* Sin visita linkeada, lo dice como red (CON-3602). */
  await expect(screen.getByText('No linked visit')).toBeVisible()
})

/* La ficha muestra el motivo y la visita linkeada de ese turno, con sus procedures y el total (CON-3602). */
test('La ficha muestra la visita linkeada del turno', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByText(/Dr\. Elena Martinez/).first().tap()
  await expect(screen.getByRole('dialog', 'Details for Noah James')).toBeVisible()
  await expect(screen.getByText('Visit 1')).toBeVisible()
  await expect(screen.getByText('8 Procedures')).toBeVisible()
  await expect(screen.getByText('Total: $1,270.00')).toBeVisible()
  await expect(screen.getByText('No linked visit')).toHaveCount(0)
})

/* Start encounter sólo con el encounter Planned (Checked in); Waiting cuenta desde el check-in (CON-4178, CON-4179). */
test('Checked in: Start encounter en la ficha y Waiting desde el check-in', async ({ app, screen }) => {
  await app.open('/')
  await expect(screen.getByText(/^Waiting · 12 min$/).first()).toBeVisible()
  await screen.getByText(/Dr\. Daniel Anderson · Operatory 1/).first().tap()
  await expect(screen.getByRole('dialog', 'Details for Zoe Phillips')).toBeVisible()
  await expect(screen.getByText('Start encounter')).toBeVisible()
  await expect(screen.getByText('Planned')).toBeVisible()
})

/* Con citas en el día pero ninguna que coincida, el vacío lo dice (CON-4176, CON-4178); el menú no lleva Edit patient. */
/* La guía de botoneras (README, 2026-12-01) vuelve a sumar Edit patient y Check in al ⋮ de Booked (CON-4177 no los tenía). */
test('Filtros sin resultados y menú de Booked con Edit patient', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', 'Actions for Noah James').first().tap()
  await expect(screen.getByRole('menuitem', 'Edit patient')).toBeVisible()
  await expect(screen.getByRole('menuitem', 'Check in')).toBeVisible()
  await screen.getByRole('menuitem', 'Edit appointment').press('Escape')

  await screen.getByRole('button', /Filter appointments/).tap()
  await screen.getByRole('menuitemcheckbox', /Dr\. Emily Chen/).tap()
  await screen.getByRole('menuitemcheckbox', /Operatory 1/).tap()
  await screen.getByRole('menuitemcheckbox', /Operatory 1/).press('Escape')
  await expect(screen.getByText('No results match your filters')).toBeVisible()
  // En cero el globo no se muestra (dashboard.md, 2026-11-28).
  await expect(screen.getByRole('heading', 'To check in', { exact: true })).toBeVisible()
})

test('Abrir salas no estira la página: el día se recorre adentro de la caja', async ({ app, screen, browser }) => {
  // Once salas con la carga máxima (Abril); el resto de los tests va con la normal.
  await browser.addInitScript("sessionStorage.removeItem('carga')")
  await app.open('/')
  await expect(screen.getByRole('region', 'All rooms')).toBeVisible()
  const alto = () => browser.evaluate(() => document.documentElement.scrollHeight)
  const antes = await alto()
  await screen.getByRole('button', /^Operatory 1\D/).tap()
  await screen.getByRole('button', /^Operatory 2\D/).tap()
  expect(await alto()).toBe(antes)
})

test('Rooms: el Filter deja ver sólo las salas elegidas, y abrirlas no estira la página', async ({ app, screen, browser }) => {
  await browser.addInitScript("sessionStorage.removeItem('carga')")
  await app.open('/')
  const salas = screen.getByRole('group', 'Rooms').getByRole('button', /^Operatory \d+\D/)
  await expect(salas).toHaveCount(10)
  await screen.getByRole('button', /Filter rooms/).tap()
  await screen.getByRole('menuitemcheckbox', /^Operatory 1\D/).tap()
  await screen.getByRole('menuitemcheckbox', /^Operatory 4\D/).tap()
  await screen.getByRole('menuitemcheckbox', /^Operatory 4\D/).press('Escape')
  await expect(salas).toHaveCount(2)
  const alto = () => browser.evaluate(() => document.documentElement.scrollHeight)
  const antes = await alto()
  await screen.getByRole('group', 'Rooms').getByRole('button', /^Operatory 1\D/).tap()
  await screen.getByRole('group', 'Rooms').getByRole('button', /^Operatory 4\D/).tap()
  await expect(screen.getByRole('region', 'All rooms')).toBeVisible()
  expect(await alto()).toBe(antes)
})
