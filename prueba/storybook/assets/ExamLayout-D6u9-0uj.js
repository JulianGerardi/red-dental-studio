import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext, useState, type ReactNode } from 'react'
import { Activity, Plus, Stethoscope, type LucideIcon } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { cn } from '@/lib/utils'
import { TARJETA_PANEL } from '@/lib/estilos'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { BarraSeleccion } from '@/components/ui/barra-seleccion'
import { useMedia } from '@/lib/media'
import { usePermiso } from '@/lib/permisos'
import { ProblemListFlotante } from '@/components/clinical/ProblemListFlotante'
import { ExamPanelHeader, MOTIVO_NO_FINDING_CON_CONDICIONES, MOTIVO_NO_FINDING_YA_MARCADO, MOTIVO_REVIEW_SIN_CONDICIONES, MOTIVO_REVIEW_YA_HECHO } from './dental/ExamPanelHeader'
import { ReviewList, type ExamReview } from './dental/ReviewList'
import { ReviewExamDialog } from './dental/ReviewExamDialog'
import { FindingCard } from './dental/FindingCard'
import { FindingActionsMenu } from './dental/FindingActionsMenu'
import { NewProcedureDrawer, type ProcedureDraft } from './dental/NewProcedureDrawer'
import { NewConditionDrawer, type CondicionDraft } from './dental/NewConditionDrawer'
import { piezasAusentes, type AreaElegida } from './dental/seleccionChart'
import type { Condicion } from './dental/condiciones'
import { precioUcr } from '@/data/finanzas'
import { EditFindingDrawer } from './dental/EditFindingDrawer'
import { textoDescriptores } from './dental/DescriptorFields'
import { ConfirmProcedureDialog } from './dental/ConfirmProcedureDialog'
import { useExamReviews } from './dental/useExamReviews'
import { ACTIONS, type FindingAction } from './dental/actions'
import { areaDeAlcance, quadrantTeeth, type Finding } from './dental/data'
import { ULTIMA_CONDICION, type UltimaCondicion } from '@/data/clinical-mode'
import { formatMDY } from '@/lib/fecha'

/* Lo que comparten todos los exámenes de Clinical Mode (Julián, 2026-10-03): el panel de Findings a la izquierda (menos
   en Vitals) y arriba del contenido las acciones Add Procedure, Add Condition y View Problem List, blancas y con el texto
   que se abre al pasar el mouse. Los findings son del paciente, no del examen: con \`ExamFindingsProvider\` (en
   ClinicalMode) son los mismos al pasar de un examen a otro. Ver design-reference/figma/modulos/clinical-mode.md. */

export const HOY = '05/14/2026'

