import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* My profile: Profile del menú de cuenta abre los datos de la persona (profile.md, 2026-12-03; contraseña CON-2899). */

test('Profile abre My profile, guarda y el header muestra el nombre nuevo', async ({ app, screen }) => {
  await app.open('/')
  await screen.getByRole('button', /Sarah Stone/).tap()
  await screen.getByRole('menuitem', 'Profile').tap()
  await expect(screen.getByRole('heading', 'My profile')).toBeVisible()

  await screen.getByRole('textbox', /First name/).fill('')
  await screen.getByRole('button', 'Save changes').tap()
  await expect(screen.getByText('This field is required.')).toBeVisible()

  await screen.getByRole('textbox', /First name/).fill('Sara')
  await screen.getByRole('button', 'Save changes').tap()
  await expect(screen.getByText('Your profile has been updated.')).toBeVisible()
  await expect(screen.getByRole('button', /Sara Stone/)).toBeVisible()
})

test('la contraseña nueva sigue las reglas y tiene que coincidir', async ({ app, screen }) => {
  await app.open('/profile')
  await screen.getByLabel(/Current password/).fill('old-password')
  await screen.getByLabel(/^New password/).fill('short')
  await screen.getByLabel(/Confirm new password/).fill('other')
  await screen.getByRole('button', 'Update password').tap()
  await expect(screen.getByText(/Please choose a stronger password/)).toBeVisible()
  await expect(screen.getByText('Passwords do not match')).toBeVisible()

  await screen.getByLabel(/^New password/).fill('a-strong-pass!')
  await screen.getByLabel(/Confirm new password/).fill('a-strong-pass!')
  await screen.getByRole('button', 'Update password').tap()
  await expect(screen.getByText('Your password has been updated.')).toBeVisible()
})
