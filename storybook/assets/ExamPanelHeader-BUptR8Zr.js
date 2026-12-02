import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState, type ReactElement } from 'react'
import { buttonClasses } from '@/components/ui/button'
import { Check, Plus } from 'lucide-react'
import { Tabs } from '@/components/ui/tabs'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export const EXAM_PANEL_TABS = ['Findings', 'Review exam'] as const
export type ExamPanelTab = (typeof EXAM_PANEL_TABS)[number]

/* Los motivos de red.dev para apagar No Finding y Review Exam (clinical-mode.md, 2026-11-30). */
export const MOTIVO_NO_FINDING_CON_CONDICIONES = 'This exam cannot be marked as No Findings because conditions are already present.'
export const MOTIVO_NO_FINDING_YA_MARCADO = 'You have already marked this exam as No Findings.'
export const MOTIVO_REVIEW_SIN_CONDICIONES = 'This exam cannot be reviewed because no conditions are registered.'
export const MOTIVO_REVIEW_YA_HECHO = 'You have already reviewed this exam.'

/** Un botón apagado con el motivo en un tooltip (el span recibe el hover: un botón apagado no dispara eventos). */
export function ConMotivo({ motivo, children }: { motivo?: string; children: ReactElement }) {
  if (!motivo) return children
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild><span tabIndex={0} className="inline-flex">{children}</span></TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-[240px]">{motivo}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

/* Header que comparten los exams: las dos mitades del panel como segmented control, más la acción de la mitad activa.
   Con \`noFinding\` y \`review\` siguen las reglas de red.dev; sin ellas, No finding queda apagado como antes. */
export function ExamPanelHeader({
  tab, onTabChange, onNewReview, noFinding, review,
}: {
  tab: ExamPanelTab
  onTabChange: (t: ExamPanelTab) => void
  onNewReview: () => void
  /** Mark as No Findings: el motivo lo apaga; sin motivo, pregunta y marca. \`null\`: sin el botón (ROS y Physical, CON-2810). */
  noFinding?: { motivo?: string; onMarcar: () => void } | null
  /** Review Exam: el motivo lo apaga; \`revisado\` cambia el texto a Reviewed (red.dev). */
  review?: { motivo?: string; revisado?: boolean }
}) {
  const [confirmando, setConfirmando] = useState(false)
  const reviewApagado = !!review?.motivo
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-2">
      <Tabs aria-label="Exam panel" tabs={EXAM_PANEL_TABS} value={tab} onChange={onTabChange} />
      {tab === 'Findings' ? (
        noFinding === null ? null : noFinding ? (
          <ConMotivo motivo={noFinding.motivo}>
            <button
              type="button" disabled={!!noFinding.motivo} onClick={() => setConfirmando(true)}
              className={buttonClasses({ size: 'sm', className: 'disabled:bg-surface-muted disabled:text-ink-faint' })}
            >
              <Plus className="size-3" /> No finding
            </button>
          </ConMotivo>
        ) : (
          <button type="button" disabled className="flex h-7 items-center gap-1.5 rounded-md bg-surface-muted px-2.5 text-[11px] font-semibold text-ink-faint">
            <Plus className="size-3" /> No finding
          </button>
        )
      ) : (
        <ConMotivo motivo={review?.motivo}>
          <button
            type="button" disabled={reviewApagado} onClick={onNewReview}
            className={buttonClasses({ size: 'sm', className: 'disabled:bg-surface-muted disabled:text-ink-faint' })}
          >
            {review?.revisado ? <Check className="size-3" /> : <Plus className="size-3" />} {review?.revisado ? 'Reviewed' : 'Review Exam'}
          </button>
        </ConMotivo>
      )}
      {confirmando && noFinding && (
        <ConfirmDialog
          title="Mark as No Findings" icon="warning" confirmLabel="Confirm"
          onCancel={() => setConfirmando(false)}
          onConfirm={() => { setConfirmando(false); noFinding.onMarcar() }}
        >
          Are you sure you want to mark this exam as No Findings?
        </ConfirmDialog>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};