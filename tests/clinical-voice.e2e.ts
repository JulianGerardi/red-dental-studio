import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* Modo voz de Clinical Mode (clinical-mode.md, 2026-12-12): la voz es simulada, se escribe lo que diría el odontólogo. */

test('Voice mode responde a lo dicho y respeta el encuentro', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Radiographic')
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
  // Sin encuentro no se cambia nada, igual que en el examen.
  await decir('Mark as treated')
  await expect(voz.getByText('You cannot perform actions without an active encounter.')).toBeVisible()
  await voz.getByRole('button', 'Start encounter').tap()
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
