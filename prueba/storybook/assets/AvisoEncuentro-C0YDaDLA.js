import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Alert } from '@/components/ui/alert'
import { aviso } from '@/components/ui/toaster'
import { buttonClasses } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BOTON_ENCUENTRO, useEstadoEncuentro } from '@/lib/encuentro'

/* El motivo de red.dev para las acciones apagadas sin encuentro en curso (lo muestra en cada control). */
export const SIN_ENCUENTRO_ACCIONES = 'You cannot perform actions without an active encounter.'

/** true con el encuentro en curso: lo que red.dev pide para cargar o cambiar algo en un examen. */
export function useConEncuentro() {
  const [estado] = useEstadoEncuentro()
  return estado === 'enCurso'
}

/** Un solo aviso arriba en vez de un tooltip en cada control apagado, con el mismo botón de la barra para arrancar o
    reanudar el encuentro (clinical-mode.md, 2026-11-30). */
export function AvisoEncuentro({ que, className }: { que: string; className?: string }) {
  const [estado, setEstado] = useEstadoEncuentro()
  if (estado === 'enCurso') return null
  const pausado = estado === 'enPausa'
  const boton = BOTON_ENCUENTRO[estado]
  return (
    <Alert
      tone="warning" className={className}
      title={pausado ? 'The encounter is paused' : 'No active encounter'}
      action={(
        <button
          type="button"
          onClick={() => { setEstado('enCurso'); aviso.ok(pausado ? 'Encounter resumed.' : 'Encounter started.') }}
          className={cn(buttonClasses({ size: 'md' }), boton.clase)}
        >
          <boton.Icono /> {pausado ? 'Resume encounter' : 'Start encounter'}
        </button>
      )}
    >
      {SIN_ENCUENTRO_ACCIONES} {pausado ? 'Resume it' : 'Start it'} to {que}.
    </Alert>
  )
}
`})))()}export{n,i as r,r as t};