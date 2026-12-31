import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* La voz de toda la app y Treatment por voz (clinical-mode.md, 2026-12-30): con ?typed, lo dicho se escribe. */

test('Treatment se contesta por voz, con preguntas encadenadas y sin guardar solo', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Treatment&typed=1')
  await screen.getByRole('button', 'Voice').first().tap()
  const voz = screen.getByRole('region', 'Voice assistant')
  const decir = async (texto: string) => {
    await voz.getByLabel('Type your answer or command').fill(texto)
    await voz.getByRole('button', 'Send').tap()
  }
  await decir('Open health history')
  await expect(voz.getByText('0 of 24')).toBeVisible()
  // La charla con el paciente no contesta nada.
  await decir('so how have you been since the last time')
  await expect(voz.getByText('0 of 24')).toBeVisible()
  await decir('two')
  await decir('March 5 2026')
  // "Yes" abre las preguntas que dependen de ella y pasa a la primera.
  await decir('yes')
  await expect(voz.getByText('3 of 26')).toBeVisible()
  await decir('High cholesterol')
  await decir('next')
  await decir('no, no')
  await expect(voz.getByText(/step ready/)).toBeVisible()
  // Con el paso listo, un "yes" suelto no cambia la última respuesta.
  await decir('yes')
  await expect(voz.getByText('6 of 26')).toBeVisible()
  await decir('save')
  await expect(voz.getByText(/Encounter required/)).toBeVisible()
  await decir('Start encounter')
  await decir('save')
  await expect(voz.getByText('General Health saved · Medical Conditions')).toBeVisible()
  await decir('no to the rest')
  await expect(voz.getByText(/Answer No to 7 questions/)).toBeVisible()
  await expect(voz.getByText('6 of 26')).toBeVisible()
  await decir('confirm')
  await expect(voz.getByText('13 of 26')).toBeVisible()
  await decir('Go to vitals')
  await expect(voz.getByText('Vitals')).toBeVisible()
  await decir('Turn off voice')
  await expect(voz).toHaveCount(0)
})

test('Cuando la voz falla ofrece qué contestar, y lo entendido se deshace con un toque', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Treatment&typed=1')
  await screen.getByRole('button', 'Voice').first().tap()
  const voz = screen.getByRole('region', 'Voice assistant')
  const decir = async (texto: string) => {
    await voz.getByLabel('Type your answer or command').fill(texto)
    await voz.getByRole('button', 'Send').tap()
  }
  await decir('Open health history')
  // Dice qué oyó, y las respuestas siguen ahí para tocar.
  await decir('maybe tomorrow')
  await expect(voz.getByText('You said “maybe tomorrow”')).toBeVisible()
  await voz.getByRole('button', 'Good').tap()
  await expect(voz.getByText('1 of 24')).toBeVisible()
  await voz.getByRole('button', 'Undo').tap()
  await expect(voz.getByText('0 of 24')).toBeVisible()
})

test('En la conversación se habla y va con Send, sin mostrar lo dicho', async ({ app, screen, browser }) => {
  await app.open('/patients/patient-0001?typed=1')
  await screen.getByRole('button', 'Voice').first().tap()
  const voz = screen.getByRole('region', 'Voice assistant')
  const hablar = (texto: string) => browser.evaluate((t) => { window.dispatchEvent(new CustomEvent('voz-dicho', { detail: { texto: t } })) }, texto)
  // Desde la ficha, pedirlo como sale hablando abre Treatment en la pantalla.
  await voz.getByLabel('Type your answer or command').fill('I want to see the treatment')
  await voz.getByRole('button', 'Send').tap()
  await expect(voz.getByText('0 of 7')).toBeVisible()
  await voz.getByRole('button', 'Conversation').tap()
  // Sólo el micrófono, la onda y Send.
  await expect(voz.getByRole('textbox')).toHaveCount(0)
  await expect(voz.getByRole('button', 'Send')).toBeDisabled()
  // Lo dicho no hace nada hasta mandarlo.
  await hablar('Open health history')
  await expect(voz.getByRole('button', 'Send')).toBeEnabled()
  await expect(voz.getByText('Open health history')).toHaveCount(0)
  await expect(screen.getByText('How would you describe your general health?')).toHaveCount(0)
  await voz.getByRole('button', 'Send').tap()
  await expect(screen.getByText('How would you describe your general health?').first()).toBeVisible()
  // También se manda y se borra hablando o tocando.
  await hablar('poor')
  await voz.getByRole('button', 'Clear message').tap()
  // Al volver a hablar después de un "quisiste decir", tampoco se ve lo dicho.
  await hablar('skejuling')
  await hablar('send')
  await expect(voz.getByRole('group', 'Did you mean')).toBeVisible()
  await browser.evaluate(() => { window.dispatchEvent(new CustomEvent('voz-dicho', { detail: { texto: 'goo', entera: false } })) })
  await expect(voz.getByRole('group', 'Did you mean')).toHaveCount(0)
  await expect(voz.getByText('goo')).toHaveCount(0)
  await hablar('good')
  await hablar('send')
  await expect(voz.getByText('Good')).toBeVisible()
  await voz.getByRole('button', 'Hide conversation').tap()
  await expect(voz.getByText('1 of 24')).toBeVisible()
  await voz.getByRole('button', 'Turn off voice').tap()
  await expect(voz).toHaveCount(0)
})

