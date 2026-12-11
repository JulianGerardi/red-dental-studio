import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Download } from 'lucide-react'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { Button } from '@/components/ui/button'
import { aviso } from '@/components/ui/toaster'
import { PillClaim } from '@/components/claims/piezas'
import { cn } from '@/lib/utils'
import { LETRAS, fechaCampo, fechaUS, fotoDe, numeroClaim, plata, type Claim } from '@/data/claims'

/* El PDF del claim (CON-4242): el ADA Dental Claim Form, armado con la foto que se guardó al generar. El formulario es
   el estándar de la ADA: sus 58 ítems y su grilla no se rediseñan (claims.md, 2026-12-11). */

const Marca = ({ on, children }: { on: boolean; children?: ReactNode }) => <span className="mr-2 inline-block whitespace-nowrap">{on ? '☒' : '☐'} {children}</span>
const Genero = ({ g }: { g: string }) => <>{['M', 'F', 'U'].map((x) => <Marca key={x} on={g === x}>{x}</Marca>)}</>
const SPAN: Record<number, string> = { 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8', 9: 'col-span-9', 12: 'col-span-12' }
function Celda({ ancho, rotulo, children, className }: { ancho: number; rotulo: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn('-mt-px -ml-px min-h-9 border border-ink px-1.5 py-1 text-[11px] leading-snug break-words text-ink', SPAN[ancho], className)}>
      <small className="block text-[8px] leading-tight text-ink-soft">{rotulo}</small>
      {children !== undefined && children !== '' && <div className="font-semibold">{children}</div>}
    </div>
  )
}
const Seccion = ({ children }: { children: string }) => <h3 className="mt-1.5 bg-ink px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-white uppercase">{children}</h3>
const Fila = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-12 pt-px pl-px">{children}</div>
const TD = 'h-6 border border-ink px-1 py-0.5 text-[10px] text-ink'
const TH = 'border border-ink px-1 py-0.5 text-left align-middle text-[8px] leading-tight font-medium text-ink-soft'

