import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* El botón partido del detalle, como en red: la acción del estado y, en la ⌄, el resto (scheduling.md, 2026-12-04). */

test('Proposed pasa a Booked y después a No-show desde el detalle', async ({ app, screen }) => {
  await app.open('/scheduling')
  await screen.getByRole('button', /Sofia Chen/).first().tap()
  const detalle = screen.getByRole('dialog', /Appointment details for Sofia Chen/)
  await detalle.getByRole('button', 'Booked').tap()
  await expect(screen.getByText('The appointment status has been updated to Booked.')).toBeVisible()

  // Booked: Check in, y en la ⌄ No-show y Cancel.
  await expect(detalle.getByRole('button', 'Check in')).toBeVisible()
  await detalle.getByRole('button', 'More options').tap()
  await screen.getByRole('menuitem', 'No-show').tap()
  await screen.getByRole('dialog', 'Mark as no show?').getByRole('button', 'Mark as no show').tap()
  await expect(screen.getByText('The appointment status has been updated to No show.')).toBeVisible()
  await expect(detalle.getByRole('button', 'Check in')).toHaveCount(0)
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
