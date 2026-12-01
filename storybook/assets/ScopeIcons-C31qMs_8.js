import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useId, type SVGProps } from 'react'
import { ScanFace } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ProcedureScope, TipoArea } from './data'

/* La iconografía dental: diente, superficie, cuadrante, arcada y boca, dibujados con el trazo de lucide (24 px, 2 px,
   puntas redondas) para que se lean a 13-15 px sobre el cuadrado del estado. Reemplaza a los SVG ilustrados del Figma 2.0,
   que a ese tamaño se ensuciaban. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-30, iconos). */

export type FormaDental = 'Tooth' | 'Surface' | 'Quadrant' | 'Arch' | 'Mouth'

/* El diente es la base; la superficie es su cara oclusal en cinco caras; la boca, abierta con las dos filas de dientes
   (la del ícono original, simplificada); el cuadrante, esa boca con un cuarto marcado; la arcada, una herradura. */
const DIENTE = 'M7.5 3C5 3 3.5 5 3.5 7.3c0 1.7.7 2.9 1.1 4.4.5 1.9.4 3.8.9 5.7.4 1.5 1 3.6 2.3 3.6 1.5 0 1.7-2.5 2.2-4 .4-1.2.9-2 2-2s1.6.8 2 2c.5 1.5.7 4 2.2 4 1.3 0 1.9-2.1 2.3-3.6.5-1.9.4-3.8.9-5.7.4-1.5 1.1-2.7 1.1-4.4C20.5 5 19 3 16.5 3c-1.8 0-2.7.9-4.5.9S9.3 3 7.5 3Z'
const BOCA = (
  <>
    <path d="M3 8.8c0-1 .9-1.6 1.8-1.2C7.1 8.5 9.5 9 12 9s4.9-.5 7.2-1.4c.9-.4 1.8.2 1.8 1.2 0 5.2-4 9.2-9 9.2s-9-4-9-9.2Z" />
    <path d="M4 11.4c2.6.9 5.3 1.3 8 1.3s5.4-.4 8-1.3M8.5 9.3v2.9M12 9.6v3M15.5 9.3v2.9M8 15.6c1.3.5 2.6.7 4 .7s2.7-.2 4-.7" />
  </>
)

export function Cuadrante() {
  const id = useId()
  return (
    <>
      <clipPath id={id}><rect x="0" y="0" width="12" height="12.6" /></clipPath>
      <g opacity={0.45}>{BOCA}</g>
      <g clipPath={\`url(#\${id})\`}>{BOCA}</g>
    </>
  )
}

const TRAZOS: Record<FormaDental, React.ReactNode> = {
  Tooth: <path d={DIENTE} />,
  Surface: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <rect x="8.5" y="8.5" width="7" height="7" rx="1" />
      <path d="m4.2 4.2 4.3 4.3M19.8 4.2l-4.3 4.3M4.2 19.8l4.3-4.3M19.8 19.8l-4.3-4.3" />
    </>
  ),
  Quadrant: <Cuadrante />,
  Arch: <path d="M4 20v-8.5a8 8 0 0 1 16 0V20h-4.5v-8.5a3.5 3.5 0 0 0-7 0V20Z" />,
  Mouth: BOCA,
}

export function IconoDental({ forma, className, ...props }: { forma: FormaDental } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden className={cn('size-[15px] shrink-0 text-white', className)} {...props}
    >
      {TRAZOS[forma]}
    </svg>
  )
}

/* Qué es cada ícono, para su tooltip. */
export const NOMBRE_ALCANCE: Record<ProcedureScope, string> = { Tooth: 'Tooth', Surface: 'Surface', Quadrant: 'Quadrant', Arch: 'Arch' }

export function ArchIcon({ className }: { className?: string }) {
  return <IconoDental forma="Arch" className={className} />
}

export function ScopeIcon({ scope, className }: { scope: ProcedureScope; className?: string }) {
  return <IconoDental forma={scope} className={className} />
}

/* El ícono de un área de tratamiento (CON-3700), blanco sobre el cuadrado azul. Range usa el diente; Extraoral, la cara de
   lucide; Intraoral, la boca. */
export function IconoArea({ tipo, className }: { tipo: TipoArea; className?: string }) {
  if (tipo === 'Extraoral') return <ScanFace aria-hidden className={cn('size-[15px] shrink-0 text-white', className)} strokeWidth={2} />
  if (tipo === 'Tooth' || tipo === 'Range') return <IconoDental forma="Tooth" className={className} />
  if (tipo === 'Quadrant') return <IconoDental forma="Quadrant" className={className} />
  if (tipo === 'Arch') return <IconoDental forma="Arch" className={className} />
  return <IconoDental forma="Mouth" className={className} />
}
`})))()}export{n,i as r,r as t};