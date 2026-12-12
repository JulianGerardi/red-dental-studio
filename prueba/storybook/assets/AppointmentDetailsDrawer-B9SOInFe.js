import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { useFocoEnPanel } from '@/lib/focoDeVuelta'
import { useEffect, useId, useRef, useState } from 'react'
import { BOTON_BORRAR, CAJA_ICONO, ICONO_DATO, TARJETA_INTERNA } from '@/lib/estilos'
import { createPortal } from 'react-dom'
import { slug } from '@/data/patientsStore'
import {
  Clock, User, DoorOpen, ClipboardList, Activity, Trash2, Pencil, CalendarCheck, ChevronRight,
} from 'lucide-react'
import { BLOCK_STYLE, FECHA_ANCLA, esEditable, esEliminable, fmtExacta, type ApptState } from './calendar-data'
import { AccionDelTurno, tieneAccion, type Destino } from './AccionDelTurno'
import { origenFicha, useAnclaje } from '@/lib/anclaje'
import { useSalida } from '@/lib/movimiento'
import { useEsChico } from '@/lib/media'
import { aviso } from '@/components/ui/toaster'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { FICHA_ACCION, FICHA_TURNO, FichaCabecera, FichaFila } from '@/components/ui/ficha-turno'
import { Pill } from '@/components/ui/pill'

/* Figma 3856:214039 "Appointment Details Drawer".

   Quinta propuesta. Las cuatro anteriores compartían el mismo vicio: pares
   etiqueta/valor con micro-título en mayúsculas, o sea el volcado del
   formulario. Se lee lento y se parece a cualquier ficha.

   Acá el contenido manda sobre la forma:

   - **Inicio y fin, al tamaño del resto.** La hora y la fecha salen del turno
     que se clickeó —el mismo rótulo que muestra el bloque en la grilla—, no
     de un texto fijo.
   - **Filas con ícono en vez de etiqueta.** Un consultorio, un profesional y
     un motivo se reconocen por el ícono; el rótulo en mayúsculas sobraba.
   - **La card sigue siendo el bloque del calendario**: mismo acento arriba y
     mismo tinte de estado, así se ve de dónde salió.

   Abajo de \`sm\` deja de ser popover y pasa a ser hoja inferior a todo el
   ancho: a 390px la versión apaisada dejaba columnas de 103px y cortaba
   "Reaseon for the visit" en "Consult...". */

const W = 336

/* CON-2990: por qué no se puede borrar un turno que ya no está en un estado temprano. */
const BLOQUEO_BORRAR = 'Only Proposed or Waiting list appointments can be deleted.'
const BLOQUEO_EDITAR = 'Fulfilled, No-show and Cancelled appointments cannot be edited.'

/* El detalle es de lectura: el turno se cambia desde "Edit appointment", no
   con lápices sueltos por fila. */

/* 2.4 h -> "2 hr 24 min". Las duraciones salen de la altura del bloque en el
   Figma, así que caen en fracciones raras; se muestran como son. */