export function ClaimPdf({ c, onBack }: { c: Claim; onBack: () => void }) {
  const s = c.foto ?? fotoDe(c), x = s.extra, numero = numeroClaim(c.numero), archivo = \`claim-\${numero}.pdf\`
  const diente = (n: number) => (
    <span key={n} className="relative text-center text-[10px]">
      {n}{s.faltantes.includes(n) && <b className="absolute inset-x-0 -top-0.5 bg-white text-[14px] leading-none" aria-label={\`Tooth \${n} missing\`}>X</b>}
    </span>
  )
  return (
    <DocumentViewer
      title={archivo} subtitle={c.paciente} status={<PillClaim estado="GENERATED" />} backLabel="Back to claim" onBack={onBack}
      notice="Saved when the claim was generated. It does not change if patient data changes later." noticeTone="neutral"
      footer={<Button size="md" className="ml-auto" onClick={() => aviso.ok(\`Downloading \${archivo}\`)}><Download /> Download PDF</Button>}
    >
      <article className="relative overflow-x-auto border border-line bg-white p-4 shadow-panel sm:p-5" aria-label="Dental Claim Form">
        <div className="min-w-[640px]">
          <div className="mb-1 flex items-end justify-between"><h2 className="text-[19px] font-bold text-ink">Dental Claim Form</h2><span className="text-[11px] text-ink">{numero}</span></div>

          <Seccion>Header information</Seccion>
          <Fila>
            <Celda ancho={8} rotulo="1. Type of Transaction (Mark all applicable boxes)"><Marca on={false}>Request for Predetermination/Preauthorization</Marca><Marca on>Statement of Actual Services</Marca><Marca on={false}>EPSDT/Title XIX</Marca></Celda>
            <Celda ancho={4} rotulo="2. Predetermination/Preauthorization Number" />
          </Fila>
          <Seccion>Dental benefit plan information</Seccion>
          <Fila>
            <Celda ancho={8} rotulo="3. Company/Plan Name, Address, City, State, Zip Code">{s.seguro.carrier}<br />{s.seguro.dir}</Celda>
            <Celda ancho={4} rotulo="3a. Payer ID">{s.seguro.payer ?? ''}</Celda>
          </Fila>
          <Seccion>Other coverage (Mark applicable box and complete items 5-11. If none, leave blank.)</Seccion>
          <Fila>
            <Celda ancho={4} rotulo="4. Dental? / Medical? (If both, complete 5-11 for dental only.)"><Marca on={false}>Dental</Marca><Marca on={false}>Medical</Marca></Celda>
            <Celda ancho={5} rotulo="5. Name of Policyholder/Subscriber in #4 (Last, First, Middle Initial, Suffix)" />
            <Celda ancho={3} rotulo="6. Date of Birth (MM/DD/CCYY)" />
            <Celda ancho={2} rotulo="7. Gender"><Genero g="" /></Celda>
            <Celda ancho={4} rotulo="8. Policyholder/Subscriber ID (Assigned by Plan)" />
            <Celda ancho={3} rotulo="9. Plan/Group Number" />
            <Celda ancho={3} rotulo="10. Patient's Relationship to Person named in #5">{['Self', 'Spouse', 'Dependent', 'Other'].map((r) => <Marca key={r} on={false}>{r}</Marca>)}</Celda>
            <Celda ancho={9} rotulo="11. Other Insurance Company/Dental Benefit Plan Name, Address, City, State, Zip Code" />
            <Celda ancho={3} rotulo="11a. Other Payer ID" />
          </Fila>
          <Seccion>Policyholder/Subscriber information (Assigned by plan named in #3)</Seccion>
          <Fila>
            <Celda ancho={8} rotulo="12. Policyholder/Subscriber Name (Last, First, Middle Initial, Suffix), Address, City, State, Zip Code">{s.suscriptor.nombre}<br />{s.suscriptor.dir}</Celda>
            <Celda ancho={2} rotulo="13. Date of Birth (MM/DD/CCYY)">{s.suscriptor.dob}</Celda>
            <Celda ancho={2} rotulo="14. Gender"><Genero g={s.suscriptor.genero} /></Celda>
            <Celda ancho={4} rotulo="15. Policyholder/Subscriber ID (Assigned by Plan)">{s.suscriptor.member}</Celda>
            <Celda ancho={3} rotulo="16. Plan/Group Number">{s.seguro.group}</Celda>
            <Celda ancho={5} rotulo="17. Employer Name">{s.seguro.employer}</Celda>
          </Fila>
          <Seccion>Patient information</Seccion>
          <Fila>
            <Celda ancho={7} rotulo="18. Relationship to Policyholder/Subscriber in #12 Above">{['Self', 'Spouse', 'Dependent Child', 'Other'].map((r) => <Marca key={r} on={r === s.suscriptor.rel}>{r}</Marca>)}</Celda>
            <Celda ancho={5} rotulo="19. Reserved For Future Use" />
            <Celda ancho={6} rotulo="20. Name (Last, First, Middle Initial, Suffix), Address, City, State, Zip Code">{s.paciente.nombre}<br />{s.paciente.dir}</Celda>
            <Celda ancho={2} rotulo="21. Date of Birth (MM/DD/CCYY)">{s.paciente.dob}</Celda>
            <Celda ancho={2} rotulo="22. Gender"><Genero g={s.paciente.genero} /></Celda>
            <Celda ancho={2} rotulo="23. Patient ID/Account # (Assigned by Dentist)">{s.paciente.id}</Celda>
          </Fila>

          <Seccion>Record of services provided</Seccion>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className={cn(TH, 'w-[3%]')}><span className="sr-only">Line</span></th>
                <th className={cn(TH, 'w-[11%]')}>24. Procedure Date (MM/DD/CCYY)</th><th className={cn(TH, 'w-[6%]')}>25. Area of Oral Cavity</th>
                <th className={cn(TH, 'w-[6%]')}>26. Tooth System</th><th className={cn(TH, 'w-[9%]')}>27. Tooth Number(s) or Letter(s)</th>
                <th className={cn(TH, 'w-[7%]')}>28. Tooth Surface</th><th className={cn(TH, 'w-[8%]')}>29. Procedure Code</th>
                <th className={cn(TH, 'w-[6%]')}>29a. Diag. Pointer</th><th className={cn(TH, 'w-[5%]')}>29b. Qty.</th>
                <th className={TH}>30. Description</th><th className={cn(TH, 'w-[9%]')}>31. Fee</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }, (_, i) => {
                const l = s.lineas[i]
                return (
                  <tr key={i}>
                    <td className={TD}>{i + 1}</td><td className={TD}>{l && fechaUS(l.fecha)}</td><td className={TD}>{l?.area}</td><td className={TD}>{l?.diente && 'JP'}</td>
                    <td className={TD}>{l?.diente}</td><td className={TD}>{l?.sup}</td><td className={TD}>{l?.codigo}</td><td className={TD}>{l?.ptr}</td>
                    <td className={TD}>{l?.cant}</td><td className={TD}>{l?.desc}</td><td className={cn(TD, 'text-right tabular-nums')}>{l && plata(l.fee)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <Fila>
            <Celda ancho={8} rotulo={'33. Missing Teeth Information (Place an "X" on each missing tooth.)'}>
              <div className="mt-1 grid grid-cols-16 font-normal">{Array.from({ length: 16 }, (_, i) => diente(i + 1))}</div>
              <div className="mt-1 grid grid-cols-16 font-normal">{Array.from({ length: 16 }, (_, i) => diente(32 - i))}</div>
            </Celda>
            <div className="col-span-4 -mt-px -ml-px flex flex-col border border-ink text-[11px] text-ink">
              <div className="min-h-9 flex-1 px-1.5 py-1"><small className="block text-[8px] text-ink-soft">31a. Other Fee(s)</small></div>
              <div className="min-h-9 flex-1 border-t border-ink px-1.5 py-1"><small className="block text-[8px] text-ink-soft">32. Total Fee</small><b className="font-semibold tabular-nums">{plata(s.total)}</b></div>
            </div>
            <Celda ancho={4} rotulo="34. Diagnosis Code List Qualifier (ICD-10 = AB)">AB</Celda>
            <Celda ancho={8} rotulo={'34a. Diagnosis Code(s) (Primary diagnosis in "A")'}>
              <div className="grid grid-cols-2">{LETRAS.map((l, i) => <span key={l}>{l}&nbsp; {s.dx[i] ?? '_______'}</span>)}</div>
            </Celda>
            <Celda ancho={12} rotulo="35. Remarks">{s.remarks}</Celda>
          </Fila>

          <Seccion>Authorizations</Seccion>
          <Fila>
            <Celda ancho={6} rotulo="36. Patient/Guardian consent and signature">X {s.seguro.release && 'Signature on File'}</Celda>
            <Celda ancho={6} rotulo="37. Subscriber authorization of payment and signature">X {s.seguro.assign && 'Signature on File'}</Celda>
          </Fila>
          <Seccion>Ancillary claim/treatment information (all dates in MM/DD/CCYY format)</Seccion>
          <Fila>
            <Celda ancho={3} rotulo="38. Place of Treatment (e.g. 11=office; 22=O/P Hospital)">{s.lugar}</Celda>
            <Celda ancho={2} rotulo="39. Enclosures (Y or N)">{s.adjuntos ? 'Y' : 'N'}</Celda>
            <Celda ancho={3} rotulo="39a. Date Last SRP">{fechaCampo(x.lastSrp)}</Celda>
            <Celda ancho={4} rotulo="40. Is Treatment for Orthodontics?"><Marca on={!x.ortho}>No (Skip 41-42)</Marca><Marca on={x.ortho}>Yes (Complete 41-42)</Marca></Celda>
            <Celda ancho={3} rotulo="41. Date Appliance Placed (MM/DD/CCYY)">{x.ortho ? fechaCampo(x.orthoDate) : ''}</Celda>
            <Celda ancho={2} rotulo="42. Months of Treatment">{x.ortho ? x.orthoMonths : ''}</Celda>
            <Celda ancho={4} rotulo="43. Replacement of Prosthesis"><Marca on={!x.prosth}>No</Marca><Marca on={x.prosth}>Yes (Complete 44)</Marca></Celda>
            <Celda ancho={3} rotulo="44. Date of Prior Placement (MM/DD/CCYY)">{x.prosth ? fechaCampo(x.prosthDate) : ''}</Celda>
            <Celda ancho={6} rotulo="45. Treatment Resulting from"><Marca on={x.from === 'OCCUPATIONAL_ILLNESS_INJURY'}>Occupational illness/injury</Marca><Marca on={x.from === 'AUTO_ACCIDENT'}>Auto accident</Marca><Marca on={x.from === 'OTHER_ACCIDENT'}>Other accident</Marca></Celda>
            <Celda ancho={3} rotulo="46. Date of Accident (MM/DD/CCYY)">{x.from !== 'NONE' ? fechaCampo(x.accDate) : ''}</Celda>
            <Celda ancho={3} rotulo="47. Auto Accident State">{x.from === 'AUTO_ACCIDENT' ? x.accState.toUpperCase() : ''}</Celda>
          </Fila>
          <Seccion>Billing dentist or dental entity (Leave blank if dentist or dental entity is not submitting claim on behalf of the patient or insured/subscriber.)</Seccion>
          <Fila>
            <Celda ancho={6} rotulo="48. Name, Address, City, State, Zip Code">{s.billing.nombre}<br />{s.billing.dir}</Celda>
            <Celda ancho={2} rotulo="49. NPI">{s.billing.npi}</Celda>
            <Celda ancho={2} rotulo="50. License Number">{s.billing.lic}</Celda>
            <Celda ancho={2} rotulo="51. SSN or TIN">{s.billing.tax}</Celda>
            <Celda ancho={6} rotulo="52. Phone Number">{s.billing.tel}</Celda>
            <Celda ancho={6} rotulo="52a. Additional Provider ID" />
          </Fila>
          <Seccion>Treating dentist and treatment location information</Seccion>
          <Fila>
            <Celda ancho={8} rotulo="53. Treating dentist certification – Signed (Treating Dentist) · Date">{s.treating.sig ? \`X \${s.treating.nombre} · \${fechaUS(c.generado)}\` : 'X'}</Celda>
            <Celda ancho={4} rotulo="53a. Locum Tenens Treating Dentist?"><Marca on={false} /></Celda>
            <Celda ancho={2} rotulo="54. NPI">{s.treating.npi}</Celda>
            <Celda ancho={2} rotulo="55. License Number">{s.treating.lic}</Celda>
            <Celda ancho={5} rotulo="56. Address, City, State, Zip Code">{s.treating.dir}</Celda>
            <Celda ancho={3} rotulo="56a. Provider Specialty Code">{s.treating.spec}</Celda>
            <Celda ancho={6} rotulo="57. Phone Number">{s.treating.tel}</Celda>
            <Celda ancho={6} rotulo="58. Additional Provider ID" />
          </Fila>
        </div>
      </article>
    </DocumentViewer>
  )
}
`})))()}export{n,i as r,r as t};