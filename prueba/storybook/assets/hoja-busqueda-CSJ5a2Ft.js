import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { control } from '@/components/patients/form'

/* Celular: un buscador con resultados sube como hoja, con el campo arriba y la lista debajo; colgando del campo, el
   teclado y la barra de abajo la tapaban (README, Celular, 2026-12-12). */
export function HojaBusqueda({ abierta, onCerrar, titulo, value, onChange, placeholder, children }: {
  abierta: boolean
  onCerrar: () => void
  titulo: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  /** Los resultados, tal como se ven en el desplegable. */
  children: ReactNode
}) {
  const campo = useRef<HTMLInputElement>(null)
  /* Lo que ocupa el teclado: la lista termina arriba de él. */
  const [teclado, setTeclado] = useState(0)
  useEffect(() => {
    const vv = window.visualViewport
    if (!abierta || !vv) return
    const medir = () => setTeclado(Math.max(0, window.innerHeight - vv.height - vv.offsetTop))
    medir()
    vv.addEventListener('resize', medir); vv.addEventListener('scroll', medir)
    return () => { vv.removeEventListener('resize', medir); vv.removeEventListener('scroll', medir) }
  }, [abierta])
  return (
    <Dialog open={abierta} onOpenChange={(v) => !v && onCerrar()}>
      <DialogContent
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => { e.preventDefault(); campo.current?.focus() }}
        onCloseAutoFocus={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur() }}
        className="flex h-[92svh] flex-col gap-3 px-4"
      >
        <DialogTitle className="pr-10 text-[18px] leading-tight font-bold text-ink">{titulo}</DialogTitle>
        <div className="relative shrink-0">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-faint" />
          <input
            ref={campo} value={value} placeholder={placeholder} aria-label={titulo} autoComplete="off" enterKeyHint="search"
            onChange={(e) => onChange(e.target.value)}
            className={cn(control(), 'h-9 pl-9', value ? 'pr-10' : 'pr-3')}
          />
          {value && (
            <button
              type="button" aria-label="Clear search" onClick={() => { onChange(''); campo.current?.focus() }}
              className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted after:absolute after:-inset-2 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-dash-blue"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        <div style={{ paddingBottom: teclado }} className="-mx-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4">{children}</div>
      </DialogContent>
    </Dialog>
  )
}
`})))()}export{n,i as r,r as t};