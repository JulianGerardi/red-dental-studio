import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { CalendarDays, FileSpreadsheet, User } from 'lucide-react'
import { Pill, type PillTone } from '@/components/ui/pill'
import { IconoArea } from './ScopeIcons'
import { NOMBRE_AREA, type AreaTratamiento, type FindingStatus } from './data'
import { TARJETA_CON_BARRA } from '@/lib/estilos'

/* Los datos de un finding arriba de Edit Finding, Edit Condition y Edit Procedure (Figma 5294:107675, 5301:149072 y
   5294:85084): una fila por dato, card blanca con la línea azul a la izquierda y sombra suave, con el ícono en un
   cuadradito, el rótulo en semibold y el valor a la derecha. La píldora del Figma mide 6,5 px de texto: acá usa la
   \`Pill\` chica del sistema (10 px), que sí se lee. Ver design-reference/figma/modulos/clinical-mode.md (2026-10-24). */

const TARJETA = \`\${TARJETA_CON_BARRA} flex items-center gap-1.5 border-l-dash-blue px-2.5 py-3 pl-3.5\`

export function FilaDato({ icono, rotulo, children }: { icono: ReactNode; rotulo: string; children?: ReactNode }) {
  return (
    <div className={TARJETA}>
      {/* El rótulo no se corta; el valor largo baja de línea adentro de la card (clinical-mode.md, 2026-11-30). */}
      <span className="flex shrink-0 items-center gap-1.5">
        {icono}
        <span className="whitespace-nowrap text-xs font-semibold text-ink">{rotulo}</span>
      </span>
      {children !== undefined && <span className="min-w-0 flex-1 break-words text-right text-xs text-ink">{children}</span>}
    </div>
  )
}

const CUADRADO = 'flex size-[22px] shrink-0 items-center justify-center rounded-[4px] bg-surface text-ink [&_svg]:size-[13px]'
export const IconoFecha = () => <span className={CUADRADO}><CalendarDays /></span>
export const IconoProveedor = () => <span className={CUADRADO}><User /></span>
export const IconoExamen = () => <span className={CUADRADO}><FileSpreadsheet /></span>

/** El nombre del finding con su estado a la derecha. Sin ícono: el del área ya va en su fila (Julián, 2026-10-28). */
export function FilaNombre({ nombre, estado, tono = 'success' }: {
  nombre: string
  estado: string
  tono?: PillTone
}) {
  return (
    <div className={TARJETA}>
      <span className="min-w-0 flex-1 text-xs font-semibold text-ink">{nombre}</span>
      <Pill tone={tono} size="sm" className="shrink-0">{estado}</Pill>
    </div>
  )
}

/** "05/14/2026" -> "05 / 14 / 2026", mes/día como red.dev (clinical-mode.md, 2026-11-13); si no se puede leer, el texto tal cual. */
export function fechaCorta(texto: string) {
  const d = new Date(texto)
  if (Number.isNaN(d.getTime())) return texto
  const dd = String(d.getDate()).padStart(2, '0'), mm = String(d.getMonth() + 1).padStart(2, '0')
  return \`\${mm} / \${dd} / \${d.getFullYear()}\`
}

export const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

/** El tono de la píldora de estado: el mismo criterio de color que la card del finding. */
export const TONO_ESTADO: Record<FindingStatus, PillTone> = {
  Active: 'success', Monitoring: 'warning', 'In treatment': 'info', Treated: 'success', 'Externally treated': 'success',
  'No treatment needed': 'danger', 'Patient declined': 'danger', 'Clinic declined': 'danger', Discarded: 'danger', Referred: 'purple',
}

/** El cuadrado azul del ícono de un área (diente, superficie, arcada…). */
export const CuadradoArea = ({ children }: { children: ReactNode }) => <span className="flex size-[22px] shrink-0 items-center justify-center rounded-[4px] bg-dash-blue">{children}</span>

/** El área de tratamiento: el ícono de su tipo en el cuadrado azul (como el del diente), el tipo y su valor. */
export function FilaArea({ area }: { area: AreaTratamiento }) {
  return (
    <FilaDato
      icono={<CuadradoArea><IconoArea tipo={area.tipo} /></CuadradoArea>}
      rotulo={NOMBRE_AREA[area.tipo]}
    >
      {area.valor}
    </FilaDato>
  )
}
`})))()}export{n,i as r,r as t};