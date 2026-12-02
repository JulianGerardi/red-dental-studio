import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Notifications: el filtro de fecha (la DateNav del Dashboard). Los datos son relativos a hoy. Ver
   design-reference/figma/modulos/notifications.md (2026-12-02). */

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

test('Un día sin notificaciones muestra el vacío, que ofrece Clear date', async ({ app, screen }) => {
  await app.open('/notifications')
  const nav = screen.getByRole('group', 'Filter notifications by date')
  await nav.getByRole('button', 'Today').tap()
  await nav.getByRole('button', 'Next day').tap()
  await expect(screen.getByText('No notifications on this day')).toBeVisible()
  await screen.getByRole('tab', /Unread/).tap()
  await expect(screen.getByText('No unread notifications on this day')).toBeVisible()

  await screen.getByRole('button', 'Clear date').first().tap()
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
