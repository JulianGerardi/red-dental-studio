import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Fechas MM/DD/YYYY, el formato de la app, contadas en días desde una base. */
export const fechaUS = (d: Date) => d.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })
export const enDias = (base: Date, n: number) => fechaUS(new Date(base.getFullYear(), base.getMonth(), base.getDate() + n))

/** Días de \`hoy\` a \`fecha\` (negativo si ya pasó); null si no hay fecha. */
export function diasHasta(fecha: string | undefined, hoy: Date): number | null {
  const f = new Date(fecha ?? '')
  if (!fecha || Number.isNaN(f.getTime())) return null
  const dia = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
  return Math.round((dia(f) - dia(hoy)) / 864e5)
}
`})))()}export{n,i as r,r as t};