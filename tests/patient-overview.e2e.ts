import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Overview del paciente: Pending documents arriba de Pending task a la izquierda (2026-10-19; antes al revés) y
   Appointments en la columna de la derecha, con 7 turnos a la vista. Ver design-reference/figma/modulos/patient-dashboard.md. */

test('Pending documents arriba de Pending task y Appointments a la derecha', async ({ app, screen }) => {
  await app.open('/patients/1')
  const tareas = await screen.getByRole('heading', 'Pending task').boundingBox()
  const docs = await screen.getByRole('heading', 'Pending documents').boundingBox()
  const turnos = await screen.getByRole('heading', 'Appointments').boundingBox()
  expect(tareas && docs && turnos).toBeTruthy()
  expect(tareas!.y).toBeGreaterThan(docs!.y)
  expect(Math.abs(docs!.x - tareas!.x)).toBeLessThan(2)
  expect(turnos!.x).toBeGreaterThan(docs!.x + 400)
  expect(Math.abs(turnos!.y - docs!.y)).toBeLessThan(20)
  /* Appointments también scrollea adentro, del alto fijo de la fila (patient-dashboard.md, 2026-10-29). */
  await expect(screen.getByRole('region', 'All appointments')).toBeVisible()
  /* Ninguna de las tres lleva "Show N more": cargan solas al scrollear (patient-dashboard.md, 2026-10-28). */
  await expect(screen.getByRole('button', /Show \d+ more/)).toHaveCount(0)
})

/* Pestañas por urgencia y el tipo en Filter (Julián, 2026-12-22; antes tabs por tipo); el resto carga al acercarse al final
   del scroll, sin botón (patient-dashboard.md, 2026-10-28). El paciente no se repite en cada fila. */
test('Pending task: pestañas por urgencia y Filter por tipo, sin el nombre del paciente', async ({ app, screen }) => {
  await app.open('/patients/1')
  const tabs = screen.getByRole('tablist', 'Pending tasks by due date')
  await expect(tabs.getByRole('tab', /^Overdue \(2\)/)).toHaveAttribute('aria-selected', 'true')
  await tabs.getByRole('tab', /^Due this week \(4\)/).tap()
  await expect(screen.getByText(/^Dr\. Elena Martinez · Ended /).first()).toBeVisible()
  await expect(screen.getByText(/^John Smith · /)).toHaveCount(0)

  await screen.getByRole('button', /^Filter pending tasks/).tap()
  await screen.getByRole('menuitemradio', /^Referrals/).tap()
  await expect(screen.getByText('No results match your filters')).toHaveCount(0)
  await expect(screen.getByText('Nothing due this week')).toBeVisible()
  await expect(tabs.getByRole('tab', /^Later \(2\)/)).toBeVisible()
})

/* Pending documents, con las mismas pestañas y fila: sólo consentimientos (Julián, 2026-12-22). La caja mide siempre lo
   mismo, para no saltar al cambiar de pestaña. */
test('Pending documents: consentimientos por urgencia y Filter por tipo', async ({ app, screen }) => {
  await app.open('/patients/1')
  const tabs = screen.getByRole('tablist', 'Pending documents by due date')
  await expect(tabs.getByRole('tab', /^Overdue \(2\)/)).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByText(/^Consent – Treatment plan – Restorative Plan/)).toBeVisible()

  await tabs.getByRole('tab', /^Later/).tap()
  await expect(screen.getByText(/^Consent – Procedures – D2391/)).toBeVisible()
  await screen.getByRole('button', /^Filter pending documents/).tap()
  await screen.getByRole('menuitemradio', /^Consent – Treatment plan/).tap()
  await expect(screen.getByText(/^Consent – Procedures – D2391/)).toHaveCount(0)
  await expect(screen.getByText(/^Consent – Treatment plan – Bridge Option/)).toBeVisible()
})