test('En tablet la voz es una barra y una pregunta aguanta 40 opciones', async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 820, height: 1180 })
  await app.open('/patients/patient-0001/clinical-mode?tab=Treatment&typed=1')
  await screen.getByRole('button', 'Voice').first().tap()
  const voz = screen.getByRole('region', 'Voice assistant')
  const decir = async (texto: string) => {
    await voz.getByLabel('Type your answer or command').fill(texto)
    await voz.getByRole('button', 'Send').tap()
  }
  expect(await browser.evaluate(() => document.querySelector('[data-voz-barra] form')!.getBoundingClientRect().height)).toBe(64)
  await decir('Open treatment performed')
  // Con varias opciones no salta sola a la que sigue.
  await decir('option thirty seven')
  await decir('post and core and sealants')
  await expect(voz.getByText('Simple extraction, Post and core, Sealants')).toBeVisible()
  // "Crown" son seis: las ofrece y no elige por nadie.
  await decir('crown')
  await expect(voz.getByText('Which one?')).toBeVisible()
  await voz.getByRole('button', 'Implant crown').tap()
  await expect(voz.getByText('4 selected')).toBeVisible()
})

test('En tablet el menú de Clinical Mode va abajo, la tira queda fija y la voz se achica sola', async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 820, height: 1180 })
  await app.open('/patients/patient-0001/clinical-mode?typed=1')
  const menu = screen.getByRole('navigation', 'Clinical sections')
  await menu.getByRole('button', 'Exams').tap()
  await screen.getByRole('button', { name: 'Extraoral', exact: true }).first().tap()
  await browser.evaluate(() => window.scrollTo(0, 600))
  await expect.poll(() => browser.evaluate(() => Math.round([...document.querySelectorAll('button')].find((b) => b.textContent === 'Radiographic')!.getBoundingClientRect().top))).toBeLessThan(40)
  // La voz se prende desde la barra y, sin nadie hablando, se achica.
  await menu.getByRole('button', 'Voice').tap()
  await expect(screen.getByText('Say it or type it here')).toBeVisible()
  await expect.poll(() => browser.evaluate(() => document.querySelectorAll('[data-quieta]').length), { timeout: 8000 }).toBe(1)
  await menu.getByRole('button', 'Voice').tap()
  await expect(screen.getByRole('region', 'Voice assistant')).toHaveCount(0)
  // Acostada, las secciones vuelven arriba.
  await browser.setViewport({ width: 1180, height: 820 })
  await expect(menu).toHaveCount(0)
  await expect(screen.getByRole('tab', 'Records')).toBeVisible()
})

test('La voz dice qué se puede decir, qué se quiso decir y deja escribir', async ({ app, screen, browser }) => {
  await browser.setViewport({ width: 390, height: 844 })
  await app.open('/?typed=1')
  await screen.getByRole('button', { name: 'Voice', exact: true }).first().tap()
  const voz = screen.getByRole('region', 'Voice assistant')
  const campo = voz.getByLabel('Type your answer or command')
  await expect(voz.getByRole('group', 'You can say').getByRole('button', 'Go to Patients')).toBeVisible()
  // Escribiendo, quedan las que coinciden.
  await campo.fill('go to bil')
  await expect(voz.getByRole('button', 'Go to Billing')).toBeVisible()
  await expect(voz.getByRole('button', 'Go to Patients')).toHaveCount(0)
  // Mal dicho: ofrece lo parecido y tocarlo lo hace.
  await campo.fill('skejuling')
  await voz.getByRole('button', 'Send').tap()
  await expect(voz.getByText('You said “skejuling”')).toBeVisible()
  await voz.getByRole('group', 'Did you mean').getByRole('button', 'Go to Scheduling').tap()
  await expect(screen.getByRole('heading', 'Scheduling')).toBeVisible()
  await voz.getByRole('button', 'Turn off voice').tap()
  await expect(voz).toHaveCount(0)
})
