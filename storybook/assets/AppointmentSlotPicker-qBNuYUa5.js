import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { AlarmClock, GripVertical } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, inicialesDe } from '@/components/ui/avatar'
import { TARJETA_CON_BARRA } from '@/lib/estilos'

/* Figma 3862:224820 "appointment-item-2" — la columna de 190px que acompaña al
   modal de New Appointment. No es parte del modal: en el frame arranca en
   x=879 cuando el modal termina en 887, o sea que va pegada y hasta se monta
   8px encima. Los dos miden 813 de alto y empiezan en la misma y.

   El Figma rotula la tarde "13 PM, 14 PM…" (anomalía 27): no se replica, porque estas horas llegan a Start y End
   Time. Van 01 PM, 02 PM…, como el calendario grande (scheduling.md, 2026-11-12). */

/* 4430:61940 llega hasta las 19 y repite "19 PM" en las dos últimas filas.
   La etiqueta duplicada no se replica: en un selector real serían dos franjas
   con el mismo nombre. Queda anotada como anomalía 56. */
export const HORAS = [
  '08 AM', '09 AM', '10 AM', '11 AM', '12 PM', '01 PM',
  '02 PM', '03 PM', '04 PM', '05 PM', '06 PM', '07 PM',
]
/* "02 PM" -> 14: la hora del día de una franja. */
export const hora24 = (franja = '') => (parseInt(franja, 10) % 12) + (/PM/.test(franja) ? 12 : 0)

/* Bloque rojo del frame: 09 AM ocupado. */
const OCUPADA = '09 AM'

export function AppointmentSlotPicker({
  provider = 'Sarah Stone',
  especialidad = 'General dentistry',
  /* Sin fecha elegida todavía; el Figma traía "Sábado, 19 de febrero de 2022", en castellano (scheduling.md, 2026-11-12). */
  fecha = 'Select a date',
  paciente,
  seleccion,
  onPick,
  className,
}: {
  provider?: string
  especialidad?: string
  fecha?: string
  /** Nombre a mostrar en la card que se arrastra. */
  paciente?: string
  /** Hora elegida, en el mismo formato que HORAS. */
  seleccion?: string
  onPick: (hora: string) => void
  className?: string
}) {
  const [sobre, setSobre] = useState<string | null>(null)

  return (
    /* El alto y el ancho los pone quien lo usa: al costado del modal va
       pegado y a toda la altura; adentro, a lo ancho y con scroll. */
    <aside
      aria-label="Available times"
      className={cn(
        'motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)] flex flex-col overflow-hidden rounded-xl border border-line bg-surface',
        className,
      )}
    >
      <header className="shrink-0 border-b border-line px-3 py-3">
        <div className="flex items-center gap-2">
          <Avatar initials={inicialesDe(provider)} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[13px] font-bold text-ink">{provider}</span>
            <span className="block truncate text-[13px] font-bold text-ink">{especialidad}</span>
          </span>
        </div>
        <p className="mt-2 text-[11px] text-ink-muted">{fecha}</p>
        <p className="text-[11px] text-ink-muted">
          {seleccion ? 'Drag the card to move it' : 'Click on available time to schedule'}
        </p>
      </header>

      {/* Las franjas se reparten el alto del panel, como en el frame:
          813 - 85 de cabecera / 11 filas da ~70 cada una. */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {HORAS.map((h) => {
          const ocupada = h === OCUPADA
          const elegida = seleccion === h
          return (
            <div key={h} className="flex min-h-[54px] flex-1 border-b border-line-soft last:border-0">
              <span className="flex w-[50px] shrink-0 items-center pl-2 text-[11px] text-ink-muted">
                {h}
              </span>
              <button
                type="button"
                onClick={() => !ocupada && onPick(h)}
                disabled={ocupada}
                aria-label={ocupada ? \`\${h} unavailable\` : \`Schedule at \${h}\`}
                onDragOver={(e) => { if (!ocupada) { e.preventDefault(); setSobre(h) } }}
                onDragLeave={() => setSobre((s) => (s === h ? null : s))}
                onDrop={(e) => {
                  e.preventDefault()
                  setSobre(null)
                  if (!ocupada) onPick(h)
                }}
                className={cn(
                  'relative flex-1 border-l border-line-soft p-1 text-left transition-colors',
                  ocupada
                    ? 'cursor-not-allowed bg-dash-bad-bg'
                    : sobre === h
                      ? 'bg-info-strong-bg'
                      : elegida
                        ? 'bg-info-bg'
                        : 'bg-surface-subtle hover:bg-surface-muted',
                )}
              >
                {/* Media hora, para que la fila no quede como un bloque plano. */}
                <span className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-line-soft" />

                {ocupada && (
                  <span className={cn(TARJETA_CON_BARRA, 'absolute inset-y-1 left-1 flex items-center border-l-field-error bg-dash-bad-chip pr-2 pl-1.5')}>
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-field-error text-white">
                      <AlarmClock className="size-3" />
                    </span>
                  </span>
                )}

                {/* La franja elegida se arrastra a otra hora. */}
                {elegida && !ocupada && (
                  <span
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = 'move'
                      e.dataTransfer.setData('text/plain', h)
                    }}
                    className={cn(TARJETA_CON_BARRA, 'relative flex h-full cursor-grab items-center gap-1 border-l-dash-blue bg-brand-tint px-1.5 active:cursor-grabbing')}
                  >
                    <GripVertical className="text-dash-blue size-3 shrink-0" />
                    <span className="min-w-0 leading-tight">
                      <span className="text-dash-blue block truncate text-[10px] font-semibold">{h}</span>
                      <span className="block truncate text-[10px] text-ink">
                        {paciente?.trim() || 'New appointment'}
                      </span>
                    </span>
                  </span>
                )}
              </button>
            </div>
          )
        })}
      </div>
    </aside>
  )
}
`})))()}export{n,i as r,r as t};