import { test } from '@e2e-dev/web'
import { expect } from 'e2e'

/* PDFs: la página aparte con las plantillas de los PDF del backend (/pdfs/, fuera de la app). Ver design-reference/figma/modulos/pdfs.md (2026-11-25). */

test('Elegir un PDF muestra cuándo se genera, de dónde sale el diseño, sus variables y sus listas', async ({ app, screen }) => {
  await app.open('/pdfs/#lab-order')
  await expect(screen.getByRole('heading', /^Lab order$/)).toBeVisible()
  await expect(screen.getByText(/^Same as the app$/)).toBeVisible()

  await screen.getByRole('link', /^Prescription/).tap()
  await expect(screen.getByRole('heading', /^Prescription$/)).toBeVisible()
  await expect(screen.getByText(/^Same as the app$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{#medications\}\}$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{drug_name\}\}$/)).toBeVisible()
  await expect(screen.getByText(/^Prescription ID back/)).toBeVisible()

  await screen.getByRole('link', /^Referral/).tap()
  await expect(screen.getByRole('heading', /^Referral$/)).toBeVisible()
  await expect(screen.getByText(/^Same as the app$/)).toBeVisible()

  await screen.getByRole('link', /^Periodontal exam/).tap()
  await expect(screen.getByText(/^Proposal · pending approval$/)).toBeVisible()
})

test('La vista previa cambia entre datos de ejemplo, variables y el PDF, y entre firmado y sin firmar', async ({ app, screen }) => {
  await app.open('/pdfs/#procedure-consent')
  const sinFirmar = screen.getByRole('tab', 'Not signed')
  await sinFirmar.tap()
  await expect(sinFirmar).toHaveAttribute('aria-selected', 'true')

  const variables = screen.getByRole('tab', 'Variables')
  await variables.tap()
  await expect(variables).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByRole('tab', 'Not signed')).not.toBeVisible()

  await screen.getByRole('tab', 'PDF').tap()
  await expect(screen.getByText(/open it in a new tab/)).toBeVisible()
  await expect(screen.getByRole('button', 'Download HTML')).toBeVisible()
  await expect(screen.getByRole('link', 'Sample PDF')).toBeVisible()
})

test('Los PDF sin firmas no muestran el selector de firma', async ({ app, screen }) => {
  await app.open('/pdfs/#lab-order')
  await expect(screen.getByRole('heading', /^Lab order$/)).toBeVisible()
  await expect(screen.getByRole('tab', 'Signed')).not.toBeVisible()
})

test('Treatment plan proposal: el ejemplo cambia entre con y sin seguro (CON-4334)', async ({ app, screen }) => {
  await app.open('/pdfs/#treatment-proposal')
  await expect(screen.getByRole('heading', /^Treatment plan proposal$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{insurance_name\}\}$/)).toBeVisible()
  const sinSeguro = screen.getByRole('tab', 'No insurance')
  await sinSeguro.tap()
  await expect(sinSeguro).toHaveAttribute('aria-selected', 'true')
  await screen.getByRole('tab', 'Variables').tap()
  await expect(screen.getByRole('tab', 'No insurance')).not.toBeVisible()
})

test('Treatment acceptance: los casos cambian entre seguro y tutor, firmado y sin firmar (CON-4335)', async ({ app, screen }) => {
  await app.open('/pdfs/#treatment-acceptance')
  await expect(screen.getByRole('heading', /^Treatment acceptance consent$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{patient_signer_label\}\}$/)).toBeVisible()
  const tutor = screen.getByRole('tab', 'Legal guardian')
  await tutor.tap()
  await expect(tutor).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByRole('tab', 'No insurance')).toHaveAttribute('aria-selected', 'false')
  await expect(screen.getByRole('tab', 'Not signed')).toBeVisible()
})

test('Referral: un caso con urgencia y otro sin urgencia ni especialidad (CON-4333)', async ({ app, screen }) => {
  await app.open('/pdfs/#referral')
  await expect(screen.getByText(/^\{\{issued_date\}\}$/)).toBeVisible()
  const sinUrgencia = screen.getByRole('tab', 'Not urgent, no specialty')
  await sinUrgencia.tap()
  await expect(sinUrgencia).toHaveAttribute('aria-selected', 'true')
})

test('La nota clínica arma una sección por evento del encounter y las adendas van después de la firma', async ({ app, screen }) => {
  await app.open('/pdfs/#clinical-note')
  await expect(screen.getByRole('heading', /^Clinical note$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{has_vitals\}\}$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{#addenda\}\}$/)).toBeVisible()
})

test('Informed refusal: mismos casos y firmas que la aceptación (CON-4336)', async ({ app, screen }) => {
  await app.open('/pdfs/#treatment-refusal')
  await expect(screen.getByRole('heading', /^Informed refusal$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{consent_date\}\}$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{plan_type_description\}\}$/)).not.toBeVisible()
  const tutor = screen.getByRole('tab', 'Legal guardian')
  await tutor.tap()
  await expect(tutor).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByRole('tab', 'No insurance')).toBeVisible()
})

test('Lab order: un caso urgente sin indicaciones (CON-4331)', async ({ app, screen }) => {
  await app.open('/pdfs/#lab-order')
  const sinIndicaciones = screen.getByRole('tab', 'No instructions')
  await sinIndicaciones.tap()
  await expect(sinIndicaciones).toHaveAttribute('aria-selected', 'true')
})

test('Procedure consent: un caso por tipo de área y la firma del tutor (CON-4337)', async ({ app, screen }) => {
  await app.open('/pdfs/#procedure-consent')
  await expect(screen.getByText(/^\{\{consent_date\}\}$/)).toBeVisible()
  await expect(screen.getByText(/^\{\{anatomic_area\}\}$/)).toBeVisible()
  const arcada = screen.getByRole('tab', 'Arch')
  await arcada.tap()
  await expect(arcada).toHaveAttribute('aria-selected', 'true')
  await expect(screen.getByRole('tab', 'Legal guardian')).toBeVisible()
})