function duracionLegible(horas: number) {
  const total = Math.round(horas * 60)
  const h = Math.floor(total / 60)
  const m = total % 60
  if (!h) return \`\${m} min\`
  return m ? \`\${h} hr \${m} min\` : \`\${h} hr\`
}

export function AppointmentDetailsDrawer({
  patient,
  estado = 'Booked',
  inicio,
  duracion,
  fecha,
  provider,
  room,
  reason,
  anchor,
  onClose,
  onDelete,
  onEdit,
  onEstado,
  visita,
  onVisita,
}: {
  patient: string
  estado?: ApptState
  /** Hora decimal de inicio (8.25 = 08:15 AM); el fin sale de sumarle la duración. */
  inicio: number
  duracion: number
  fecha: Date
  provider: string
  room: string
  reason: string
  anchor: DOMRect
  onClose: () => void
  /** Borra el turno, ya confirmado. Sin esto el detalle no muestra Delete. */
  onDelete?: () => void
  /** Abre Edit Appointment con el turno cargado. Sin esto el detalle no muestra el lápiz. */
  onEdit?: () => void
  /** El paso que sigue del botón partido (Booked, Check in, Cancel, No-show, Waiting list), ya confirmado. */
  onEstado?: (destino: Destino, motivo?: string) => void
  /** La visita del plan linkeada al turno (CON-3698): sin esto no hay bloque. */
  visita?: { nombre: string; caso: string; procedimientos: number }
  /** Abre Edit Appointment en la pestaña Treatment plan. */
  onVisita?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useFocoEnPanel(ref)
  const chico = useEsChico()
  /* Escape y el clic afuera la ven volver hacia su bloque (o bajar, en hoja); borrar y editar cierran de una. */
  const { saliendo, salir } = useSalida(onClose, chico ? 220 : 160)
  const { left, top, ancho } = useAnclaje(ref, anchor, W)
  const [confirmando, setConfirmando] = useState(false)
  /* El menú de la ⌄ y sus preguntas viven fuera de la card: mientras están abiertos, Escape y el clic son de ellos. */
  const [ocupado, setOcupado] = useState({ menu: false, dialogo: false })
  const tapado = confirmando || ocupado.menu || ocupado.dialogo
  const idBloqueo = useId()
  const eliminable = esEliminable(estado)
  const editable = esEditable(estado)

  useEffect(() => {
    /* Con la pregunta de borrar abierta, Escape y el click afuera son de la pregunta. */
    if (tapado) return

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && salir()
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) salir()
    }
    /* La posición se calcula una vez contra el bloque que la abrió. Si la
       ventana cambia de ancho —rotar el teléfono, mover el borde— esas
       coordenadas ya no valen y la card queda flotando en cualquier lado:
       se cierra. Sólo el ancho, porque en mobile la barra del navegador
       dispara \`resize\` con cada scroll y cerraría sola. */
    let ancho = window.innerWidth
    const onResize = () => {
      if (window.innerWidth !== ancho) {
        ancho = window.innerWidth
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('resize', onResize)
    }
  }, [onClose, salir, tapado])

  const initials = patient.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  const s = BLOCK_STYLE[estado] ?? BLOCK_STYLE.Booked
  const fin = Math.round((inicio + duracion) * 60) / 60
  const accion = tieneAccion(estado)
  /* "Hoy" en la agenda es FECHA_ANCLA, a la hora del reloj: con eso se sabe si el turno ya arrancó (Cancel, como en red). */
  const ahora = new Date(FECHA_ANCLA); ahora.setHours(new Date().getHours(), new Date().getMinutes())
  const comienzo = new Date(fecha); comienzo.setHours(0, Math.round(inicio * 60))
  const empezado = comienzo <= ahora
  const rotuloFecha = fecha.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  const cuerpo = (
    <div
      ref={ref}
      role="dialog"
      aria-label={\`Appointment details for \${patient}\`}
      /* La barra lleva el color del estado (ui/ficha-turno): al costado en la ficha, arriba en la hoja del celular
         (scheduling.md, 2026-12-04). Las coordenadas sólo existen anclada a su bloque. */
      style={chico ? { borderTopColor: s.bar } : { left, top, width: ancho, borderLeftColor: s.bar, ...origenFicha(anchor, left, top, ancho) }}
      className={cn(
        FICHA_TURNO, 'outline-none',
        chico
          ? 'fixed inset-x-0 bottom-0 z-50 rounded-b-none border-t-[3px] border-l-0 shadow-[0_-8px_28px_rgb(0_0_0/0.22)]'
          : 'absolute z-50',
        saliendo && 'pointer-events-none',
        chico
          ? saliendo ? 'motion-safe:animate-[sheet-out_var(--duracion-salida-lenta)_ease-in_forwards]' : 'motion-safe:animate-[sheet-in_var(--duracion-lenta)_var(--ease-fluido)]'
          : saliendo ? 'motion-safe:animate-[ficha-out_var(--duracion-salida-media)_ease-in_forwards]' : 'motion-safe:animate-[ficha-in_var(--duracion-lenta)_var(--ease-fluido)]',
      )}
    >
      {chico && (
        <span className="mx-auto mt-2 block h-1 w-9 rounded-full bg-line" aria-hidden />
      )}

      <FichaCabecera
        iniciales={initials}
        nombre={patient}
        to={\`/patients/\${slug(patient)}\`}
        detalle="33 yrs · ID 4471"
        estado={<Pill className="shrink-0" style={{ backgroundColor: s.bg, borderColor: s.fg, color: s.fg }}>{estado}</Pill>}
        acciones={onEdit && (
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label="Edit appointment"
                    aria-disabled={!editable || undefined}
                    onClick={() => (editable ? onEdit() : aviso.info(BLOQUEO_EDITAR))}
                    className={cn(FICHA_ACCION, !editable && 'cursor-not-allowed text-ink-muted hover:bg-transparent')}
                  >
                    <Pencil className="size-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="max-w-[240px] bg-tooltip leading-snug text-white">{editable ? 'Edit appointment' : BLOQUEO_EDITAR}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
        )}
      />
      <div className="desplegar flex flex-col gap-3 px-4 pb-4">
        {/* Inicio y fin al tamaño de las filas, con la duración al costado y la
            fecha abajo: ver "Detalle del turno: inicio y fin" en scheduling.md. */}
        <div className="flex items-start gap-2.5 rounded-lg bg-surface-muted px-3 py-2">
          <Clock className={\`mt-0.5 \${ICONO_DATO}\`} />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline justify-between gap-x-2">
              <span className="text-[13px] font-semibold whitespace-nowrap text-ink">
                <span className="sr-only">From </span>
                {fmtExacta(inicio)}
                <span aria-hidden> – </span>
                <span className="sr-only"> to </span>
                {fmtExacta(fin)}
              </span>
              <span className="text-[11px] whitespace-nowrap text-ink-medium">{duracionLegible(duracion)}</span>
            </span>
            <span className="mt-0.5 block text-[11px] text-ink-medium">
              {rotuloFecha}
            </span>
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          <FichaFila icono={User}>{provider}</FichaFila>
          <FichaFila icono={DoorOpen}>{room}</FichaFila>
          <FichaFila icono={ClipboardList}>{reason}</FichaFila>
          <FichaFila icono={Activity}>Encounter open</FichaFila>
        </div>

        {/* La visita linkeada, como en red, y como botón al Edit en Treatment plan (scheduling.md, 2026-12-09). */}
        {visita && (
          <button
            type="button"
            aria-disabled={!editable || undefined}
            aria-label={\`\${visita.nombre}, \${visita.caso}, \${visita.procedimientos} \${visita.procedimientos === 1 ? 'procedure' : 'procedures'}. \${editable ? 'Edit linked visit' : BLOQUEO_EDITAR}\`}
            onClick={() => (editable ? onVisita?.() : aviso.info(BLOQUEO_EDITAR))}
            className={cn(
              TARJETA_INTERNA,
              'flex w-full items-center gap-3 px-3 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue',
              editable ? 'anillo [--anillo:var(--color-dash-blue)] transition-[outline-color,outline-offset]' : 'cursor-not-allowed',
            )}
          >
            {/* Card interna con caja de ícono, como un documento linkeado; el conteo en gris, como en la ficha del Dashboard (scheduling.md, 2026-12-09). */}
            <span aria-hidden className={cn(CAJA_ICONO, 'size-8')}><CalendarCheck className="size-4" /></span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-ink">{visita.nombre}</span>
                <span className="shrink-0 text-[11px] text-ink-muted">
                  {visita.procedimientos} {visita.procedimientos === 1 ? 'procedure' : 'procedures'}
                </span>
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-ink-medium">{visita.caso}</span>
            </span>
            {editable && <ChevronRight className="size-4 shrink-0 text-ink-muted" aria-hidden />}
          </button>
        )}

        <Alert tone="warning" title="Guarantor not assigned" />

        {(onDelete || (onEstado && accion)) && (
        <div className={onDelete && onEstado && accion ? 'grid grid-cols-2 gap-2' : 'grid'}>
          {/* Delete (CON-2990): sólo Proposed; en el resto se ve apagado y dice por qué. Los dos botones, del mismo ancho. */}
          {onDelete && (eliminable ? (
            <Button variant="secondary" className={BOTON_BORRAR} onClick={() => setConfirmando(true)}>
              <Trash2 /> Delete
            </Button>
          ) : (
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    aria-disabled
                    aria-describedby={idBloqueo}
                    className="cursor-not-allowed opacity-40 hover:bg-surface active:bg-surface"
                    onClick={() => aviso.info(BLOQUEO_BORRAR)}
                  >
                    <Trash2 /> Delete
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="max-w-[240px] bg-tooltip leading-snug text-white">{BLOQUEO_BORRAR}</TooltipContent>
              </Tooltip>
              <span id={idBloqueo} className="sr-only">{BLOQUEO_BORRAR}</span>
            </TooltipProvider>
          ))}
          {onEstado && accion && (
            <AccionDelTurno
              estado={estado}
              paciente={patient}
              hora={fmtExacta(inicio)}
              empezado={empezado}
              onCambiar={onEstado}
              onMenu={(menu) => setOcupado((o) => ({ ...o, menu }))}
              onDialogo={(dialogo) => setOcupado((o) => ({ ...o, dialogo }))}
            />
          )}
        </div>
        )}
      </div>
    </div>
  )

  return createPortal(
    <>
      {/* En hoja inferior hace falta el velo: la card ya no está pegada a su
          bloque, así que el usuario necesita ver qué queda atrás y poder salir
          tocando afuera. */}
      {chico && <div className={cn('fixed inset-0 z-40 bg-black/30 transition-opacity duration-(--duracion-salida-lenta)', saliendo && 'opacity-0')} aria-hidden onClick={salir} />}
      {cuerpo}
      {confirmando && (
        <ConfirmDialog
          title="Delete appointment"
          icon="delete"
          confirmLabel="Delete"
          tone="danger"
          /* Un tick después: el mismo Escape o click que cierra la pregunta no tiene que cerrar el detalle. */
          onCancel={() => setTimeout(() => setConfirmando(false))}
          onConfirm={() => { setConfirmando(false); onDelete?.() }}
        >
          Are you sure you want to delete {patient}'s appointment on {rotuloFecha}, {fmtExacta(inicio)} – {fmtExacta(fin)}?
          This action cannot be undone.
        </ConfirmDialog>
      )}
    </>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};