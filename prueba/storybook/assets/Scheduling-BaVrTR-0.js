import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Tabs } from '@/components/ui/tabs'
import { useState } from 'react'
import { Plus, CalendarCheck, Inbox } from 'lucide-react'
import { AppointmentDetailsDrawer } from '@/components/scheduling/AppointmentDetailsDrawer'
import { ViewMenu, VISTA_INICIAL, type VistaCalendario } from '@/components/scheduling/ViewFiltersPanel'
import { NewAppointmentModal, PLANES, VISITAS, type DatosTurno, type Pestana } from '@/components/scheduling/NewAppointmentModal'
import { formatDMY } from '@/components/ui/date-picker'
import {
  SOLICITUDES, datosDeSolicitud, fechaLegible, type Solicitud,
} from '@/components/scheduling/requests-data'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { PageTitle } from '@/components/ui/page-title'
import { DateNav, type PeriodoFecha } from '@/components/ui/date-nav'
import {
  EVENTOS_INICIALES, EVENTOS_DE_CARGA, FECHA_ANCLA, BLOCK_STYLE,
  type EventoConFecha, type ApptState,
  fmtExacta,
} from '@/components/scheduling/calendar-data'
import { HORAS, hora24 } from '@/components/scheduling/AppointmentSlotPicker'
import {
  VistaDia, VistaSemana, VistaMes, type Vista,
} from '@/components/scheduling/CalendarViews'
import { StatusLegend } from '@/components/scheduling/StatusLegend'
import { EmptyState } from '@/components/ui/empty-state'
import { CONTENEDOR_PAGINA } from '@/lib/estilos'
import { Button } from '@/components/ui/button'
import { TarjetaTurno } from '@/components/scheduling/TarjetaTurno'
import type { Destino } from '@/components/scheduling/AccionDelTurno'
import { marcarRecien } from '@/components/scheduling/TurnoCalendario'
import { useFabDePagina } from '@/components/help/HelpProvider'
import { useCarga, type Carga } from '@/data/cargaMaxima'
import { useMedia } from '@/lib/media'


/* Interruptor de lo que está en el tablero pero todavía no se usa. En false
   el markup existe y no se renderiza; se prende cuando se defina el alcance. */
const PENDIENTES = false

/* Cuánto mueven las flechas de la fecha en cada vista. */
const PERIODO: Record<Vista, PeriodoFecha> = { Day: 'day', Week: 'week', Month: 'month' }

/* La visita linkeada de un turno, con lo que muestra el detalle (CON-3698): nombre, caso del plan y procedimientos. */
const visitaDe = (id?: string) => {
  const v = VISITAS.find((x) => x.id === id)
  return v && { nombre: v.name, caso: PLANES[0]!.therapy, procedimientos: v.procedimientos.length }
}
const agendaDe = (c: Carga) => (c === 'normal' ? EVENTOS_INICIALES : EVENTOS_DE_CARGA[c])

