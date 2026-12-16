import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Modo voz de Clinical Mode (clinical-mode.md, 2026-12-12 y 13): escucha por el micrófono; acá, con ?typed, lo dicho se escribe. */

test('Voice mode responde a lo dicho y respeta el encuentro', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Radiographic&typed=1')
  await screen.getByRole('button', 'Voice mode').first().tap()

  const voz = screen.getByRole('dialog', 'Voice mode')
  const decir = async (texto: string) => {
    await voz.getByPlaceholder('Type what you would say').fill(texto)
    await voz.getByRole('button', 'Say').tap()
  }
  // Escucha desde que se entra, sin frase de activación; pausado no hace nada hasta que se reanuda.
  await expect(voz.getByText('Listening…')).toBeVisible()
  await decir('Stop listening')
  await expect(voz.getByText(/Paused · say “Start listening” to resume/)).toBeVisible()
  await decir('Go to finding three')
  await expect(voz.getByText(/Paused · say “Start listening” to resume/)).toBeVisible()
  await decir('Start listening')
  await decir('Go to finding three')
  await expect(voz.getByText('Finding 3 · Tooth 30')).toBeVisible()
  // El detalle aparece sólo en el diente que se elige; al inicio quedan los números solos (2026-12-14).
  await expect(voz.getByText(/Condition: Periapical radiolucency/).first()).toBeVisible()
  await decir('Show all')
  await expect(voz.getByText(/Condition: Periapical radiolucency/)).toHaveCount(0)
  await decir('Tooth 30')
  await expect(voz.getByText('Finding 3 · Tooth 30')).toBeVisible()
  // Lo que el navegador escribe por cómo suena también se entiende: "next image" con acento le llega "next emoji".
  await decir('Next emoji')
  // La cabecera dice qué imagen es (clinical-mode.md, 2026-12-14, tipo de imagen).
  await expect(voz.getByText(/Image 2 of 3 · Bitewing/)).toBeVisible()
  await decir('Previous email')
  await expect(voz.getByText('Image 1 of 3')).toBeVisible()
  await decir('I dont think so')
  await expect(voz.getByText(/Didn’t catch “I dont think so”/)).toBeVisible()
  await decir('Go to finding three')
  // Sin encuentro no se cambia nada, igual que en el examen.
  await decir('Mark as treated')
  await expect(voz.getByText('No active encounter · say “Start encounter”')).toBeVisible()
  await decir('Start encounter')
  await expect(voz.getByText('The encounter has been updated to In progress.')).toBeVisible()
  await decir('Mark as treated')
  await expect(voz.getByText('Finding 3 is now Treated')).toBeVisible()
  await decir('Undo')
  await expect(voz.getByText(/Undone · Finding 3 is Monitoring again/)).toBeVisible()
  // Al salir queda en el examen que se estaba viendo.
  await decir('Intraoral')
  await expect(voz.getByText('Intraoral exam')).toBeVisible()
  await decir('Exit voice mode')
  await expect(screen.getByRole('button', 'Voice mode').first()).toBeVisible()
})

/* El modo voz va sólo en Extraoral, Intraoral y Radiographic (clinical-mode.md, 2026-12-13). */
test('Voice mode carga una condición en un gráfico, con el encuentro dicho por voz', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Extraoral&typed=1')
  await screen.getByRole('button', 'Voice mode').first().tap()

  const voz = screen.getByRole('dialog', 'Voice mode')
  const decir = async (texto: string) => {
    await voz.getByPlaceholder('Type what you would say').fill(texto)
    await voz.getByRole('button', 'Say').tap()
  }
  // "Add finding" vale en cualquier examen, también como lo escribe el navegador con acento ("at finding").
  await decir('Select right forehead. At finding')
  await expect(voz.getByText('No active encounter · say “Start encounter”')).toBeVisible()
  await decir('Start encounter. Add condition. Blister')
  await expect(voz.getByText('Condition set · add descriptors or save')).toBeVisible()
  await decir('Red. Save')
  await expect(voz.getByText('Saved · Right forehead · Blister')).toBeVisible()
  // Los exámenes sin modo voz no se abren al nombrarlos: se toma como charla.
  await decir('Vitals')
  await expect(voz.getByText('Listening…')).toBeVisible()
})

test('Los demás exámenes no tienen Voice mode', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Vitals')
  await expect(screen.getByText(/^Blood pressure$/).first()).toBeVisible()
  await expect(screen.getByRole('button', 'Voice mode')).toHaveCount(0)
  await app.open('/patients/patient-0001/clinical-mode?voice=perio')
  await expect(screen.getByText(/^Mara Otero$/).first()).toBeVisible()
  await expect(screen.getByRole('dialog', 'Voice mode')).toHaveCount(0)
})

/* En la pantalla del TV no hay nada para tipear ni botones de demo: todo se dice. */
test('Voice mode sin ?typed no muestra controles de prueba', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?voice=radiographic')
  await expect(screen.getByRole('dialog', 'Voice mode')).toBeVisible()
  await expect(screen.getByPlaceholder('Type what you would say')).toHaveCount(0)
  await expect(screen.getByText(/Simulated voice/)).toHaveCount(0)
})
