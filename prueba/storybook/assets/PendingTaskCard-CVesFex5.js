import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { FileText, ArrowRight } from 'lucide-react'
import { InnerCard } from './primitives'
import { aviso } from '@/components/ui/toaster'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Globo } from '@/components/ui/globo'

export type PendingTask = {
  /** Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20). */
  id?: string
  kind: string
  state: string
  person: string
  initials: string
  /** La ficha del paciente: Complete this Task abre su Clinical Mode. */
  patientId?: string
  provider?: string
  /** Cuándo se registró; en una Clinical note, cuándo terminó el encuentro. */
  register: string
  /** Fecha límite; vacía si no tiene. En una Clinical note, cuándo se cierra sola. */
  expiration: string
  /** Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF. */
  pdf?: boolean
  /** Sólo un consentimiento: el plan, o el procedimiento con su código CDT. */
  consent?: { codigo?: string; nombre: string }
  /** Sólo un consentimiento: cuándo firmó cada uno. */
  firmas?: { Patient?: string; Provider?: string }
}

/* Lo que hace "Complete this task". Lo comparten la card y la fila de la propuesta (DashboardRows). */
export const completarTarea = (task: PendingTask) => aviso.ok(\`\${task.kind} for \${task.person} marked as complete.\`)

export function PendingTaskCard({ task }: { task: PendingTask }) {
  return (
    <InnerCard className="flex flex-col gap-2.5 px-3 py-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-dash-name text-sm leading-none font-bold">{task.kind}</p>
        <span className="text-dash-blue flex items-center gap-1.5 text-xs">
          <span className="bg-dash-blue size-1.5 rounded-full" />
          {task.state}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Avatar initials={task.initials} size={28} />
        <p className="text-dash-name min-w-0 flex-1 truncate text-[13px] font-semibold">
          {task.person}
        </p>
        <Button variant="secondary" size="sm" iconOnly aria-label="Open document" title="Open PDF" className="relative">
          <FileText />
          <Globo n={1} punto texto={['pending document', 'pending documents']} className="absolute -top-0.5 -right-0.5" />
        </Button>
      </div>

      <div className="flex items-end justify-between gap-2 text-[11px]">
        <span className="flex flex-col gap-0.5">
          <span className="text-dash-delta">Register</span>
          <span className="text-dash-blue font-medium">{task.register}</span>
        </span>
        <span className="flex flex-col gap-0.5 text-right">
          <span className="text-dash-delta">{new Date(task.expiration) < new Date(new Date().toDateString()) ? 'Expired' : 'Expires'}</span>
          <span className="text-dash-bad-fg font-medium">{task.expiration}</span>
        </span>
      </div>

      <Button onClick={() => completarTarea(task)} className="w-full">
        Complete this task <ArrowRight />
      </Button>
    </InnerCard>
  )
}
`})))()}export{n,i as r,r as t};