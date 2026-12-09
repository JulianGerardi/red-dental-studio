import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { LIENZO_CHART, TARJETA_PANEL } from '@/lib/estilos'
import { useState, type ReactNode } from 'react'
import { aviso } from '@/components/ui/toaster'
import { ExamFindingsProvider, ExamLayout, useFindingsEstado } from './ExamLayout'
import { RegionConditionDrawer, type RegionConditionDraft } from './dental/RegionConditionDrawer'
import { textoDescriptores } from './dental/DescriptorFields'
import { Chip } from '@/components/ui/chip'
import { useMedia } from '@/lib/media'

const HOY = '05/14/2026'

/* Estados que cuentan como "la región tiene una condition activa" en el gráfico: lo mismo que marca una FindingCard
   en cualquier otro examen. */
const ACTIVOS = new Set(['Active', 'Monitoring', 'In treatment'])

/* Extraoral e Intraoral: un gráfico de regiones reemplaza el odontograma. Clickear una región la agrega a "pending"
   -se puede elegir más de una antes de cargar la condition-; Add Condition abre el drawer propio (RegionConditionDrawer,
   por región, no por diente) con lo ya elegido, y Add Procedure, New Procedure sobre esas regiones. Sin región elegida
   ninguno de los dos abre: avisa que hay que elegir una (red.dev, Julián 2026-10-28; Jira CON-1398 decía "Not
   Localized"). Ver design-reference/figma/modulos/clinical-mode.md (2026-10-24 y 2026-10-28).

   Necesita su propio ExamFindingsProvider (a diferencia de DentAssmt): se guarda directo con \`setFindings\`, así que
   hace falta el \`estado\` del contexto. Dentro de ClinicalMode ya hay un provider puesto (no se anida, es el mismo);
   en un story suelto, éste lo pone. */
export function RegionExam<R extends string>({ examen, diagrama }: {
  /** El nombre del examen como lo escribe la Problem List (Extraoral, Intraoral). */
  examen: string
  diagrama: (p: { pending: R[]; active: R[]; onToggle: (region: R) => void }) => ReactNode
}) {
  return useFindingsEstado()
    ? <RegionExamInterno examen={examen} diagrama={diagrama} />
    : <ExamFindingsProvider><RegionExamInterno examen={examen} diagrama={diagrama} /></ExamFindingsProvider>
}

export function RegionExamInterno<R extends string>({ examen, diagrama }: { examen: string; diagrama: (p: { pending: R[]; active: R[]; onToggle: (region: R) => void }) => ReactNode }) {
  const [pending, setPending] = useState<R[]>([])
  const [open, setOpen] = useState(false)
  const estado = useFindingsEstado()!
  const angosto = useMedia('(max-width: 1279px)')
  const tactil = useMedia('(pointer: coarse)')

  function alternar(region: R) {
    setPending((prev) => (prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]))
  }

  function cerrar() {
    setOpen(false)
    setPending([])
  }

  const activas = new Set(
    estado.findings
      .filter((f) => f.examen === examen && ACTIVOS.has(f.status))
      .flatMap((f) => f.area.split(', ')),
  )

  function guardar(draft: RegionConditionDraft) {
    const id = \`F-\${Date.now()}\`
    const descriptor = textoDescriptores(draft.descriptors)
    const area = draft.regions.join(', ')
    estado.setFindings((f) => [
      {
        id,
        area,
        condition: \`\${draft.condition.label} (\${draft.condition.group})\`,
        descriptor,
        date: HOY,
        status: 'Active',
        tooth: null,
        provider: 'Elena Martinez',
        surfaces: [],
        notes: '',
        linked: [],
        diagnoses: [],
        examen,
        treatmentArea: { tipo: examen === 'Extraoral' ? 'Extraoral' : 'Intraoral', valor: area },
        kind: 'condition',
        descriptors: draft.descriptors,
      },
      ...f,
    ])
    aviso.ok(\`\${draft.condition.label} charted on \${area}.\`)
    cerrar()
  }

  return (
    <ExamLayout
      examen={examen} onCondicion={() => setOpen(true)}
      regiones={{ elegidas: pending, quitar: (r) => alternar(r as R), limpiar: () => setPending([]), tipo: examen === 'Extraoral' ? 'Extraoral' : 'Intraoral' }}
    >
      <div className={cn('flex h-full flex-col justify-center p-6', TARJETA_PANEL, LIENZO_CHART)}>
        {/* Tablet y celular: lo elegido a la vista, arriba del gráfico (clinical-mode.md, 2026-12-09). */}
        {angosto && (
          <div className="mb-3 flex min-h-7 flex-wrap items-center gap-2">
            {pending.length
              ? pending.map((r) => <Chip key={r} removeLabel={\`Remove \${r}\`} onRemove={() => alternar(r)}>{r}</Chip>)
              : <span className="text-xs font-medium text-ink-muted">{tactil ? 'Tap' : 'Click'} a region to select it.</span>}
          </div>
        )}
        {diagrama({ pending, active: [...activas] as R[], onToggle: alternar })}
      </div>

      <RegionConditionDrawer open={open} regions={pending} onRemoveRegion={(r) => alternar(r as R)} onClose={cerrar} onSave={guardar} />
    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};