const INITIAL_FINDINGS: Finding[] = [
  { id: 'F-1', area: 'Tooth 3', condition: 'chronic enamel dental caries', descriptor: 'Deep', date: HOY, status: 'Discarded', tooth: 3, provider: 'Elena Martinez', surfaces: ['O', 'DB'], notes: '', linked: [], diagnoses: [], examen: 'Dental assessment', problema: 'p5', kind: 'condition' },
  { id: 'F-2', area: 'Soft palate', condition: 'oral candidiasis', descriptor: 'Red', date: HOY, status: 'Discarded', tooth: null, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Intraoral', kind: 'condition', descriptors: { colors: 'Red' } },
  { id: 'F-3', area: 'Tooth 20', condition: 'localized periodontal pocketing', descriptor: 'Moderate', date: HOY, status: 'Active', tooth: 20, provider: 'Elena Martinez', surfaces: ['B', 'MB'], notes: '', linked: ['#10987231', '#10987232'], diagnoses: [], examen: 'Periodontal', kind: 'condition' },
  { id: 'F-4', area: 'Tooth 30', condition: 'severe root surface decay', descriptor: 'Advanced', date: HOY, status: 'In treatment', tooth: 30, provider: 'Emily Chen', surfaces: ['O'], notes: '', linked: ['#10987233'], diagnoses: [], examen: 'Dental assessment', kind: 'condition' },
  { id: 'F-5', area: 'Soft palate', condition: 'oral candidiasis', descriptor: 'Red', date: HOY, status: 'Active', tooth: null, provider: 'Sarah Stone', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Intraoral', kind: 'condition', descriptors: { colors: 'Red' } },
  /* Más findings del paciente de red.dev: la lista llena el panel y scrollea adentro (clinical-mode.md, 2026-11-28). */
  { id: 'F-6', area: 'Tooth 10', condition: 'dental calculus', descriptor: 'D', date: HOY, status: 'Active', tooth: 10, provider: 'Michael Johnson', surfaces: ['D'], notes: '', linked: [], diagnoses: [], examen: 'Periodontal', kind: 'condition' },
  { id: 'F-7', area: 'Tooth 11', condition: 'dental calculus', descriptor: 'D', date: HOY, status: 'Active', tooth: 11, provider: 'Michael Johnson', surfaces: ['D'], notes: '', linked: [], diagnoses: [], examen: 'Periodontal', kind: 'condition' },
  { id: 'F-8', area: 'Upper left', condition: 'localized moderate chronic periodontitis', descriptor: '', date: HOY, status: 'Active', tooth: null, provider: 'Michael Johnson', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Periodontal', kind: 'condition' },
  { id: 'F-9', area: 'Tooth 15', condition: 'screw endosteal dental implant, two-piece', descriptor: '', date: '03/30/2026', status: 'Active', tooth: 15, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Dental assessment', kind: 'condition' },
  { id: 'F-10', area: 'Tooth 16', condition: 'tooth absent', descriptor: '', date: '12/01/2025', status: 'Active', tooth: 16, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Dental assessment', kind: 'condition' },
  { id: 'F-11', area: 'Tooth 5', condition: 'acute apical abscess', descriptor: '', date: '12/05/2025', status: 'Active', tooth: 5, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Dental assessment', kind: 'condition' },
  { id: 'F-12', area: 'Tooth 24', condition: 'root caries', descriptor: 'D, O', date: '12/01/2025', status: 'In treatment', tooth: 24, provider: 'Emily Chen', surfaces: ['D', 'O'], notes: '', linked: [], diagnoses: [], examen: 'Dental assessment', kind: 'condition' },
  { id: 'F-13', area: 'Tooth 2', condition: 'bleeding gums', descriptor: '', date: '11/27/2025', status: 'Active', tooth: 2, provider: 'Michael Johnson', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Periodontal', kind: 'condition' },
  /* Marcados sobre las placas de Radiographic (Finding.radiografia, clinical-mode.md 2026-11-30). */
  { id: 'F-14', area: 'Tooth 5', condition: 'impacted tooth', descriptor: '', date: HOY, status: 'Active', tooth: 5, provider: 'Elena Martinez', surfaces: ['D', 'O', 'M'], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 31, y: 60 } },
  { id: 'F-15', area: 'Maxillary sinus', condition: 'ameloblastoma of jaw', descriptor: '', date: HOY, status: 'Active', tooth: null, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', treatmentArea: { tipo: 'Extraoral', valor: 'Maxillary sinus' }, radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 74, y: 17 } },
  { id: 'F-16', area: 'Tooth 30', condition: 'periapical radiolucency', descriptor: '', date: HOY, status: 'Monitoring', tooth: 30, provider: 'Daniel Anderson', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 20, y: 76 } },
  { id: 'F-19', area: 'Tooth 8', condition: 'widened periodontal ligament space', descriptor: '', date: HOY, status: 'Active', tooth: 8, provider: 'Daniel Anderson', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 49, y: 62 } },
  { id: 'F-20', area: 'Tooth 11', condition: 'periapical lesion', descriptor: '', date: HOY, status: 'In treatment', tooth: 11, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 67, y: 60 } },
  { id: 'F-21', area: 'Tooth 28', condition: 'retained root fragment', descriptor: '', date: HOY, status: 'Active', tooth: 28, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 34, y: 82 } },
  { id: 'F-22', area: 'Tooth 25', condition: 'subgingival calculus', descriptor: '', date: HOY, status: 'Discarded', tooth: 25, provider: 'Daniel Anderson', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 53, y: 86 } },
  /* ROS y Physical, los mismos de la Problem List (p3, p4, p13): sin lugar, Headache en los dos exámenes (CON-2295). */
  { id: 'F-ROS-1', area: '', condition: 'Abnormal weight gain', descriptor: '', date: '08/20/2026', status: 'Active', tooth: null, provider: 'Perez Martinez', surfaces: [], notes: 'Gained 6 kg in three months; refer to physician.', linked: [], diagnoses: [], examen: 'ROS', kind: 'condition' },
  { id: 'F-ROS-2', area: '', condition: 'Diplopia', descriptor: '', date: '08/20/2026', status: 'Discarded', tooth: null, provider: 'Perez Martinez', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'ROS', kind: 'condition' },
  { id: 'F-PHY-1', area: '', condition: 'Generally unwell', descriptor: '', date: '08/20/2026', status: 'Active', tooth: null, provider: 'Perez Martinez', surfaces: [], notes: 'Reports fatigue for the last week; no fever.', linked: [], diagnoses: [], examen: 'Physical', kind: 'condition' },
  { id: 'F-RP-1', area: '', condition: 'Headache', descriptor: '', date: '08/20/2026', status: 'Active', tooth: null, provider: 'Perez Martinez', surfaces: [], notes: 'Tension headaches in the afternoon.\\nTender temporal muscles on palpation.', linked: [], diagnoses: [], examen: 'ROS, Physical', kind: 'condition' },
  { id: 'F-17', area: 'Tooth 19', condition: 'interproximal caries', descriptor: '', date: HOY, status: 'In treatment', tooth: 19, provider: 'Elena Martinez', surfaces: ['M'], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p2', x: 86, y: 75 } },
  { id: 'F-18', area: 'Tooth 12', condition: 'horizontal bone loss', descriptor: '', date: '12/05/2025', status: 'Treated', tooth: 12, provider: 'Emily Chen', surfaces: [], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx3', placa: 'rx3-p1', x: 80, y: 58 } },
]

const INITIAL_REVIEWS: ExamReview[] = [
  { id: 'R-1', date: '01/12/2026', provider: 'Daniel Anderson', note: 'Charting checked against the radiographs. Caries on tooth 3 confirmed, the rest of the arch is unremarkable. Cleared for treatment planning.' },
]

/* Las acciones de todos los exámenes, con su texto siempre visible y sin tooltip, como red.dev (Julián, 2026-11-28). */
const ACCIONES_EXAMEN: { label: string; icono: LucideIcon; modo: 'procedure' | 'condition' }[] = [
  { label: 'Add Procedure', icono: Plus, modo: 'procedure' },
  { label: 'Add Condition', icono: Stethoscope, modo: 'condition' },
]
const SIN_AREA: AreaElegida = { chips: [], piezas: [], grupo: null }

function useEstadoFindings() {
  const [findings, setFindings] = useState<Finding[]>(INITIAL_FINDINGS)
  const reviews = useExamReviews(INITIAL_REVIEWS, HOY)
  /* Lo último que se cargó con Add Condition: lo muestra el Overview (clinical-mode.md, 2026-10-18). */
  const [ultima, setUltima] = useState<UltimaCondicion>(ULTIMA_CONDICION)
  return { findings, setFindings, reviews, ultima, setUltima }
}
type EstadoFindings = ReturnType<typeof useEstadoFindings>
const FindingsCtx = createContext<EstadoFindings | null>(null)

/* Los findings y las revisiones del paciente, compartidos por todos los exámenes. */
export function ExamFindingsProvider({ children }: { children: ReactNode }) {
  const estado = useEstadoFindings()
  return <FindingsCtx.Provider value={estado}>{children}</FindingsCtx.Provider>
}

/** Los findings del paciente: los del provider o, fuera de ClinicalMode (un story), unos propios. */
export function useFindingsPaciente() {
  const local = useEstadoFindings()
  return useContext(FindingsCtx) ?? local
}

/** El menú de cada finding y lo que abre (Edit, las confirmaciones, View full record): lo comparten el panel de los
    exámenes y el visor de Radiographic. */
export function useGestionFindings({ findings, setFindings }: Pick<EstadoFindings, 'findings' | 'setFindings'>) {
  const [editing, setEditing] = useState<Finding | null>(null)
  const [confirming, setConfirming] = useState<{ action: Exclude<FindingAction, 'edit'>; finding: Finding } | null>(null)

  function applyConfirm(treatedIds: string[]) {
    if (!confirming) return
    const { action, finding } = confirming
    const status = ACTIONS[action].status

    if (!status) {
      const indice = findings.findIndex((f) => f.id === finding.id)
      setFindings((all) => all.filter((f) => f.id !== finding.id))
      aviso.warn(\`\${finding.condition} deleted from the exam.\`, {
        label: 'Undo',
        onClick: () => setFindings((all) => [...all.slice(0, indice), finding, ...all.slice(indice)]),
      })
      setConfirming(null)
      return
    }

    setFindings((all) => all.map((f) => {
      if (f.id === finding.id) return { ...f, status }
      if (treatedIds.includes(f.id)) return { ...f, status: 'Treated' as const }
      return f
    }))
    aviso.ok(\`\${finding.condition} marked as \${status.toLowerCase()}.\`)
    setConfirming(null)
  }

  const linkedConditions = confirming
    ? findings.filter((f) => f.id !== confirming.finding.id && f.area === confirming.finding.area)
    : []

  const menu = (f: Finding, bloqueo?: string) => (
    <FindingActionsMenu finding={f} bloqueo={bloqueo} onEdit={() => setEditing(f)} onAction={(action) => setConfirming({ action, finding: f })} />
  )

  const dialogos = (
    <>
      <EditFindingDrawer
        finding={editing}
        findings={findings}
        onClose={() => setEditing(null)}
        onSave={(patch) => setFindings((all) => all.map((f) => (f.id === editing?.id ? { ...f, ...patch } : f)))}
      />
      <ConfirmProcedureDialog
        action={confirming?.action ?? null}
        finding={confirming?.finding ?? null}
        linkedConditions={linkedConditions}
        onCancel={() => setConfirming(null)}
        onConfirm={applyConfirm}
      />
    </>
  )

  return { menu, dialogos }
}

/** La última condición cargada; sin provider (un story), la del frame. */
export const useUltimaCondicion = () => useContext(FindingsCtx)?.ultima ?? ULTIMA_CONDICION

/** Los findings del paciente y cómo guardar uno nuevo, para un examen con su propio Add Condition (Extraoral,
   Intraoral: por región, no por diente). Sin provider (un story), nada -ese examen no corre fuera de ClinicalMode. */
export const useFindingsEstado = () => useContext(FindingsCtx)

/** Extraoral e Intraoral: las regiones elegidas en el gráfico, sobre las que se carga lo nuevo. */
export type RegionesElegidas = { elegidas: string[]; quitar: (region: string) => void; limpiar: () => void; tipo: 'Extraoral' | 'Intraoral' }

/* Las reglas de red.dev para Review Exam y No Finding, sobre los findings del examen (clinical-mode.md, 2026-11-30). */
export const PROFESIONAL_SESION = 'Elena Martinez'
/** El examen del finding: ROS y Physical comparten uno cuando la condición es la misma ("ROS, Physical", CON-2295). */
export const esDelExamen = (f: Finding, examen: string) => !!f.examen?.split(', ').includes(examen)
const esNoFindings = (f: Finding) => f.condition === 'No Findings'

export function reglasReview(delExamen: Finding[], reviews: ExamReview[]) {
  const revisado = reviews.some((r) => r.provider === PROFESIONAL_SESION && r.date === HOY)
  return { revisado, motivo: !delExamen.length ? MOTIVO_REVIEW_SIN_CONDICIONES : revisado ? MOTIVO_REVIEW_YA_HECHO : undefined }
}

export function reglasNoFinding(delExamen: Finding[], marcar: () => void) {
  const marcadoHoy = delExamen.some((f) => esNoFindings(f) && f.date === HOY && f.provider === PROFESIONAL_SESION)
  return {
    motivo: delExamen.some((f) => !esNoFindings(f)) ? MOTIVO_NO_FINDING_CON_CONDICIONES : marcadoHoy ? MOTIVO_NO_FINDING_YA_MARCADO : undefined,
    onMarcar: () => { marcar(); aviso.ok('The condition has been successfully saved to the exam.') },
  }
}

/** El finding que deja Mark as No Findings (red.dev: la condición "No findings", código 900001). */
export function noFindingDe(examen?: string, extra?: Partial<Finding>): Finding {
  return {
    id: \`F-\${Date.now()}\`, area: 'Mouth', condition: 'No Findings', descriptor: '', date: HOY, status: 'Active', tooth: null,
    provider: PROFESIONAL_SESION, surfaces: [], notes: '', linked: [], diagnoses: [], examen, kind: 'condition',
    treatmentArea: { tipo: 'Mouth', valor: 'Entire oral cavity' }, ...extra,
  }
}

export function ExamLayout({ findings: conFindings = true, examen, extra, onCondicion, regiones, seleccion, elegido, condiciones, sinCondicion, sinNoFinding, soloDelExamen, findingsAlAlto: alAlto, acciones, children }: {
  /** El panel de Findings a la izquierda. Vitals no lo lleva. */
  findings?: boolean
  /** El examen, como lo nombra la Problem List: es el Source exam de lo que se carga acá. */
  examen?: string
  /** Lo propio del examen en la misma fila de las acciones, a la derecha (el buscador de Radiography). */
  extra?: ReactNode
  /** Reemplaza el drawer genérico de Add Condition (NewProcedureDrawer, por diente) por el propio del examen -
     Extraoral e Intraoral cargan por región, no por pieza. Ver ExtraOralExam.tsx. */
  onCondicion?: () => void
  /** Con regiones, Add Procedure y Add Condition piden al menos una elegida (red.dev, Julián 2026-10-28) y New
     Procedure se carga sobre ellas en vez de sobre un diente. */
  regiones?: RegionesElegidas
  /** Dental assessment y Periodontal: lo elegido en el chart es el Selected area de los drawers (red.dev). */
  seleccion?: () => AreaElegida
  /** Lo elegido en el chart, para la barra de selección de tablet: cuántos y cuáles. */
  elegido?: { titulo: string; detalle: string; limpiar: () => void } | null
  /** Con lista propia, Add Condition abre New Condition de red.dev en vez del drawer por código. */
  condiciones?: Condicion[]
  /** Sin Add Condition (el borrador de un examen periodontal, como red.dev). */
  sinCondicion?: boolean
  /** Sin No finding (ROS y Physical, CON-2810). */
  sinNoFinding?: boolean
  /** El panel muestra sólo los findings de este examen, como red.dev (ROS y Physical; Julián, 2026-12-02). */
  soloDelExamen?: boolean
  /** Findings hasta el final del examen (Dental assessment y Periodontal); sin esto, 70vh. */
  findingsAlAlto?: boolean
  /** Las acciones propias del examen en lugar de Add Procedure / Add Condition / View Problem List (Vitals: Vital
      measures, como red.dev). */
  acciones?: ReactNode
  children: ReactNode
}) {
  /* Fuera de ClinicalMode (un story) no hay provider: el examen usa su propio estado. */
  const local = useEstadoFindings()
  const { findings, setFindings, reviews: reviewState, setUltima } = useContext(FindingsCtx) ?? local
  /* Los del examen: red.dev mira los findings de ese examen para Review Exam y No Finding. */
  const delExamen = examen ? findings.filter((f) => esDelExamen(f, examen)) : findings

  const [procedureOpen, setProcedureOpen] = useState<'procedure' | 'condition' | null>(null)
  const [condicionOpen, setCondicionOpen] = useState(false)
  const crearProcedimiento = usePermiso('create.patientProcedure', "You don't have permission to create patient procedures.")
  /* Lo elegido en el chart y las piezas ausentes, leídos al abrir el drawer. */
  const [area, setArea] = useState<AreaElegida>(SIN_AREA)
  const [ausentes, setAusentes] = useState<number[]>([])
  const { menu, dialogos } = useGestionFindings({ findings, setFindings })
  /* Tablet y celular: con algo elegido, las acciones bajan a una barra al pie (clinical-mode.md, 2026-12-09). */
  const angosto = useMedia('(max-width: 1279px)')
  const n = regiones?.elegidas.length ?? 0
  const barra = !angosto ? null : regiones && n
    ? { titulo: \`\${n} \${n === 1 ? 'region' : 'regions'} selected\`, detalle: regiones.elegidas.join(', '), limpiar: regiones.limpiar }
    : elegido ?? null

  function saveProcedure(draft: ProcedureDraft) {
    const id = \`F-\${Date.now()}\`
    const tooth = regiones ? null : draft.tooth
    const esCondicion = procedureOpen === 'condition'
    const area = regiones ? regiones.elegidas.join(', ') : tooth !== null ? \`Tooth \${tooth}\` : draft.area
    const descriptorTexto = esCondicion ? textoDescriptores(draft.descriptors) : ''
    setFindings((f) => [
      {
        id,
        area,
        condition: \`\${draft.procedure.code} - \${draft.procedure.label}\`,
        descriptor: descriptorTexto || draft.surfaces.join(', ') || (regiones ? '' : draft.scope),
        date: HOY, status: draft.status === 'Existing' ? 'Externally treated' : 'Active', tooth, provider: 'Elena Martinez',
        surfaces: draft.surfaces, notes: '', linked: draft.linked, diagnoses: draft.diagnoses, examen,
        kind: procedureOpen ?? 'procedure', descriptors: esCondicion ? draft.descriptors : undefined,
        fee: esCondicion ? undefined : precioUcr(draft.procedure.code),
        treatmentArea: regiones ? { tipo: regiones.tipo, valor: area } : areaDeAlcance(draft.scope, draft.area, tooth),
      },
      ...f,
    ])
    if (procedureOpen === 'condition') {
      setUltima({ condicion: draft.procedure.label, actualizado: formatMDY(new Date()), pieza: tooth, examen })
    }
    aviso.ok(\`\${draft.procedure.code} charted as \${draft.status.toLowerCase()} on \${regiones ? area : tooth !== null ? \`tooth \${tooth}\` : draft.area.toLowerCase()}.\`)
    return id
  }

  /** New Condition de red.dev: un finding por lo elegido en el chart. */
  function saveCondicion(d: CondicionDraft) {
    const tooth = !area.grupo && d.piezas.length === 1 ? d.piezas[0]! : null
    const lugar = tooth !== null ? \`Tooth \${tooth}\` : d.chips.join(', ') || 'Mouth'
    setFindings((f) => [
      {
        id: \`F-\${Date.now()}\`, area: lugar, condition: d.condicion.nombre, descriptor: textoDescriptores(d.descriptors),
        date: HOY, status: 'Active', tooth, provider: 'Elena Martinez', surfaces: [], notes: '', linked: [], diagnoses: [],
        examen, kind: 'condition', descriptors: d.descriptors,
        treatmentArea: tooth !== null ? { tipo: 'Tooth', valor: String(tooth) } : area.grupo === 'upper' || area.grupo === 'lower' ? { tipo: 'Arch', valor: area.grupo === 'upper' ? 'Maxillary' : 'Mandibular' } : area.grupo?.startsWith('q') ? { tipo: 'Quadrant', valor: lugar } : { tipo: 'Mouth', valor: lugar },
      },
      ...f,
    ])
    setUltima({ condicion: d.condicion.nombre, actualizado: formatMDY(new Date()), pieza: tooth, examen })
    aviso.ok(\`\${d.condicion.nombre} charted on \${lugar.toLowerCase()}.\`)
  }

  /** Add Procedure / Add Condition. En Extraoral e Intraoral, sin región elegida avisa en vez de abrir. */
  function abrir(modo: 'procedure' | 'condition') {
    if (regiones && !regiones.elegidas.length) {
      aviso.warn(\`Select at least one area on the chart to add a \${modo}.\`)
      return
    }
    if (seleccion) { setArea(seleccion()); setAusentes(piezasAusentes()) }
    if (modo === 'condition' && onCondicion) onCondicion()
    else if (modo === 'condition' && condiciones) setCondicionOpen(true)
    else setProcedureOpen(modo)
  }

  /** Link to finding / Link to diagnosis: se guardan sobre el procedimiento ya cargado con saveProcedure. */
  function linkProcedure(id: string, patch: { linked: string[]; diagnoses: string[] }) {
    setFindings((all) => all.map((f) => (f.id === id ? { ...f, ...patch } : f)))
  }

  return (
    <div className={cn('flex w-full flex-col gap-4 lg:flex-row lg:items-stretch', barra && 'pb-20')}>
      {conFindings && (
        <div className={cn(TARJETA_PANEL, 'order-2 flex w-full shrink-0 flex-col gap-3 p-3 lg:order-1 lg:w-[300px]', !alAlto && 'lg:self-start')}>
          <ExamPanelHeader
            tab={reviewState.tab} onTabChange={reviewState.setTab} onNewReview={reviewState.openDialog}
            review={reglasReview(delExamen, reviewState.reviews)}
            noFinding={sinNoFinding ? null : reglasNoFinding(delExamen, () => setFindings((f) => [noFindingDe(examen), ...f]))}
          />
          {/* Dental assessment y Periodontal: la lista llega hasta el final del examen y scrollea adentro. El resto, 70vh y
              el panel termina con la lista (clinical-mode.md, 2026-11-28). */}
          <div className={cn('relative w-full', alAlto && 'lg:min-h-[420px] lg:flex-1')}>
          {/* relative: los sr-only (absolute) de las cards quedan dentro del scroll y no estiran la página. */}
          <div className={cn('relative flex w-full flex-col gap-3 lg:overflow-y-auto', alAlto ? 'lg:absolute lg:inset-0' : 'lg:max-h-[70vh]')}>
            {reviewState.tab === 'Findings' ? (
              soloDelExamen && !delExamen.length ? (
                <EmptyState icon={Activity} title="No findings" detail="No findings registered for this exam." className="py-8" />
              ) : (soloDelExamen ? delExamen : findings).map((f) => (
                <FindingCard
                  key={f.id} finding={f}
                  action={menu(f)}
                />
              ))
            ) : (
              <ReviewList reviews={reviewState.reviews} />
            )}
          </div>
          </div>
        </div>
      )}

      <div className="order-1 flex min-w-0 flex-1 flex-col gap-3 lg:order-2">
        {/* Las acciones arriba del contenido, siempre a la vista: quedan fijas al scrollear el chart. La Problem list se abre
            flotando, sin cambiar de vista. */}
        <div className="bg-page-background sticky top-0 z-20 -my-1 flex flex-wrap items-center gap-2 py-1">
          {acciones ?? <>
          {ACCIONES_EXAMEN.filter((a) => !(sinCondicion && a.modo === 'condition')).map(({ label, icono: Icono, modo }) => (
            <Button key={label} variant="secondary" size="md" motivo={modo === 'procedure' ? crearProcedimiento.motivo : undefined} onClick={() => abrir(modo)}>
              <Icono /> {label}
            </Button>
          ))}
          <ProblemListFlotante conTexto />
          </>}
          {extra && <div className="ml-auto flex items-center gap-2">{extra}</div>}
        </div>
                {/* El panel propio del examen estira su fondo hasta el borde de la columna de Findings (clinical-mode.md, 2026-10-29). */}
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>

      <NewProcedureDrawer
        open={procedureOpen !== null}
        mode={procedureOpen ?? 'procedure'}
        area="Upper left"
        teeth={quadrantTeeth(9)}
        regiones={regiones?.elegidas}
        onRemoveRegion={regiones?.quitar}
        seleccion={seleccion ? area : undefined}
        ausentes={ausentes}
        findings={findings}
        onClose={() => { setProcedureOpen(null); regiones?.limpiar() }}
        onSave={saveProcedure}
        onLink={linkProcedure}
      />

      {condiciones && (
        <NewConditionDrawer open={condicionOpen} area={area} ausentes={ausentes} condiciones={condiciones} onClose={() => setCondicionOpen(false)} onSave={saveCondicion} />
      )}

      {barra && (
        <>
          <BarraSeleccion titulo={barra.titulo} detalle={barra.detalle} onLimpiar={barra.limpiar}>
            {ACCIONES_EXAMEN.filter((a) => !(sinCondicion && a.modo === 'condition')).map(({ label, icono: Icono, modo }) => (
              <Button key={label} variant="secondary" size="lg" motivo={modo === 'procedure' ? crearProcedimiento.motivo : undefined} onClick={() => abrir(modo)}>
                <Icono /> {label}
              </Button>
            ))}
          </BarraSeleccion>
        </>
      )}

      <ReviewExamDialog open={reviewState.dialogOpen} onCancel={reviewState.closeDialog} onConfirm={reviewState.confirm} />
      {dialogos}
    </div>
  )
}
`})))()}export{n,i as r,r as t};