import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* En el celular la página no se corre de costado (README, 2026-12-28). */
for (const [ruta, espera] of [['/patients/patient-0001/clinical-mode', 'Treatment plan'], ['/billing/claims', 'All dates']] as const) {
  test(`${ruta} entra en 320, 375 y 390 px`, async ({ app, screen, browser }) => {
    for (const width of [320, 375, 390]) {
      await browser.setViewport({ width, height: 844 })
      await app.open(ruta)
      await expect(screen.getByText(espera, { exact: true }).first()).toBeVisible()
      expect(await browser.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
    }
  })
}
