import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { LinkPersonCheckbox, PersonSearchField, chipsPersona } from '@/components/patients/form'
import { EMPLEADOS, type Empleado } from '@/data/employees'

/* Compartido por la ficha de empleado y "New employee". El buscador y la persona elegida son \`PersonSearchField\`, como
   toda persona que se busca (employees.md, 2026-11-30). */
const clave = (e: Empleado) => \`\${e.nombre} - \${e.id}\`

export function LinkExistingPerson({
  vincular, onVincular, excluirId, vinculado, onSeleccionar,
}: {
  vincular: boolean
  onVincular: (v: boolean) => void
  excluirId?: string
  vinculado: Empleado | null
  onSeleccionar: (p: Empleado | null) => void
}) {
  const candidatos = EMPLEADOS.filter((e) => e.esProvider && e.id !== excluirId)
  const deClave = (v: string) => candidatos.find((e) => clave(e) === v)
  const [texto, setTexto] = useState(vinculado ? clave(vinculado) : '')

  return (
    <div className="flex flex-col gap-2">
      <LinkPersonCheckbox checked={vincular} onChange={(v) => { onVincular(v); if (!v) { setTexto(''); onSeleccionar(null) } }} />

      {vincular && (
        <PersonSearchField
          label="Person" required placeholder="Search providers..." emptyText="No provider matches that search."
          personas={candidatos.map(clave)} value={texto}
          onChange={(v) => { setTexto(v); onSeleccionar(deClave(v) ?? null) }}
          nombre={(v) => deClave(v)?.nombre ?? v}
          chips={(v) => { const e = deClave(v); return e && chipsPersona(e.cumpleanos, e.email) }}
        />
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};