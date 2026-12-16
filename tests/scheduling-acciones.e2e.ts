import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* El botón partido del detalle, como en red: la acción del estado y, en la ⌄, el resto (scheduling.md, 2026-12-04). */

test('Proposed pasa a Booked y después a Check in desde el detalle', async ({ app, screen }) => {
  await app.open('/scheduling')
  await screen.getByRole('button', /Sofia Chen/).first().tap()
  const detalle = screen.getByRole('dialog', /Appointment details for Sofia Chen/)
  await detalle.getByRole('button', 'Booked').tap()
  await expect(screen.getByText('The appointment status has been updated to Booked.')).toBeVisible()

  // Booked: en la ⌄ No-show gris hasta la hora del turno (como en el Dashboard) y Cancel.
  await detalle.getByRole('button', 'More options').tap()
  await expect(screen.getByRole('menuitem', 'No-show')).toHaveAttribute('aria-disabled', 'true')
  await expect(screen.getByRole('menuitem', 'Cancel')).toBeVisible()
  await screen.getByRole('menuitem', 'Cancel').press('Escape')
  await detalle.getByRole('button', 'Check in').tap()
  await expect(screen.getByText('Sofia Chen has been checked in.')).toBeVisible()
  await expect(detalle.getByRole('button', 'Cancel')).toBeVisible()
})

test('Waiting list saca el turno de la grilla', async ({ app, screen }) => {
  await app.open('/scheduling')
  await screen.getByRole('button', /Sofia Chen/).first().tap()
  const detalle = screen.getByRole('dialog', /Appointment details for Sofia Chen/)
  await detalle.getByRole('button', 'More options').tap()
  await screen.getByRole('menuitem', 'Waiting list').tap()
  await screen.getByRole('dialog', 'Move to Waiting List').getByRole('button', 'Confirm').tap()
  await expect(screen.getByText('Sofia Chen was moved to the waiting list.')).toBeVisible()
  await expect(screen.getByRole('button', /Sofia Chen/)).toHaveCount(0)
})

test('Un turno de la pila se abre sin cerrar la lista', async ({ app, screen, browser }) => {
  // Las pilas salen con la carga máxima (Abril); el resto de los tests va con la normal.
  await browser.addInitScript("sessionStorage.removeItem('carga')")
  await app.open('/scheduling')
  await screen.getByRole('tab', 'Week').tap()
  await screen.getByRole('button', /more appointments/).first().tap()
  const fila = screen.getByRole('button', /Fulfilled$/).first()
  await fila.tap()
  const detalle = screen.getByRole('dialog', /Appointment details for/)
  await expect(detalle).toBeVisible()
  await expect(fila).toBeVisible()
  await detalle.press('Escape')
  await expect(detalle).toHaveCount(0)
  await expect(fila).toBeVisible()
})
