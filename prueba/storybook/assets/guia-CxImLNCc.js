import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Page, Seccion } from '../Page'

/* Piezas de las páginas de Foundations, Patterns y Content: la regla, el ejemplo vivo y el par Do / Don't, como las
   guías de atlassian.design. Ver design-reference/design-system.md (2026-11-28, estructura). */

export function Guia({ titulo, bajada, children }: { titulo: string; bajada: string; children: ReactNode }) {
  return (
    <Page titulo={titulo} bajada={bajada}>{children}</Page>
  )
}

export { Seccion }

/* Lista numerada de reglas: cada una, una línea fuerte y su porqué. */
export function Reglas({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map(([regla, porque], i) => (
        <li key={regla} className="flex gap-3 rounded-lg bg-surface p-4 shadow-inner-card">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-dash-count-bg text-[12px] font-semibold text-dash-blue tabular-nums">{i + 1}</span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-[14px] font-semibold text-ink">{regla}</span>
            <span className="text-[13px] leading-relaxed text-ink-muted">{porque}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

/* Un ejemplo vivo sobre el fondo de la app. */
export function Vivo({ children, className, gris = true }: { children: ReactNode; className?: string; gris?: boolean }) {
  return <div className={cn('rounded-lg p-6', gris ? 'bg-page-background' : 'bg-surface shadow-inner-card', className)}>{children}</div>
}

function Caso({ si, titulo, children }: { si: boolean; titulo: ReactNode; children: ReactNode }) {
  return (
    <figure className="m-0 flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg bg-surface shadow-inner-card">
      <div className="flex min-h-[120px] flex-1 items-center justify-center bg-page-background p-6">{children}</div>
      <figcaption className={cn('flex gap-2 border-t-[3px] px-4 py-3 text-[13px] leading-relaxed text-ink-soft', si ? 'border-dash-ok-fg' : 'border-dash-bad-fg')}>
        <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-white', si ? 'bg-dash-ok-fg' : 'bg-dash-bad-fg')}>
          {si ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
        </span>
        <span><b className="text-ink">{si ? 'Do. ' : "Don't. "}</b>{titulo}</span>
      </figcaption>
    </figure>
  )
}

/* El par Do / Don't, lado a lado (apilado en angosto). */
export function SiNo({ si, no }: { si: { texto: ReactNode; ejemplo: ReactNode }; no: { texto: ReactNode; ejemplo: ReactNode } }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <Caso si titulo={si.texto}>{si.ejemplo}</Caso>
      <Caso si={false} titulo={no.texto}>{no.ejemplo}</Caso>
    </div>
  )
}

/* Tabla de valores: nombre, muestra y uso. */
export function Valores({ filas }: { filas: [string, ReactNode, ReactNode][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line-row bg-surface">
      <table className="w-full min-w-[640px] text-left text-[13px]">
        <thead className="bg-surface-alt text-[11px] font-semibold text-ink-muted">
          <tr><th className="h-11 px-4">Token / class</th><th className="px-4">Sample</th><th className="px-4">When</th></tr>
        </thead>
        <tbody>
          {filas.map(([nombre, muestra, cuando]) => (
            <tr key={nombre} className="border-t border-line-row align-middle">
              <td className="px-4 py-3 font-mono text-[12px] whitespace-nowrap text-ink">{nombre}</td>
              <td className="px-4 py-3">{muestra}</td>
              <td className="px-4 py-3 text-ink-muted">{cuando}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const C = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[12px] text-ink">{children}</code>
)
`})))()}export{n,i as r,r as t};