export default function Scheduling() {
  /* En celular la vista semanal obliga a scrollear de costado para ver un
     día: arranca en Day, como Google Calendar. */
  const [view, setView] = useState<Vista>(
    () => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'Day' : 'Week'),
  )
  const [fecha, setFecha] = useState(FECHA_ANCLA)
  const celular = useMedia('(max-width: 767px)')
  const [reqTab, setReqTab] = useState<'ASAP' | 'Waiting list'>('ASAP')
  /* Arranca cerrado: el panel de solicitudes es el estado desplegado del FAB
     y aparecía solo al entrar a Scheduling. */
  const [reqOpen, setReqOpen] = useState(false)
  /* El FAB de solicitudes ocupa la esquina: Confibot se apila arriba (help.md). */
  useFabDePagina()
  /* El detalle se queda con el turno entero: la hora y la fecha que muestra
     tienen que ser las del bloque que se clickeó, no un texto fijo. */
  const [detail, setDetail] = useState<{ ev: EventoConFecha; rect: DOMRect } | null>(null)
  const abrirDetalle = (e: EventoConFecha, el: HTMLElement | DOMRect) =>
    setDetail({ ev: e, rect: el instanceof DOMRect ? el : el.getBoundingClientRect() })
  const [panel, setPanel] = useState<'new' | null>(null)
  /* Lo que se guardó en View: el panel arranca de acá y Cancel lo deja como estaba. */
  const [vista, setVista] = useState<VistaCalendario>(VISTA_INICIAL)
  /* Las solicitudes son estado: se agendan o se caen, y en los dos casos
     desaparecen de la lista. */
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>(SOLICITUDES)
  const [agendando, setAgendando] = useState<Solicitud | null>(null)
  /* Edit appointment desde el detalle: el turno y lo que el drawer recibe cargado. */
  const [editando, setEditando] = useState<{ ev: EventoConFecha; datos: DatosTurno; pestana?: Pestana } | null>(null)

  /* Los turnos se pueden arrastrar a otro día y hora. El Figma no lo muestra
     —es un frame estático— pero es lo que se espera de un calendario. */
  const carga = useCarga()
  const [eventos, setEventos] = useState<EventoConFecha[]>(() => agendaDe(carga))
  /* Cada clínica de Location trae su agenda (figma/README.md, "Carga por clínica"). */
  const [cargaAntes, setCargaAntes] = useState(carga)
  if (carga !== cargaAntes) { setCargaAntes(carga); setEventos(agendaDe(carga)) }

  const mover = (i: number, nueva: Date, start?: number) => {
    setEventos((prev) =>
      prev.map((ev, j) => {
        if (j !== i) return ev
        const tope = 18 - ev.duration
        const hora = start === undefined ? ev.start : Math.min(Math.max(start, 8), tope)
        aviso.ok(
          \`\${ev.patient} moved to \${nueva.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, \${fmtExacta(hora)}.\`,
        )
        return marcarRecien({ ...ev, fecha: nueva, start: hora })
      }),
    )
  }

  const visibles = solicitudes.filter((s) => s.tipo === reqTab)

  const cancelarSolicitud = (s: Solicitud) => {
    const indice = solicitudes.findIndex((x) => x.id === s.id)
    setSolicitudes((prev) => prev.filter((x) => x.id !== s.id))
    aviso.warn(\`Request for \${s.patient} was cancelled.\`, {
      label: 'Undo',
      onClick: () => setSolicitudes((prev) => [...prev.slice(0, indice), s, ...prev.slice(indice)]),
    })
  }

  /* Datos crudos del modal -> turno de la grilla. Compartido por "agendar una
     solicitud" y por "New appointment" suelto: los dos arman el mismo tipo de
     evento, sólo cambia qué pasa con la solicitud de origen (si hay una). */
  type DatosGuardado = { patient: string; date: string; start: string; end: string; status: string; primary?: string; operatory?: string; reason?: string }
  const construirEvento = (d: DatosGuardado): EventoConFecha => {
    const [dd, mm, yyyy] = d.date.split('-').map(Number)
    const dia = new Date(yyyy, mm - 1, dd)
    const desde = HORAS.indexOf(d.start)
    const hasta = HORAS.indexOf(d.end)
    const inicio = desde >= 0 ? hora24(d.start) : 9
    const duracion = desde >= 0 && hasta > desde ? hasta - desde : 1
    const estado = (d.status in BLOCK_STYLE ? d.status : 'Booked') as ApptState
    return {
      start: inicio, duration: duracion, patient: d.patient, state: estado, fecha: dia,
      provider: d.primary || 'Unassigned', room: d.operatory || 'Unassigned', reason: d.reason || 'Appointment',
    }
  }

  /* Agendar una solicitud la saca de la lista y la pone en la grilla. El turno
     puede caer en otro día que el que se está mirando: el sistema no cambia de
     pantalla solo, lo ofrece en el toast. */
  const agendarSolicitud = (s: Solicitud, d: DatosGuardado) => {
    const nuevo = marcarRecien(construirEvento(d))
    setEventos((prev) => [...prev, nuevo])
    setSolicitudes((prev) => prev.filter((x) => x.id !== s.id))
    const rotulo = nuevo.fecha.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    aviso.ok(\`\${d.patient} scheduled for \${rotulo} at \${d.start}.\`, {
      label: \`Go to \${rotulo}\`,
      onClick: () => { setFecha(nuevo.fecha); setView('Day') },
    })
    return true
  }

  /* "New appointment" suelto -sin solicitud de origen-: mismo armado de
     evento, sin nada que sacar de la lista de espera. Antes no pasaba
     \`onGuardar\` acá y el modal sólo mostraba un toast sin tocar la grilla. */
  const crearTurno = (d: DatosGuardado) => {
    setEventos((prev) => [...prev, marcarRecien(construirEvento(d))])
    return false
  }

  /* Turno de la grilla -> datos del drawer. El drawer va de hora en hora: 08:15 se muestra como 08 AM. */
  const datosDeEvento = (ev: EventoConFecha): DatosTurno => {
    const i = HORAS.findIndex((h) => hora24(h) === Math.floor(ev.start))
    const desde = HORAS[i] ?? ''
    const hasta = i < 0 ? '' : HORAS[Math.min(i + Math.max(1, Math.round(ev.duration)), HORAS.length - 1)]
    return {
      patient: ev.patient, primary: ev.provider, operatory: ev.room, reason: ev.reason, status: ev.state,
      date: formatDMY(ev.fecha), start: desde, end: hasta,
    }
  }
  const abrirEdicion = (ev: EventoConFecha, pestana?: Pestana) => {
    setDetail(null)
    setEditando({ ev, datos: datosDeEvento(ev), pestana })
  }
  /* Guardar la edición (CON-3249): el turno se actualiza en su lugar. Si no se tocaron las horas, conserva las exactas
     (08:15 no pasa a 08:00 por guardar otro dato). */
  const guardarEdicion = (ev: EventoConFecha, inicial: DatosTurno, d: DatosGuardado) => {
    const nuevo = { ...construirEvento(d), visita: ev.visita }
    const mismasHoras = d.start === inicial.start && d.end === inicial.end
    const actualizado = marcarRecien(mismasHoras ? { ...nuevo, start: ev.start, duration: ev.duration } : nuevo)
    setEventos((prev) => prev.map((e) => (e === ev ? actualizado : e)))
    const rotulo = actualizado.fecha.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    aviso.ok(\`Appointment for \${d.patient} updated: \${rotulo}, \${fmtExacta(actualizado.start)}.\`)
    return true
  }

  /* El botón partido del detalle (scheduling.md, "Check in como en red"): el turno cambia de estado y el detalle queda
     abierto con la acción que sigue. Waiting list lo saca de la grilla y lo suma a la lista de espera del panel. */
  const cambiarEstado = (ev: EventoConFecha, destino: Destino, motivo?: string) => {
    if (destino === 'Waiting list') {
      const d = datosDeEvento(ev)
      setEventos((prev) => prev.filter((e) => e !== ev))
      setSolicitudes((prev) => [...prev, {
        id: \`espera-\${Date.now()}\`, tipo: 'Waiting list', patient: ev.patient, reason: ev.reason, date: d.date ?? '', start: d.start ?? '',
        end: d.end ?? '', location: 'Los Angeles - 789 N Sunrise Street', provider: ev.provider, operatory: ev.room, espera: 'Waiting 0 days',
      }])
      setDetail(null)
      aviso.ok(\`\${ev.patient} was moved to the waiting list.\`)
      return
    }
    const nuevo = marcarRecien({ ...ev, state: destino })
    setEventos((prev) => prev.map((e) => (e === ev ? nuevo : e)))
    setDetail((d) => (d && d.ev === ev ? { ...d, ev: nuevo } : d))
    /* Los mismos avisos que el Dashboard. */
    aviso.ok(destino === 'Cancelled' ? \`The appointment status has been updated to Canceled.\${motivo ? \` Reason: \${motivo}.\` : ''}\`
      : destino === 'No-show' ? 'The appointment status has been updated to No show.'
      : destino === 'Check-in' ? \`\${ev.patient} has been checked in.\`
      : \`The appointment status has been updated to \${destino}.\`)
  }

  /* Delete (CON-2990): el turno sale de la grilla; la pregunta la hace el detalle. */
  const borrarTurno = (ev: EventoConFecha) => {
    setEventos((prev) => prev.filter((e) => e !== ev))
    setDetail(null)
    aviso.ok(\`\${ev.patient}'s appointment was deleted.\`)
  }


  return (
    <div className={CONTENEDOR_PAGINA}>
      {/* Al lado del título, sólo las acciones; la vista y los filtros van con la fecha (scheduling.md, 2026-11-20). */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <PageTitle>Scheduling</PageTitle>
        <div className="flex flex-wrap items-center gap-2">
          {/* Event y Register appointment quedan fuera de la barra hasta que se
              defina qué hacen. No se borran: el markup sigue acá detrás de
              PENDIENTES, así volver a mostrarlos es cambiar una constante y no
              rehacer los botones. Event nunca tuvo destino en el Figma;
              Register appointment abría el mismo modal que New appointment. */}
          {PENDIENTES && (
            <>
              <Button size="md" onClick={() => aviso.info('Event scheduling is not available in this release.')}>Event</Button>
              <Button size="md" onClick={() => setPanel('new')}>
                <Plus /> Register appointment
              </Button>
            </>
          )}
          <Button size="md" onClick={() => setPanel('new')} data-tour="sched-new">
            <Plus /> New appointment
          </Button>
        </div>
      </div>

      {/* A la izquierda el Filter y la fecha (ui/date-nav, el mismo bloque del Dashboard); en la otra punta Day / Week /
          Month y Status legend. El Filter, siempre a la izquierda (README, 2026-12-01). */}
      {/* En celular, dos renglones parejos y de punta a punta: la fecha arriba; Filter, vista y leyenda abajo
          (scheduling.md, 2026-12-04). */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 max-md:contents">
          <div className="max-md:order-2"><ViewMenu valor={vista} onGuardar={setVista} /></div>
          <div className="max-md:order-1 max-md:basis-full">
            <DateNav value={fecha} onChange={setFecha} periodo={PERIODO[view]} hoy={FECHA_ANCLA} />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 max-md:contents">
          {/* El Figma marca "Month" activo aunque la vista sea semanal. */}
          <Tabs className="max-md:order-3 max-md:flex-1" fullWidth={celular} aria-label="Calendar view" tabs={['Day', 'Week', 'Month'] as const} value={view} onChange={setView} />
          <div className="max-md:order-4"><StatusLegend /></div>
        </div>
      </div>

      {/* Grilla: la misma agenda en tres vistas. */}
      {view === 'Day' && (
        <VistaDia eventos={eventos} fecha={fecha} onMover={mover} onAbrir={abrirDetalle} abierto={detail?.ev} />
      )}
      {view === 'Week' && (
        <VistaSemana eventos={eventos} fecha={fecha} onMover={mover} onAbrir={abrirDetalle} abierto={detail?.ev} />
      )}
      {view === 'Month' && (
        <VistaMes eventos={eventos} fecha={fecha} onMover={mover} onAbrir={abrirDetalle} abierto={detail?.ev} />
      )}

      {/* Panel flotante de solicitudes + FAB. 280 de ancho, como la columna Appointments del Patient Dashboard: la
          card de solicitud es la misma y mide lo mismo (scheduling.md, 2026-10-12). */}
      {reqOpen && (
        <div className="motion-safe:animate-[fab-panel-in_var(--duracion-media)_var(--ease-fluido)] fixed right-[100px] bottom-[calc(2rem+var(--voz-esquina,0px))] z-30 flex max-h-[70svh] w-[min(280px,calc(100vw-116px))] origin-bottom-right flex-col max-md:inset-x-3 max-md:bottom-[calc(var(--barra-inferior,0px)+5.75rem)] max-md:z-[42] max-md:max-h-[60svh] max-md:w-auto rounded-lg border border-line bg-surface p-4 shadow-floating">
          <p className="text-[13px] font-bold text-ink">Appointment requests</p>
          <Tabs
            size="sm"
            fullWidth
            className="mt-3 shrink-0"
            aria-label="Request type"
            tabs={(['ASAP', 'Waiting list'] as const).map((t) => ({ value: t, count: solicitudes.filter((x) => x.tipo === t).length }))}
            value={reqTab}
            onChange={setReqTab}
          />

          {/* La lista scrollea sola: el panel está anclado al FAB y no puede
              crecer hasta tapar el calendario. */}
          <div className="-mr-1 mt-3 flex min-h-0 flex-col gap-2 overflow-y-auto pr-1">
            {visibles.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No requests"
                detail={
                  reqTab === 'ASAP'
                    ? 'No one is waiting for the first available slot.'
                    : 'Nothing on the waiting list right now.'
                }
                className="py-6"
              />
            ) : (
              visibles.map((s) => (
                <SolicitudCard
                  key={s.id}
                  s={s}
                  onCancel={() => cancelarSolicitud(s)}
                  onSchedule={() => setAgendando(s)}
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* Anillo del design system: 3px de stroke a 3px del botón. Se usa
          outline + outline-offset en vez de box-shadow para que el hueco sea
          transparente y deje ver el fondo, en lugar de pintarse de blanco. */}
      <button
        onClick={() => setReqOpen((v) => !v)}
        aria-label="Appointment requests"
        aria-pressed={reqOpen}
        className={cn(
          'bg-dash-blue fixed right-8 bottom-[calc(2rem+var(--voz-esquina,0px))] z-30 flex size-[60px] items-center justify-center max-md:right-4 max-md:bottom-[calc(var(--barra-inferior,0px)+1rem)]',
          'rounded-full text-white transition-all outline-none',
          'hover:bg-dash-ring',
          'shadow-lg [outline-style:solid] outline-[3px] outline-offset-[3px] outline-transparent',
          'focus-visible:outline-[var(--color-dash-ring)]',
          reqOpen && 'outline-[var(--color-dash-ring)]',
        )}
      >
        <CalendarCheck className="size-6" />
      </button>

      {detail && (
        <AppointmentDetailsDrawer
          key={\`\${detail.rect.left}-\${detail.rect.top}\`}
          patient={detail.ev.patient}
          estado={detail.ev.state}
          inicio={detail.ev.start}
          duracion={detail.ev.duration}
          fecha={detail.ev.fecha}
          provider={detail.ev.provider}
          room={detail.ev.room}
          reason={detail.ev.reason}
          anchor={detail.rect}
          onClose={() => setDetail(null)}
          onDelete={() => borrarTurno(detail.ev)}
          onEdit={() => abrirEdicion(detail.ev)}
          onEstado={(destino, motivo) => cambiarEstado(detail.ev, destino, motivo)}
          visita={visitaDe(detail.ev.visita)}
          onVisita={() => abrirEdicion(detail.ev, 'Treatment plan')}
        />
      )}
      {panel === 'new' && <NewAppointmentModal onGuardar={crearTurno} onClose={() => setPanel(null)} />}
      {editando && (
        <NewAppointmentModal
          edicion
          pestanaInicial={editando.pestana}
          visitaInicial={editando.ev.visita}
          inicial={editando.datos}
          onGuardar={(d) => guardarEdicion(editando.ev, editando.datos, d)}
          onClose={() => setEditando(null)}
        />
      )}
      {/* Agendar una solicitud es crear un turno, no editarlo: el modal es el
          mismo pero llega con lo que el paciente ya había pedido. */}
      {agendando && (
        <NewAppointmentModal
          inicial={datosDeSolicitud(agendando)}
          onGuardar={(d) => agendarSolicitud(agendando, d)}
          onClose={() => setAgendando(null)}
        />
      )}
    </div>
  )
}

/* Una solicitud tiene dos salidas y las dos están en la card. Es la misma card que los turnos del Patient
   Dashboard (TarjetaTurno); el rojo es sólo para ASAP: en la lista de espera nada es urgente por definición. */
export function SolicitudCard({
  s, onCancel, onSchedule,
}: {
  s: Solicitud
  onCancel: () => void
  onSchedule: () => void
}) {
  const urgente = s.tipo === 'ASAP'
  return (
    <TarjetaTurno
      tono={urgente ? 'danger' : 'info'}
      etiqueta={urgente ? 'ASAP' : (s.espera ?? 'Waiting list')}
      nombre={s.patient}
      motivo={s.reason}
      cuando={\`\${fechaLegible(s.date)} · \${s.start} - \${s.end}\`}
      lugar={s.location}
      acciones={
        <>
          <Button variant="secondary" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="sm" onClick={onSchedule}>Schedule</Button>
        </>
      }
    />
  )
}
`})))()}export{n,i as r,r as t};