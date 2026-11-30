import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { CircleAlert } from 'lucide-react'
import { Drawer, DrawerActions } from '@/components/ui/drawer'
import { TextArea } from '@/components/patients/form'

/* Firmar el exam: hace falta una nota antes de poder confirmar. Drawer, como todo lo que se carga encima de una pantalla. */
export function ReviewExamDialog({
  open, onCancel, onConfirm,
}: {
  open: boolean
  onCancel: () => void
  onConfirm: (note: string) => void
}) {
  const [nota, setNota] = useState('')

  useEffect(() => { if (open) setNota('') }, [open])

  return (
    <Drawer
      open={open} onClose={onCancel} title="Review exam" description="Are you sure you want to review this exam?"
      footer={<DrawerActions onCancel={onCancel} onSave={() => onConfirm(nota.trim())} saveLabel="Confirm" saveDisabled={!nota.trim()} />}
    >
      <div className="flex flex-col gap-3 pt-2">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <CircleAlert className="mt-px size-4 shrink-0 text-ink" aria-hidden />
          The review is signed with your name and stays in the exam history.
        </p>
        {/* red.dev: hasta 250 caracteres. */}
        <TextArea label="Review" required placeholder="Add review" value={nota} onChange={(v) => setNota(v.slice(0, 250))} hint={\`\${nota.length}/250\`} />
      </div>
    </Drawer>
  )
}
`})))()}export{n,i as r,r as t};