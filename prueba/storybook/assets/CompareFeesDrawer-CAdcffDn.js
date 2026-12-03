import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { CircleSlash, Equal, TrendingDown, TrendingUp } from 'lucide-react'
import { StatCard } from '@/components/ui/stat-card'
import { ModalShell, SelectField } from '@/components/patients/form'
import { Button } from '@/components/ui/button'
import { DrawerSection } from '@/components/ui/drawer'
import { cn } from '@/lib/utils'
import { useGridParejo } from '@/lib/columnasParejas'
import { PROCEDIMIENTOS, dinero, fechaMDA, versionVigente, type Arancel } from '@/data/finanzas'
import { TABLA_ENCABEZADO, TABLA_FILA, TABLA_MARCO } from '@/lib/estilos'

/* Compare fees (pedido de Julián): la diferencia es por procedimiento, contra un fee schedule de referencia elegido a la
   vista (UCR - Red, el Default, si no se elige otro). Compara las versiones vigentes. Ver settings-billing.md. */

const conSigno = (n: number, texto: string) => (n > 0 ? \`+\${texto}\` : n < 0 ? \`−\${texto}\` : texto)

export function diferencia(precio: number | undefined, referencia: number | undefined) {
  if (precio === undefined || referencia === undefined) return null
  const monto = precio - referencia
  return { monto, porcentaje: referencia === 0 ? null : (monto / referencia) * 100 }
}

export function CompareFeesDrawer({ arancel, aranceles, onClose, onEditar }: {
  arancel: Arancel
  aranceles: Arancel[]
  onClose: () => void
  onEditar: () => void
}) {
  const opciones = aranceles.filter((a) => a.id !== arancel.id && a.estado !== 'Archived' && a.versiones.length > 0)
  const [refId, setRefId] = useState((opciones.find((a) => a.porDefecto) ?? opciones[0])?.id ?? '')
  const ref = opciones.find((a) => a.id === refId)
  const propios = versionVigente(arancel).precios
  const ajenos = ref ? versionVigente(ref).precios : {}
  const filas = PROCEDIMIENTOS.map((p) => ({ ...p, d: diferencia(propios[p.code], ajenos[p.code]) }))
  const comparables = filas.filter((f) => f.d)
  const otro = ref?.nombre ?? 'the reference'
  /* Las métricas con la card de la app (\`ui/stat-card\`), como Billing: lo que cuenta cada número va en el ⓘ. */
  const resumen = [
    { label: 'Higher', icon: TrendingUp, value: comparables.filter((f) => f.d!.monto > 0).length, info: \`Procedures where \${arancel.nombre} charges more than \${otro}.\` },
    { label: 'Lower', icon: TrendingDown, value: comparables.filter((f) => f.d!.monto < 0).length, info: \`Procedures where \${arancel.nombre} charges less than \${otro}.\` },
    { label: 'Same', icon: Equal, value: comparables.filter((f) => f.d!.monto === 0).length, info: 'Procedures with the same fee in both fee schedules.' },
    { label: 'Missing a fee', icon: CircleSlash, value: filas.length - comparables.length, info: 'Procedures without a fee in one of the two fee schedules, so they can’t be compared.' },
  ]
  const pareja = useGridParejo([{ min: 56 }, { min: 120, achica: true }, { min: 88 }, { min: 88 }, { min: 120 }])

  return (
    <ModalShell
      title="Compare fees"
      description={\`Compare the current fees of \${arancel.nombre} with another fee schedule, procedure by procedure.\`}
      onClose={onClose}
      footer={<><Button variant="secondary" onClick={onClose}>Close</Button><Button onClick={onEditar}>Edit fees</Button></>}
    >
      <div className="flex flex-col gap-6">
        <DrawerSection title="Reference">
          <SelectField
            label="Compare with" options={opciones.map((a) => a.nombre)} value={ref?.nombre ?? ''}
            onChange={(n) => setRefId(opciones.find((a) => a.nombre === n)?.id ?? '')}
            hint={ref ? \`Current version from \${fechaMDA(versionVigente(ref).desde)}. \${arancel.nombre}: from \${fechaMDA(versionVigente(arancel).desde)}.\` : undefined}
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {resumen.map((m) => <StatCard key={m.label} interna enFila icon={m.icon} label={m.label} value={String(m.value)} info={m.info} />)}
          </div>
        </DrawerSection>

        <DrawerSection title="Fees">
          <div className="overflow-x-auto">
            <div ref={pareja.ref} style={pareja.style} role="table" aria-label="Compared fees" className={cn(TABLA_MARCO, 'min-w-[560px]')}>
              <div role="row" data-fila-pareja className={cn('grid grid-cols-[var(--cols,56px_1fr_88px_88px_120px)] gap-3', TABLA_ENCABEZADO)}>
                <span role="columnheader">Code</span>
                <span role="columnheader">Description</span>
                <span role="columnheader" className="truncate text-right" title={arancel.nombre}>{arancel.nombre}</span>
                <span role="columnheader" className="truncate text-right" title={ref?.nombre}>{ref?.nombre ?? '—'}</span>
                <span role="columnheader" className="text-right">Difference</span>
              </div>
              {filas.map((f) => (
                <div key={f.code} role="row" data-fila-pareja className={cn('grid grid-cols-[var(--cols,56px_1fr_88px_88px_120px)] gap-3', TABLA_FILA)}>
                  <span role="cell" className="tabular-nums">{f.code}</span>
                  <span role="cell" className="min-w-0 truncate" title={f.label}>{f.label}</span>
                  <span role="cell" className="text-right tabular-nums">{propios[f.code] !== undefined ? dinero(propios[f.code]) : '—'}</span>
                  <span role="cell" className="text-right tabular-nums">{ajenos[f.code] !== undefined ? dinero(ajenos[f.code]) : '—'}</span>
                  <span role="cell" className={cn('text-right tabular-nums', (!f.d || f.d.monto === 0) && 'text-ink-muted')}>
                    {f.d
                      ? <>{conSigno(f.d.monto, dinero(Math.abs(f.d.monto)))}{f.d.porcentaje !== null && f.d.monto !== 0 && <span> · {conSigno(f.d.porcentaje, \`\${Math.abs(f.d.porcentaje).toFixed(0)}%\`)}</span>}</>
                      : '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </DrawerSection>
      </div>
    </ModalShell>
  )
}
`})))()}export{n,i as r,r as t};