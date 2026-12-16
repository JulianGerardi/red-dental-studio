import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SELECCIONADO } from '@/lib/estilos'

export function Pagination({
  pagina, paginas, onChange,
}: {
  pagina: number
  paginas: number
  onChange: (p: number) => void
}) {
  /* Siempre a la vista: con una sola página, las flechas van apagadas (README, 2026-12-11). Con el dedo cada botón mide
     36 px (README, Tablet táctil). */
  const mover = (delta: number) => onChange(Math.min(paginas, Math.max(1, pagina + delta)))
  /* Con más de 7 páginas: la primera, la última y las vecinas de la actual, con "…" en el medio; si no, la fila de
     números se sale de la tabla en tablet (README, Tablet táctil, 2026-12-11). */
  const centro = Math.min(Math.max(pagina, 3), paginas - 2)
  const numeros: (number | '…')[] = paginas <= 7
    ? Array.from({ length: paginas }, (_, i) => i + 1)
    : ([1, centro > 3 ? '…' : 2, centro - 1, centro, centro + 1, centro < paginas - 2 ? '…' : paginas - 1, paginas] as (number | '…')[])
        .filter((p, k, l) => p === '…' || l.indexOf(p) === k)

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={pagina === 1}
        onClick={() => mover(-1)}
        className="flex size-7 items-center justify-center md:pointer-coarse:size-9 rounded-md text-ink-muted transition-colors hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>
      {numeros.map((p, i) => p === '…' ? (
        <span key={\`hueco-\${i}\`} aria-hidden className="flex size-7 items-center justify-center md:pointer-coarse:size-9 text-xs font-semibold text-ink-muted">…</span>
      ) : (
        <button
          key={p}
          type="button"
          aria-current={p === pagina ? 'page' : undefined}
          onClick={() => onChange(p)}
          className={
            'flex size-7 items-center justify-center md:pointer-coarse:size-9 rounded-md text-xs font-semibold transition-colors '
            + (p === pagina ? SELECCIONADO : 'text-ink-muted hover:bg-surface-muted')
          }
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={pagina === paginas}
        onClick={() => mover(1)}
        className="flex size-7 items-center justify-center md:pointer-coarse:size-9 rounded-md text-ink-muted transition-colors hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
`})))()}export{n,i as r,r as t};