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

/* Los ocho exámenes (clinical-mode.md, 2026-12-13): cada uno con sus órdenes y las reglas de su Save. */
test('Voice mode cubre todos los exámenes', async ({ app, screen }) => {
  await app.open('/patients/patient-0001/clinical-mode?tab=Vitals')
  await screen.getByRole('button', 'Voice mode').first().tap()

  const voz = screen.getByRole('dialog', 'Voice mode')
  const decir = async (texto: string) => {
    await voz.getByPlaceholder('Type what you would say').fill(texto)
    await voz.getByRole('button', 'Say').tap()
  }
  // Vitals: se valida con los rangos del examen y se guarda sin encuentro, como ahí.
  await decir('Blood pressure 128 over 84')
  await expect(voz.getByText('Blood pressure 128/84 mmHg · Stage 1 HTN')).toBeVisible()
  await decir('Respiration 70')
  await expect(voz.getByText('Respiration rate must be between 4 and 60 breaths per minute')).toBeVisible()
  await decir('Save')
  await expect(voz.getByText('Vital measures saved.')).toBeVisible()
  // ROS: lo dicho queda pendiente y Save pide el encuentro.
  await decir('ROS')
  await decir('Chest pain positive')
  await expect(voz.getByText('Chest pain · Positive')).toBeVisible()
  await decir('Save')
  await expect(voz.getByText('Start an encounter for this patient before saving the exam.')).toBeVisible()
  await voz.getByRole('button', 'Start encounter').tap()
  await decir('Save')
  await expect(voz.getByText('The condition has been successfully saved to the exam.')).toBeVisible()
  await decir('Physical')
  await decir('All negative')
  await expect(voz.getByText(/All categories · \d+ Negative/)).toBeVisible()
  // Dental assessment: pieza, New Condition y Save.
  await decir('Dental assessment')
  await decir('Tooth nineteen. Add condition. Enamel caries. Save')
  await expect(voz.getByText('Saved · Tooth 19 · Enamel caries')).toBeVisible()
  // Periodontal: examen nuevo, profundidades por cara, sangrado y Save.
  await decir('Periodontal')
  await decir('New exam. Tooth three. Three two three')
  await expect(voz.getByText('Tooth 3 · Buccal 3 2 3')).toBeVisible()
  await decir('Bleeding')
  await expect(voz.getByText('Tooth 3 · Buccal · bleeding on all sites')).toBeVisible()
  await decir('Save')
  await expect(voz.getByText(/Periodontal exam saved on/)).toBeVisible()
  await decir('Exit voice mode')
  await expect(screen.getByRole('button', 'Voice mode').first()).toBeVisible()
})
