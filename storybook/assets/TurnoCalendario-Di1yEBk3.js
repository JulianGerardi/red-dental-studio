import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { BLOCK_STYLE, fmtExacta, type EventoConFecha } from './calendar-data'
import { TARJETA_CON_BARRA } from '@/lib/estilos'

/* Un turno en el calendario. Ver Components / Text and data display / Appointment cards.

   Por qué así:
   - Fondo suave y barra de 3px a la izquierda, los dos del color del estado:
     el color dice el estado sin leer, y la barra lo sostiene aunque el turno
     sea corto y el fondo casi no se vea.
   - La hora va en el color del estado y el nombre en negro: en una agenda se
     busca por hora y se confirma por nombre.
   - Tres formas del mismo turno: bloque en Day y Week (el alto es la
     duración), chip de un renglón en Month y fila en la lista del día del
     celular, donde el estado va escrito porque no hay leyenda al lado.
   - Se agarra con la mano para reprogramarlo; un click abre el detalle. */
export type FormaTurno = 'bloque' | 'chip' | 'fila'

/* Turnos recién creados, movidos o editados: al aparecer en su lugar se asientan con un pulso (README, movimiento). */
const RECIEN = new WeakSet<object>()
export const marcarRecien = <T extends object>(ev: T) => { RECIEN.add(ev); return ev }

const FORMA: Record<FormaTurno, string> = {
  bloque: 'flex cursor-grab flex-col justify-start overflow-hidden px-1.5 py-1 transition-[filter] hover:brightness-[0.97] active:cursor-grabbing',
  chip: 'flex cursor-grab items-start gap-1.5 overflow-hidden px-1.5 py-1 transition-[filter] hover:brightness-[0.97] active:cursor-grabbing',
  fila: 'flex items-center gap-2 px-2.5 py-2',
}

export function TurnoCalendario({
  evento, forma, seleccionado, className, style, ...props
}: {
  evento: Pick<EventoConFecha, 'start' | 'patient' | 'state'> & Partial<Pick<EventoConFecha, 'provider' | 'room'>>
  forma: FormaTurno
  /** Con su detalle abierto: pleno en el color de texto de su estado, con letra blanca, como Google Calendar. El celeste de
      "Seleccionado" no se distingue del fondo de Booked (scheduling.md, 2026-12-04). */
  seleccionado?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const s = BLOCK_STYLE[evento.state]
  const fg = seleccionado ? '#fff' : s.fg
  const nombre = seleccionado ? 'text-white' : 'text-ink'
  /* Sobre el fondo teñido del estado, el texto secundario va en ink-medium (accesibilidad.md, 14). */
  const gris = seleccionado ? 'text-white/70' : 'text-ink-medium'
  const dato = cn('hidden truncate text-[10px] leading-[13px]', gris)
  /* Con el dedo no hay tooltip: en un turno angosto el nombre va entero en dos renglones y el provider, que no entra, se va (scheduling.md, 2026-12-11). */
  const nombreBloque = 'pointer-coarse:[@container(min-width:40px)_and_(max-width:76px)_and_(min-height:38px)]:line-clamp-2 pointer-coarse:[@container(min-width:40px)_and_(max-width:76px)_and_(min-height:38px)]:whitespace-normal pointer-coarse:[@container(min-width:40px)_and_(max-width:76px)_and_(min-height:38px)]:[overflow-wrap:anywhere]'
  const nombreChip = 'pointer-coarse:@max-[90px]:line-clamp-2 pointer-coarse:@max-[90px]:whitespace-normal pointer-coarse:@max-[90px]:[overflow-wrap:anywhere]'
  return (
    <button
      type="button"
      data-recien={RECIEN.has(evento) || undefined}
      onAnimationEnd={(e) => { if (e.target === e.currentTarget) { RECIEN.delete(evento); e.currentTarget.removeAttribute('data-recien') } }}
      {...props}
      aria-current={seleccionado || undefined}
      className={cn(TARJETA_CON_BARRA, 'text-left', FORMA[forma], forma === 'bloque' && '[container-type:size]', forma === 'chip' && '@container', seleccionado && 'z-10 shadow-md', className)}
      style={{ backgroundColor: seleccionado ? s.fg : s.bg, borderLeftColor: s.bar, ...style }}
    >
      {forma === 'bloque' && (
        <>
          {/* Angosto, la hora va sin AM/PM; en la semana del celular sólo el nombre, partido en renglones (scheduling.md, 2026-12-04). */}
          <span className="hidden truncate text-[10px] leading-[13px] font-medium @min-[32px]:block" style={{ color: fg }}>
            {fmtExacta(evento.start).slice(0, 5)}<span className="hidden @min-[48px]:inline">{fmtExacta(evento.start).slice(5)}</span>
          </span>
          <span className={cn('block truncate text-[11px] leading-[13px] @max-[32px]:text-[10px] @max-[32px]:leading-tight @max-[32px]:whitespace-normal @max-[32px]:[overflow-wrap:anywhere]', nombreBloque, nombre)}>{evento.patient}</span>
          {/* Renglones de 13 px: en 45 min (los de una agenda llena) entra el provider; en 1 h, también el room (scheduling.md, 2026-12-07). */}
          {evento.provider && <span className={cn(dato, '[@container(min-height:38px)_and_(min-width:40px)]:block pointer-coarse:@max-[76px]:hidden!')}>{evento.provider}</span>}
          {evento.room && <span className={cn(dato, '[@container(min-height:51px)_and_(min-width:40px)]:block')}>{evento.room}</span>}
        </>
      )}
      {forma === 'chip' && (
        <>
          <span className="shrink-0 text-[10px] font-medium" style={{ color: fg }}>{fmtExacta(evento.start).slice(0, 5)}</span>
          {/* El provider debajo del nombre, como en Day y Week (scheduling.md, 2026-12-07). */}
          <span className="flex min-w-0 flex-1 flex-col">
            <span className={cn('truncate text-[10px]', nombreChip, nombre)}>{evento.patient}</span>
            {evento.provider && <span className={cn('truncate text-[10px] pointer-coarse:@max-[90px]:hidden', gris)}>{evento.provider}</span>}
          </span>
        </>
      )}
      {forma === 'fila' && (
        <>
          <span className="shrink-0 text-[11px] font-semibold" style={{ color: fg }}>{fmtExacta(evento.start)}</span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className={cn('truncate text-[13px]', nombre)}>{evento.patient}</span>
            {evento.provider && <span className={cn('truncate text-[11px]', gris)}>{evento.provider}</span>}
          </span>
          <span className="shrink-0 text-[11px]" style={{ color: fg }}>{evento.state}</span>
        </>
      )}
    </button>
  )
}
`})))()}export{n,i as r,r as t};