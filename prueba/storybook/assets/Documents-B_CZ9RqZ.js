import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Download, FileText } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader'
import { SettingsSearch } from '@/components/settings/SettingsSearch'
import { PatientSidePanel } from '@/components/patients/PatientSidePanel'
import { PatientBreadcrumb } from '@/components/patients/PatientBreadcrumb'
import { Pill, type PillTone } from '@/components/ui/pill'
import { DataTable, TextCell, type DataTableColumn } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { CONTENEDOR_PAGINA } from '@/lib/estilos'
import { PACIENTE_DE_CARGA, useCarga } from '@/data/cargaMaxima'

/* Figma 3753:80195 "Patient Profile — Documents". */

type Doc = { id: string; name: string; firma: 'Signed' | 'Pending signature'; fecha: string }

/* Nombres como los arma red.dev (Procedure Consent - código y procedimiento; Informed Consent / Refusal – caso), con los
   procedimientos y casos de John Smith. Antes repetía el "Isacc Cihtepin.doc" del Figma (treatments.md, 2026-11-12). */
const DOCS: Doc[] = ([
  ['Informed Consent for Dental Treatment – Endodontic Treatment', 'Pending signature', '10/27/2026'],
  ['Procedure Consent - D2950 Core buildup, including any pins when required', 'Pending signature', '10/27/2026'],
  ['Procedure Consent - D2954 Prefabricated post and core in addition to crown', 'Pending signature', '10/27/2026'],
  ['Procedure Consent - D2750 Crown – porcelain fused to high noble metal', 'Signed', '10/22/2026'],
  ['Informed Refusal of Dental Treatment – Implant Option', 'Signed', '10/22/2026'],
  ['Informed Consent for Dental Treatment – Crown Option', 'Pending signature', '10/21/2026'],
  ['Procedure Consent - D7140 Extraction – erupted tooth or exposed root (elevation and/or forceps removal)', 'Signed', '09/14/2026'],
  ['Procedure Consent - D2140 Amalgam – one surface, primary or permanent', 'Signed', '08/25/2026'],
  ['Procedure Consent - D0220 Intraoral – periapical first radiographic image', 'Signed', '08/25/2026'],
  ['Informed Consent for Dental Treatment – Periodontal maintenance', 'Signed', '08/05/2026'],
  ['Procedure Consent - D1110 Prophylaxis – adult', 'Signed', '08/05/2026'],
  ['Procedure Consent - D0120 Periodic oral evaluation – established patient', 'Signed', '08/05/2026'],
] as const).map(([name, firma, fecha], i) => ({ id: \`doc-\${i + 1}\`, name, firma, fecha }))

/* Carga por clínica (figma/README.md, "Carga por clínica"): los mismos doce, repetidos hasta \`n\`. */
const docsRepetidos = (n: number): Doc[] => Array.from({ length: n }, (_, i) => ({ ...DOCS[i % DOCS.length]!, id: \`doc-carga-\${i + 1}\` }))

const FIRMA_TONO: Record<Doc['firma'], PillTone> = {
  Signed: 'success',
  'Pending signature': 'warning',
}

/* La tabla estándar (ui/data-table); reglas en design-reference/figma/modulos/treatments.md (2026-11-30). */
const COLUMNAS: DataTableColumn<Doc>[] = [
  /* Sin ícono: en las tablas no van (Julián, 2026-11-30). */
  { key: 'name', header: 'Name', cell: (d) => <TextCell>{d.name}</TextCell> },
  { key: 'formato', header: 'Format', width: 80, cell: () => 'PDF' },
  { key: 'firma', header: 'Signature', width: 160, cell: (d) => <Pill tone={FIRMA_TONO[d.firma]}>{d.firma}</Pill> },
  { key: 'fecha', header: 'Last update', width: 140, cell: (d) => d.fecha },
]

export default function Documents() {
  const { id = 'john-smith' } = useParams()
  const carga = useCarga()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<string[]>([])

  const filas = useMemo(
    () => (carga === 'normal' ? DOCS : docsRepetidos(PACIENTE_DE_CARGA[carga].documentos))
      .filter((d) => d.name.toLowerCase().includes(q.toLowerCase())),
    [q, carga],
  )

  return (
    <div className={CONTENEDOR_PAGINA}>

      <PatientBreadcrumb name="John Smith" section="Documents" />
      <div className="flex flex-col gap-5 lg:flex-row">
        <PatientSidePanel
          name="John Smith"
          initials="JS"
          section="Documents"
          basePath={\`/patients/\${id}\`}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <SettingsPageHeader
            titulo="Documents"
            accion={(
              /* Como Clinical notes: apagado hasta elegir y con la cantidad elegida. */
              <Button
                variant="secondary"
                size="md"
                disabled={!sel.length}
                onClick={() => aviso.ok('Download started')}
              >
                <Download /> Download{sel.length > 0 && \` (\${sel.length})\`}
              </Button>
            )}
          >
            <SettingsSearch value={q} onChange={setQ} placeholder="Search documents" />
          </SettingsPageHeader>

          {/* Sin \`llenar\`: como todas las tablas, de a 10 y el pie pegado a la última fila (treatments.md, 2026-12-04). */}
          <div className="mt-4">
            <DataTable
              columns={COLUMNAS}
              rows={filas}
              rowKey={(d) => d.id}
              rowLabel={(d) => d.name}
              selectable
              selected={sel}
              onSelectedChange={setSel}
              pageSize={10}
              empty={{ icon: FileText, title: 'No documents found', detail: 'Try a different file name.' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};