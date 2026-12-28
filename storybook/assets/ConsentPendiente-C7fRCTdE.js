import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { Firmado, FirmaPaciente, FirmaProveedor } from '@/components/clinical/ConsentDetail'
import { hojaConsentimientoCaso, hojaConsentimientoProcedimiento } from '@/components/clinical/hojasConsentimiento'
import { Button } from '@/components/ui/button'
import { DocumentHtml } from '@/components/ui/document-html'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { Pill } from '@/components/ui/pill'
import { CASOS, type Firma } from '@/data/treatment-plan'
import { CONSENT_PLAN, FIRMANTES, firmasQueFaltan } from '@/data/pendingDocuments'
/* Ciclo a propósito (tareas abre este visor): se lee sólo dentro de la función. */
import { TONO_ESTADO } from '@/components/dashboard/tareas'

/* Un consentimiento de Pending documents, en el visor de siempre (ui/document-viewer) y con las firmas de Treatment plan:
   se lee y se firma sin salir de la ficha. En Pending todavía no hay qué firmar. Ver patient-dashboard.md (2026-12-28). */

const sinDr = (n?: string) => (n ?? '').replace(/^Dr\\.\\s*/, '')
export const tituloConsentimiento = (t: PendingTask) =>
  \`\${t.kind} – \${t.consent?.codigo ? \`\${t.consent.codigo} - \` : ''}\${t.consent?.nombre ?? ''}\`

export function hojaDeConsentimiento(t: PendingTask) {
  const { codigo = '', nombre = '' } = t.consent ?? {}
  if (t.kind !== CONSENT_PLAN) return hojaConsentimientoProcedimiento({ codigo, nombre, proveedor: sinDr(t.provider), firmas: t.firmas, paciente: t.person })
  const firma = (rol: Firma['rol'], de: string): Firma => ({ rol, nombre: de, estado: t.firmas?.[rol] ? 'Signed' : 'Pending', fecha: t.firmas?.[rol] })
  return hojaConsentimientoCaso(CASOS.find((c) => c.nombre === nombre) ?? CASOS[0]!, [firma('Patient', t.person), firma('Provider', sinDr(t.provider))])
}

export function ConsentPendiente({ task: t, firmar = false, onClose, onFirmar, onPdf }: {
  task: PendingTask
  /** Llega desde Sign: abre la firma del provider encima del documento. */
  firmar?: boolean
  onClose: () => void
  onFirmar: (rol: 'Patient' | 'Provider') => void
  onPdf: () => void
}) {
  const [firmando, setFirmando] = useState<'Patient' | 'Provider' | null>(null)
  /* La firma se abre después del documento: si montan juntos, cada diálogo le esconde el otro al lector de pantalla. */
  useEffect(() => { if (firmar) setFirmando('Provider') }, [firmar])
  const faltan = firmasQueFaltan(t)
  const listo = (rol: 'Patient' | 'Provider') => { setFirmando(null); onFirmar(rol) }
  return (
    <>
      <DocumentViewer
        title={tituloConsentimiento(t)}
        subtitle={t.person}
        status={<Pill tone={TONO_ESTADO[t.state]}>{t.state}</Pill>}
        onBack={onClose}
        onPdf={t.pdf === false ? undefined : onPdf}
        footer={faltan.length && t.state !== 'Pending' ? FIRMANTES.map((rol, i) => (
          <span key={rol} className={i ? 'ml-auto' : undefined}>
            {t.firmas?.[rol] ? <Firmado rol={rol} fecha={t.firmas[rol]} /> : (
              <Button variant={rol === 'Provider' ? 'primary' : 'secondary'} size="md" onClick={() => setFirmando(rol)}>{rol} signature</Button>
            )}
          </span>
        )) : undefined}
      >
        <DocumentHtml html={hojaDeConsentimiento(t)} title={tituloConsentimiento(t)} />
      </DocumentViewer>
      {firmando === 'Patient' && <FirmaPaciente nombre={t.person} descripcion={tituloConsentimiento(t)} onClose={() => setFirmando(null)} onFirmar={() => listo('Patient')} />}
      {firmando === 'Provider' && <FirmaProveedor nombre={sinDr(t.provider)} onClose={() => setFirmando(null)} onFirmar={() => listo('Provider')} />}
    </>
  )
}
`})))()}export{n,i as r,r as t};