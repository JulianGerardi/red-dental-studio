import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Overview del paciente: Pending documents arriba de Pending tasks a la izquierda (2026-10-19; antes al revés) y
   Appointments en la columna de la derecha, con 7 turnos a la vista. Ver design-reference/figma/modulos/patient-dashboard.md. */

test('Pending documents arriba de Pending tasks y Appointments a la derecha', async ({ app, screen }) => {
  await app.open('/patients/1')
  const tareas = await screen.getByRole('heading', 'Pending tasks').boundingBox()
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

/* Una pestaña por tipo, en este orden, y el paciente no se repite en cada fila (CON-4323; patient-dashboard.md, 2026-12-28). */
test('Pending tasks: una pestaña por tipo, sin el nombre del paciente', async ({ app, screen }) => {
  await app.open('/patients/1')
  const tabs = screen.getByRole('tablist', 'Pending tasks by type')
  await expect(tabs.getByRole('tab')).toHaveCount(4)
  await expect(tabs.getByRole('tab', /^Clinical note \(3\)/)).toHaveAttribute('aria-selected', 'true')
  await tabs.getByRole('tab', /^Prescription \(2\)/).tap()
  await expect(screen.getByText(/^Dr\. Elena Martinez · Registered /).first()).toBeVisible()
  await expect(screen.getByText(/^John Smith · /)).toHaveCount(0)
})

/* Sin pestañas: primero los que tienen fecha límite y Filter por tipo, que deja un chip con su ✕ (CON-4321). */
test('Pending documents: orden por fecha y Filter por tipo con su chip', async ({ app, screen, browser }) => {
  await app.open('/patients/1')
  await expect(screen.getByText(/^Consent – Treatment plan – Restorative Plan/)).toBeVisible()
  const tiempos = () => browser.evaluate(() => [...document.querySelectorAll('li')].map((l) => /Consent –.*?((Overdue|Due in|Pending) \d+ days?)/.exec(l.textContent ?? '')?.[1]).filter(Boolean))
  expect((await tiempos()).slice(0, 5)).toEqual(['Overdue 5 days', 'Overdue 1 day', 'Due in 2 days', 'Due in 14 days', 'Pending 8 days'])

  await screen.getByRole('button', /^Filter pending documents/).tap()
  await expect(screen.getByRole('menuitemradio', /^All types\s*7$/)).toBeVisible()
  await screen.getByRole('menuitemradio', /^Consent – Procedures\s*3$/).tap()
  await expect(screen.getByText(/^Consent – Treatment plan – Restorative Plan/)).toHaveCount(0)
  await screen.getByRole('menuitemradio', /^Consent – Procedures/).press('Escape')
  await screen.getByRole('button', 'Remove the Consent – Procedures filter').tap()
  await expect(screen.getByText(/^Consent – Treatment plan – Restorative Plan/)).toBeVisible()
})
