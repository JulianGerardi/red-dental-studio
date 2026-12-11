import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Claims del paciente (CON-4056). Ver design-reference/figma/modulos/claims.md. */

test('Create claim agrupa lo elegido y deja los borradores en el listado', async ({ app, screen }) => {
  await app.open('/patients/john-smith/ledger')
  await screen.getByRole('button', 'Create claim').tap()
  await expect(screen.getByRole('button', /Next step/)).toBeDisabled()
  await expect(screen.getByText(/Cigna Dental coverage ended on 03\/31\/2025/)).toBeVisible()

  await screen.getByRole('checkbox', 'Select D7240').tap()
  await screen.getByRole('checkbox', 'Select D2740').tap()
  await screen.getByRole('button', /Next step/).tap()
  await expect(screen.getByRole('heading', '2 claims will be created')).toBeVisible()

  await screen.getByRole('button', 'Create drafts').tap()
  await expect(screen.getByText('The draft claims have been successfully created.')).toBeVisible()
  await expect(screen.getByRole('heading', 'Claims')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 7 of 7 results/)).toBeVisible()
})

test('Un borrador de otra Location se edita, se genera y muestra su PDF', async ({ app, screen }) => {
  await app.open('/patients/john-smith/claims/8')
  await expect(screen.getByRole('heading', 'Draft claim')).toBeVisible()
  await expect(screen.getByText('Northgate Clinic')).toBeVisible()

  await screen.getByRole('button', 'Generate claim').tap()
  await expect(screen.getByText('The claim has been successfully generated.')).toBeVisible()
  await expect(screen.getByRole('heading', 'Claim CLM-000010')).toBeVisible()
  await expect(screen.getByRole('button', 'Save draft')).toHaveCount(0)

  await screen.getByRole('button', 'View PDF').tap()
  await expect(screen.getByRole('heading', 'Dental Claim Form')).toBeVisible()
})

test('Con algo sin resolver no se genera, y Delete draft lo saca del listado', async ({ app, screen }) => {
  await app.open('/patients/john-smith/claims/11')
  await expect(screen.getByText('Billing profile: action required')).toBeVisible()
  await expect(screen.getByRole('button', 'Generate claim')).toBeDisabled()

  await screen.getByRole('button', 'Delete draft').tap()
  await expect(screen.getByText(/Delete this draft claim\?/)).toBeVisible()
  await screen.getByRole('button', 'Delete draft').last().tap()
  await expect(screen.getByText('The draft claim has been successfully deleted.')).toBeVisible()
  await expect(screen.getByText(/Showing 1 to 4 of 4 results/)).toBeVisible()
})

test('El Claims Manager se abre desde Billing, busca y abre el claim de otro paciente', async ({ app, screen }) => {
  await app.open('/billing')
  await screen.getByRole('link', 'Claims').tap()
  await expect(screen.getByText(/Showing 1 to 10 of 11 results/)).toBeVisible()

  await screen.getByRole('textbox', 'Search claims').fill('zzz')
  await expect(screen.getByText('No claims match your filters.')).toBeVisible()
  await screen.getByRole('textbox', 'Search claims').fill('rivera')
  await expect(screen.getByText(/Showing 1 to 1 of 1 results/)).toBeVisible()

  await screen.getByRole('button', 'CLM-000009').tap()
  await expect(screen.getByRole('heading', 'Claim CLM-000009')).toBeVisible()
  await screen.getByRole('button', 'Back to claims').tap()
  await expect(screen.getByRole('textbox', 'Search claims')).toBeVisible()
})

test('En Roles, Manage Claim tilda también Read Claim', async ({ app, screen }) => {
  await app.open('/settings/roles/new')
  await screen.getByRole('button', /^Claims/).tap()
  await screen.getByRole('checkbox', 'Manage Claim').tap()
  await expect(screen.getByRole('checkbox', 'Read Claim')).toHaveAttribute('aria-checked', 'true')
})
