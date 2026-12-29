import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef } from 'react'
import { useFocoEnPanel } from '@/lib/focoDeVuelta'
import { Pill, type PillTone } from '@/components/ui/pill'
import { createPortal } from 'react-dom'
import {
  ChevronDown, Play, AArrowUp, ClipboardList, Smartphone, Eye, FileCheck2, Calendar,
  IdCard, Weight,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { origenFicha, useAnclaje } from '@/lib/anclaje'
import { useSalida } from '@/lib/movimiento'
import { useMedia } from '@/lib/media'
import { ICONO_DATO, TARJETA_INTERNA, TABLA_MINI_ENCABEZADO, TABLA_MINI_FILA } from '@/lib/estilos'
import { Button, buttonClasses } from '@/components/ui/button'
import { BARRA_ARRIBA, BARRA_TONOS } from '@/components/scheduling/TarjetaTurno'
import { FICHA_TURNO, FichaCabecera, FichaFila } from '@/components/ui/ficha-turno'
import { PLANES, VISITAS } from '@/components/scheduling/NewAppointmentModal'

/* Figma 4430:57474 — rediseño del popup del paciente (357×488).
   Ya no es la tarjeta con barra azul y avatar montado: ahora es una card
   clara con el avatar y el botón verde "Start encounter" arriba, el plan de
   tratamiento en un panel celeste y las filas de datos abajo.

   Sigue sin ser un modal centrado: se ancla a la card que lo abrió, con
   volteo automático si no entra a la derecha.

   Textos tal cual el Figma, incluida la fecha en español. Excepciones pedidas por Julián: "Start encounter" con la u
   (2026-11-13), el motivo de la visita ("Rsn" se
   escribe completo) y Weight en vez del "Height" repetido (dashboard.md, 2026-11-06). */

type Fila = { icon: LucideIcon; label: string; value: string }

const FILAS_DOBLES: Fila[] = [
  { icon: Weight, label: 'Weight', value: '154 lb' },
  { icon: AArrowUp, label: 'Height', value: '5 ft 8 in' },
]
const FILAS: Fila[] = [
  { icon: Smartphone, label: 'Mobile number', value: '+1 (555) 123-4567' },
  { icon: Eye, label: 'Last visit date', value: '17 Marzo, 2024' },
  { icon: FileCheck2, label: 'Primary insurance plan', value: 'Osde' },
]

const W_MAX = 360

/* El color del estado del encounter, con los tonos de ui/pill. */
const TONO_ENCOUNTER: Record<string, PillTone> = { Planned: 'neutral', 'On hold': 'warning', Completed: 'success', Fulfilled: 'success' }

export function PatientDetailsPopover({
  name,
  initials,
  anchor,
  encounter = 'Planned',
  iniciar = true,
  motivo,
  visita,
  onClose,
}: {
  name: string
  initials: string
  /** Reason for visit del turno. */
  motivo?: string
  /** Id de la visita linkeada; sin ella, "No linked visit" como en red (CON-3602). */
  visita?: string
  /** Estado del encounter de la visita; null si todavía no hay (una cita Booked): sin pill. */
  encounter?: string | null
  /** Start Encounter sólo cuando el estado lo permite: encounter Planned (CON-4179). */
  iniciar?: boolean
  /** Rect de la card que lo abrió, en coordenadas de viewport. */
  anchor: DOMRect
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useFocoEnPanel(ref)
  /* Celular: hoja desde abajo, como el detalle del turno en Scheduling (dashboard.md, 2026-12-12). */
  const movil = useMedia('(max-width: 767px)')
  /* Escape y el clic afuera la ven volver hacia su card (o bajar, en hoja); los links que llevan a otra pantalla cierran de una. */
  const { saliendo, salir } = useSalida(onClose, movil ? 220 : undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && salir()
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) salir()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [salir])

  /* El panel se corre hacia arriba lo justo para entrar entero: antes, con la
     card abajo de todo, había que scrollear para leerlo. */
  const { left, top, ancho } = useAnclaje(ref, anchor, W_MAX)

  /* La misma ficha que el detalle de Scheduling (ui/ficha-turno): barra del color del encounter al costado, cabecera con
     la ficha y Clinical Mode como íconos, datos en filas y Start encounter abajo (README, "Ficha del turno"). */
  const tono = encounter ? TONO_ENCOUNTER[encounter] ?? 'info' : 'info'
  const v = VISITAS.find((x) => x.id === visita)
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-label={\`Details for \${name}\`}
      style={movil ? undefined : { left, top, width: ancho, ...origenFicha(anchor, left, top, ancho) }}
      className={cn(
        FICHA_TURNO, movil ? BARRA_ARRIBA[tono] : BARRA_TONOS[tono], 'outline-none',
        movil
          ? 'fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto rounded-b-none border-t-[3px] border-l-0 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgb(0_0_0/0.22)]'
          : 'absolute z-50',
        saliendo && 'pointer-events-none',
        movil
          ? saliendo ? 'motion-safe:animate-[sheet-out_var(--duracion-salida-lenta)_ease-in_forwards]' : 'motion-safe:animate-[sheet-in_var(--duracion-lenta)_var(--ease-fluido)]'
          : saliendo ? 'motion-safe:animate-[ficha-out_var(--duracion-salida-media)_ease-in_forwards]' : 'motion-safe:animate-[ficha-in_var(--duracion-lenta)_var(--ease-fluido)]',
      )}
    >
      {movil && <span className="mx-auto mt-2 block h-1 w-9 rounded-full bg-line" aria-hidden />}
      <FichaCabecera
        iniciales={initials}
        nombre={name}
        to="/patients/john-smith"
        onIr={onClose}
        estado={encounter && <Pill tone={tono} className="shrink-0">{encounter}</Pill>}
      />
      {/* Los accesos del Patient dashboard (PatientSidePanel): dos botones del mismo ancho, Clinical Mode con el ojo y el
          degradado de IA, para que se reconozcan (dashboard.md, 2026-12-02). */}
      <div className="grid grid-cols-2 gap-2 px-4 pb-3">
        <Link to="/patients/john-smith" onClick={onClose} aria-label={\`Open \${name}'s file\`} className={buttonClasses({ variant: 'secondary', className: 'w-full' })}>
          <IdCard className="size-3.5" /> Patient file
        </Link>
        <Link to="/patients/john-smith/clinical-mode" onClick={onClose} aria-label={\`Open Clinical Mode for \${name}\`} className={buttonClasses({ variant: 'tonal', className: 'degradado-ia w-full' })}>
          <Eye className="size-3.5" /> Clinical Mode
        </Link>
      </div>

      <div className="desplegar flex max-h-[min(70vh,560px)] flex-col gap-3 overflow-y-auto px-4 pb-4">
        <div className={cn(TARJETA_INTERNA, 'overflow-hidden')}>
          {/* El motivo envuelve en vez de cortarse: con "Reason" escrito completo
              no entra en una línea, y truncarlo era justo lo que había que
              arreglar acá. */}
          <div className="flex items-start gap-2 border-b border-surface-muted px-3 py-2.5">
            <ClipboardList className={cn('mt-[3px]', ICONO_DATO)} />
            <span className="shrink-0 text-[13px] text-ink-muted">Reason for visit</span>
            <span className="ml-auto min-w-0 text-right text-[13px] leading-[1.4] text-ink">
              {motivo}
            </span>
          </div>

          {v ? (
            <div className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-bold text-ink">{v.name}</span>
                <span className="shrink-0 text-[11px] text-ink-muted">
                  {v.procedimientos.length} Procedures
                </span>
              </div>
              <p className="mt-0.5 text-[13px] text-ink">{PLANES[0]!.therapy}</p>

              {/* Misma tabla que Insurance y Documents, con scroll: ningún "+N" que no lleve a nada. */}
              <div className="mt-2 overflow-hidden rounded-lg border border-line-row">
                <div className={TABLA_MINI_ENCABEZADO}>
                  <span className="w-[52px] shrink-0">Code</span>
                  <span className="min-w-0 flex-1">Procedure</span>
                </div>
                <div tabIndex={0} role="group" aria-label="Procedures" className="max-h-[132px] overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-blue">
                  {v.procedimientos.map((p, i) => {
                    const [code, ...resto] = p.split(' – ')
                    return (
                      <div key={\`\${p}-\${i}\`} className={TABLA_MINI_FILA}>
                        <span className="text-dash-blue w-[52px] shrink-0 font-medium">{code}</span>
                        <span className="min-w-0 flex-1 truncate text-ink-medium">{resto.join(' – ')}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <p className="mt-2 text-right text-[13px] font-semibold text-ink">Total: {v.total}</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-2.5">
              <Calendar className={ICONO_DATO} />
              <span className="text-[13px] text-ink-muted">No linked visit</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2.5">
          {[...FILAS_DOBLES, ...FILAS].map((f) => (
            <FichaFila key={f.label} icono={f.icon} valor={f.value}>{f.label}</FichaFila>
          ))}
        </div>

        {/* Start encounter sólo con el encounter Planned (CON-4179); abajo y a lo ancho, como Check in en Scheduling. */}
        {iniciar && (
          <Button variant="success" className="anillo w-full">
            <Play /> Start encounter <ChevronDown />
          </Button>
        )}
      </div>
    </div>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};