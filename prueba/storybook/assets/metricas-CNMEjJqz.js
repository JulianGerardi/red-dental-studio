import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { House, PlusCircle, Receipt, ShieldCheck, UserRound, type LucideIcon } from 'lucide-react'
import { alcanceDe, coberturaSeguro, conSaldo, moneda, pendienteDe, tieneCredito, type Aplicacion, type Movimiento } from '@/data/ledger'

export type Fila = Movimiento & { saldo: number; pendiente?: number }
export type Metrica = { label: string; value: string; info: string; icon: LucideIcon }

export const esCargo = (m: Movimiento) => m.tipo !== 'Insurance' && m.monto > 0
/** Saldo corrido y lo que falta de cada cargo, de lo más nuevo a lo más viejo. */
export const filasDe = (lista: Movimiento[], apls: Aplicacion[]): Fila[] =>
  conSaldo(lista).map((m) => ({ ...m, pendiente: esCargo(m) ? pendienteDe(m, apls) : undefined })).reverse()

/* Las cuatro de red.dev con los textos de sus ⓘ (ledger.md, 2026-11-12). Las usan el Ledger y la vitrina del login. */
export function metricasLedger(filas: Fila[], cuenta: boolean): Metrica[] {
  const abiertos = filas.filter((m) => (m.pendiente ?? 0) > 0)
  const saldo = filas.reduce((a, m) => a + m.monto, 0)
  /* Con el reclamo pendiente, el paciente debe sólo lo que el seguro no cubriría. */
  const responsabilidad = abiertos.reduce((a, m) => a + (m.pendiente ?? 0) * (m.estado === 'Pending' ? 1 - coberturaSeguro(m.codigo) : 1), 0)
  const credito = filas.filter((m) => tieneCredito(m) && (cuenta || alcanceDe(m) === 'patient')).reduce((a, m) => a + (m.creditoDisponible ?? 0), 0)
  return [
    cuenta
      ? { label: 'Guarantor balance', value: moneda(saldo), icon: House, info: 'Consolidated balance of the household ledger. A negative value means available credit.' }
      : { label: 'Patient balance', value: moneda(saldo), icon: UserRound, info: 'What the patient owes in this ledger. A negative value means available credit.' },
    cuenta
      ? { label: 'Guarantor responsibility', value: moneda(responsabilidad), icon: ShieldCheck, info: 'The portion of the household balance the guarantor is responsible for.' }
      : { label: 'Patient responsibility', value: moneda(responsabilidad), icon: ShieldCheck, info: 'The portion of the balance the patient is responsible for.' },
    { label: 'Unapplied credits', value: moneda(credito), icon: PlusCircle, info: cuenta ? 'Household credit that is still available.' : 'Credit originated by this patient that is still available.' },
    { label: 'Open charges', value: String(abiertos.length), icon: Receipt, info: 'Charges with a remaining balance greater than zero.' },
  ]
}
`})))()}export{r as n,n as r,i as t};