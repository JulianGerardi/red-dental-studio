import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { DrawerActions, DrawerSection } from '@/components/ui/drawer'
import { ModalShell, OptionCheckbox } from '@/components/patients/form'
import { RadioMark } from '@/components/ui/radio-mark'
import { Pill } from '@/components/ui/pill'
import { TARJETA_INTERNA, TARJETA_SELECCIONADA } from '@/lib/estilos'

/* Figma 3862:230569 "Link Treatment Plan Modal", desconectado (scheduling.md). Con ui/drawer y las cards de opción del
   sistema desde el 2026-11-30 (README, *Globos y hovers* y *Seleccionado*). */

const PLANS = [
  { id: 'p1', date: '21 August 2025', doctor: 'Dr. Emily Chen', therapy: 'Comprehensive Implant Therapy' },
  { id: 'p2', date: '21 August 2025', doctor: 'Dr. Emily Chen', therapy: 'Comprehensive Implant Therapy' },
]
const VISITS = [
  { id: 'v1', name: 'Plan 1', total: '$1,270.00' },
  { id: 'v2', name: 'Plan 1', total: '$1,270.00' },
]
const PROCEDURES = Array(4).fill('D0120 - Periodic oral evaluation')

const opcion = (on: boolean) => cn(TARJETA_INTERNA, 'w-full p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue', on ? TARJETA_SELECCIONADA : 'hover:bg-surface-muted')

export function LinkTreatmentPlanDrawer({ onClose }: { onClose: () => void }) {
  const [plan, setPlan] = useState('p1')
  const [visit, setVisit] = useState('v1')

  return (
    <ModalShell
      title="Link to treatment plan visit"
      onClose={onClose}
      width="max-w-[480px]"
      actions={<DrawerActions onCancel={onClose} onSave={() => { aviso.ok('Treatment plan visit linked.'); onClose() }} />}
    >
      <div className="flex flex-col gap-6">
      <DrawerSection title="Treatment plan">
        <div role="radiogroup" aria-label="Treatment plan" className="flex flex-col gap-3">
          {PLANS.map((p) => {
            const on = plan === p.id
            return (
              <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => setPlan(p.id)} className={opcion(on)}>
                <div className="flex items-center justify-between gap-2">
                  <Pill tone="success" size="sm">Check in</Pill>
                  <span className="text-[13px] font-bold text-ink">{p.date}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <RadioMark on={on} />
                  <span className="text-[13px] font-bold text-ink">{p.doctor}</span>
                  <span className="text-line">|</span>
                  <span className="text-[12px] text-ink-muted">{p.therapy}</span>
                </div>
                <p className="mt-1.5 text-[12px] font-medium text-dash-blue">2 Visits • 3 Procedures</p>
              </button>
            )
          })}
        </div>
      </DrawerSection>

      <DrawerSection title="Visit">
        <div role="radiogroup" aria-label="Visit" className="flex flex-col gap-3">
          {VISITS.map((v) => {
            const on = visit === v.id
            return (
              <button key={v.id} type="button" role="radio" aria-checked={on} onClick={() => setVisit(v.id)} className={opcion(on)}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-ink">{v.name}</span>
                  <span className="text-[12px] font-semibold text-ink-muted">Total: <span className="text-ink">{v.total}</span></span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROCEDURES.map((p, i) => <Pill key={i} tone="neutral" size="sm">{p}</Pill>)}
                </div>
              </button>
            )
          })}
        </div>
      </DrawerSection>

      <DrawerSection title="Additional">
        <div className="flex flex-col gap-3">
          <OptionCheckbox label="ASAP" />
          <OptionCheckbox label="Follow-up" />
          <OptionCheckbox label="Premedicate" />
        </div>
      </DrawerSection>
      </div>
    </ModalShell>
  )
}
`})))()}export{n,i as r,r as t};