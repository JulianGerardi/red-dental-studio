import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Notifications: el filtro de fecha (la DateNav del Dashboard). Los datos son relativos a hoy. Ver
   design-reference/figma/modulos/notifications.md (2026-12-02). */

const haceDias = (n: number) => {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n)
}
const nombreDia = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const meses = (a: Date, b: Date) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()

test('Today acota la lista y las pestañas al día; la ✕ vuelve a todas las fechas', async ({ app, screen }) => {
  await app.open('/notifications')
  const nav = screen.getByRole('group', 'Filter notifications by date')
  await expect(nav).toContainText('All dates')
  await expect(screen.getByText(/^Weekly report is ready$/).first()).toBeVisible()

  await nav.getByRole('button', 'Today').tap()
  await expect(nav.getByRole('button', 'Today')).toHaveAttribute('aria-pressed', 'true')
  await expect(screen.getByText(/^Referral expires today/)).toBeVisible()
  await expect(screen.getByText(/^Weekly report is ready$/)).toHaveCount(0)

  await nav.getByRole('button', 'Clear date').tap()
  await expect(nav).toContainText('All dates')
  await expect(screen.getByText(/^Weekly report is ready$/).first()).toBeVisible()
})

test('Dos clics en el calendario arman un rango; sin nada, el vacío ofrece Clear dates', async ({ app, screen }) => {
  await app.open('/notifications')
  const nav = screen.getByRole('group', 'Filter notifications by date')
  const desde = haceDias(21)
  const hasta = haceDias(14)
  await nav.getByRole('button', 'All dates').tap()
  for (let i = 0; i < meses(desde, new Date()); i++) await screen.getByRole('button', 'Previous month').tap()
  await screen.getByRole('button', nombreDia(desde)).tap()
  await expect(screen.getByText('Now pick the end date.')).toBeVisible()
  if (meses(desde, hasta)) await screen.getByRole('button', 'Next month').tap()
  await screen.getByRole('button', nombreDia(hasta)).tap()

  await expect(nav.getByRole('button', 'Previous 8 days')).toBeVisible()
  await expect(screen.getByText(/^Insurance verified$/)).toBeVisible()
  await expect(screen.getByText(/^Referral expires today/)).toHaveCount(0)

  await screen.getByRole('tab', /Unread/).tap()
  await expect(screen.getByText('No unread notifications on these dates')).toBeVisible()
  await screen.getByRole('button', 'Clear dates').first().tap()
  await expect(screen.getByText(/^Referral expires today/)).toBeVisible()
})

test('Sólo Inbox y Unread; el ojo marca leída o no leída y cambia el número de Unread', async ({ app, screen }) => {
  await app.open('/notifications')
  await expect(screen.getByRole('tab')).toHaveCount(2)
  await expect(screen.getByRole('tab', /Pending|Archived/)).toHaveCount(0)
  await expect(screen.getByRole('tab', /Unread/)).toHaveText(/8/)

  const fila = screen.getByRole('listitem').filter({ hasText: 'Lab results are back' }).first()
  await fila.hover()
  await fila.getByRole('button', 'Mark as read').tap()
  await expect(screen.getByRole('tab', /Unread/)).toHaveText(/7/)
  await fila.getByRole('button', 'Mark as unread').tap()
  await expect(screen.getByRole('tab', /Unread/)).toHaveText(/8/)
})
