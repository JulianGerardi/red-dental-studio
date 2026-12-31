import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
import { useFocoEnPanel } from '@/lib/focoDeVuelta'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import {
  ChevronLeft, ChevronDown,
  Pause, FileText, LogOut, XCircle,
} from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { BOTON_ENCUENTRO, MOTIVOS_CANCELACION, NOMBRE_ESTADO, useEstadoEncuentro, type EstadoEncuentro } from '@/lib/encuentro'
import { SelectField } from '@/components/patients/form'
import { AREA_TOQUE, BOTON_EXPANDIBLE, CAJA_ICONO, HOJA_CELULAR, SELECCIONADO } from '@/lib/estilos'
import { AgarreHoja } from '@/components/ui/agarre-hoja'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'
import { aviso } from '@/components/ui/toaster'
import { setNotaPendiente } from '@/lib/notaClinica'
import { ENCUENTRO_HOY } from '@/data/historial'
import { cerrarEncuentroHoy, firmarNota } from '@/lib/historial'
import { cerrarEncuentroEjecucion, firmarNotaUltimoEncuentro, useProcedimientosCita } from '@/lib/ejecucion'
import { EndEncounterDrawer } from '@/components/clinical/EndEncounterDrawer'
import { CONSTANTES, CONTADORES, type Contador } from '@/data/clinical-mode'
import { ClinicalBadge, type TipoBadge } from '@/components/clinical/ClinicalBadge'
import { useWorkflows } from '@/components/clinical/WorkflowsContext'
import { WORKFLOWS, WORKFLOW_DEL_BADGE, contestada, preguntasVisibles, textoRespuesta, type ProgresoWorkflow } from '@/data/workflows'
import { Button, buttonClasses } from '@/components/ui/button'
import { Globo } from '@/components/ui/globo'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { ClinicalPopover } from '@/components/patients/ClinicalPopover'
import { ClinicalItemModal } from '@/components/patients/ClinicalItemModal'
import { ICONO_CATEGORIA, ITEMS_INICIALES, type Categoria, type ClinicalItem } from '@/data/clinicalItems'
import { useModoTablet } from '@/lib/flotantesTablet'
import { useMedia } from '@/lib/media'
import { useAsistenteVoz } from '@/components/voz/contexto'

const ROTULO = { edad: 'Age', sexo: 'Sex', altura: 'Height', peso: 'Weight' } as const
/* En tablet, Allergy primero: la alerta del sillón (clinical-mode.md, 2026-12-09). */
const ORDEN_TABLET = ['allergies', 'medications', 'conditions', 'refs']
const FOCO = 'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-dash-blue'

/* Exit usa la caja del botón expandible, con el texto siempre a la vista (clinical-mode.md, 2026-11-28). */
const BOTON = BOTON_EXPANDIBLE

/* Todo lo que cuelga de la barra —los contadores y las pills CC/TR— usa el
   mismo desplegable flotante. Va en portal y con posición fija: la barra
   scrollea de costado y un absoluto adentro quedaría recortado. */
export function Flotante({
  titulo, ancla, ancho = 220, onClose, children,
}: {
  titulo: string
  ancla: DOMRect
  ancho?: number
  onClose: () => void
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const left = Math.max(12, Math.min(ancla.left, window.innerWidth - ancho - 12))
  /* Celular: hoja desde abajo (clinical-mode.md, 2026-12-11). */
  const movil = useMedia('(max-width: 767px)')
  useFocoEnPanel(ref)

  useEffect(() => {
    const fuera = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', fuera)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', fuera)
      document.removeEventListener('keydown', esc)
    }
  }, [onClose])

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-label={titulo}
      style={movil ? undefined : { left, top: ancla.bottom + 6, width: ancho }}
      className={movil ? cn(HOJA_CELULAR, 'px-5 outline-none') : 'motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)] fixed z-50 rounded-lg outline-none bg-popover p-3 text-popover-foreground shadow-md ring-1 ring-foreground/10'}
    >
      {movil && <AgarreHoja />}
      <p className={cn('font-bold text-ink', movil ? 'text-[15px]' : 'text-[13px]')}>{titulo}</p>
      {children}
    </div>,
    document.body,
  )
}

/* El desplegable de Allergy, Conditions y Medications con el ancho del de las cards del Patient Dashboard: con 360 px la
   fila (nombre, dosis, fecha, estado y acciones) quedaba apretada (clinical-mode.md, 2026-11-28). */
const ANCHO_LISTA_CLINICA = 560

/* Referrals cuenta lo suyo; las clínicas cuentan lo que hay en la lista. */
export function ListaContador({ c }: { c: Contador }) {
  if (c.items.length === 0) return <p className="mt-1.5 text-[12px] text-ink-muted">{c.vacio}</p>
  return (
    <ul className="mt-2 flex flex-col gap-1.5">
      {c.items.map((i) => (
        <li key={i} className="flex items-center gap-2 text-[12px] text-ink-medium">
          <span className="bg-dash-blue size-1 shrink-0 rounded-full" />
          <span className="min-w-0 truncate">{i}</span>
        </li>
      ))}
    </ul>
  )
}

/* Lo que se ve al abrir CC o TR: las respuestas del workflow, o el aviso de que el paciente todavía no lo contestó (como
   en red.dev) con el atajo a Treatment. */
export function ResumenWorkflow({ k, progreso, onAbrir }: { k: TipoBadge; progreso?: ProgresoWorkflow; onAbrir: () => void }) {
  const wf = WORKFLOWS.find((w) => w.id === WORKFLOW_DEL_BADGE[k])!
  if (!progreso?.completado) {
    return (
      <div className="mt-3 flex flex-col items-center gap-2 rounded-lg border border-line-soft px-3 py-4 text-center">
        <span className="bg-info-bg text-dash-blue flex size-8 items-center justify-center rounded-lg"><FileText className="size-4" aria-hidden /></span>
        <p className="text-[12px] text-ink-muted">The patient has not answered the {wf.nombre.toLowerCase()} questions yet.</p>
        <Button size="sm" onClick={onAbrir}>Answer in treatment</Button>
      </div>
    )
  }
  const r = progreso.respuestas
  return (
    <>
      <div tabIndex={0} role="group" aria-label="Answers" className="mt-2 flex max-h-[320px] flex-col gap-3 overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-blue">
        {wf.pasos.map((paso) => (
          <div key={paso.id}>
            <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">{paso.nombre}</p>
            <dl className="mt-1 flex flex-col gap-1.5">
              {preguntasVisibles(paso.preguntas, r).filter((p) => contestada(r[p.id])).map((p) => (
                <div key={p.id}>
                  <dt className="text-[11px] text-ink-muted">{p.texto}</dt>
                  <dd className="text-[12px] text-ink">{textoRespuesta(r[p.id])}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line-soft pt-2">
        <span className="text-[11px] text-ink-muted">Completed {progreso.completado}</span>
        <Button variant="link" size="sm" onClick={onAbrir}>Open in treatment</Button>
      </div>
    </>
  )
}

/* Figma 4540:27072: al cerrar el encuentro se ofrece firmar la Clinical Note ahora o más tarde. Con ui/confirm-dialog
   como el resto de la app (antes rearmaba Dialog a mano, clinical-mode.md 2026-10-19); cerrarlo con Esc o el fondo
   cuenta como Remind me later, igual que en cualquier otro ConfirmDialog. Sin firmar, el panel del paciente muestra
   Pending Signature (lib/notaClinica). */
export function ClinicalNoteDialog({ open, onClose, paciente, onFirmar }: { open: boolean; onClose: () => void; paciente: string; onFirmar?: () => void }) {
  const [encuentro, setEncuentro] = useEstadoEncuentro()
  if (!open) return null
  return (
    <ConfirmDialog
      title="Encounter completed"
      confirmLabel="Review and sign"
      cancelLabel="Remind me later"
      onCancel={() => { onClose(); setNotaPendiente(paciente, true); aviso.info('We will remind you to sign the clinical note.') }}
      onConfirm={() => {
        onClose(); setNotaPendiente(paciente, false); onFirmar?.(); aviso.ok('Clinical note signed.')
        /* Con la nota firmada el encuentro pasa a Fulfilled y, como en red.dev, ya no hay botón (CON-2727). */
        if (encuentro === 'completado') setEncuentro('sinEncuentro')
      }}
    >
      <p>The encounter has been completed successfully. Would you like to review and sign the Clinical Note now?</p>
    </ConfirmDialog>
  )
}

type Flot =
  | { tipo: 'contador'; c: Contador; rect: DOMRect }
  | { tipo: 'pill'; k: TipoBadge; rect: DOMRect }

/* Tres de los cuatro contadores son categorías clínicas y ya tienen su
   componente en el dashboard del paciente: el popover con la lista y el modal
   de alta. Se reusa ese, no una lista de sólo lectura. Referrals no es una
   categoría clínica y sigue con su lista simple. */
const CATEGORIA_DE: Record<string, Categoria> = {
  medications: 'Medication',
  conditions: 'Medical conditions',
  allergies: 'Allergies',
}

/** El aviso de red.dev al cambiar de estado: "The encounter has been updated to In progress." */
export const avisoEstado = (nombre: string) => \`The encounter has been updated to \${nombre}.\`

/* Las opciones del encuentro, como el menú del botón de red.dev (CON-1612): sin empezar, Cancel encounter; en curso, Pause
   encounter y Discharge patient; en pausa, sólo Discharge patient (Resume es el botón). Ver clinical-mode.md (2026-11-30). */
export function OpcionesEncuentro({ estado, onCambiar, onCancelar }: {
  estado: EstadoEncuentro
  onCambiar: (estado: EstadoEncuentro, mensaje: string) => void
  /** Cancel encounter abre la pregunta con el motivo. */
  onCancelar?: () => void
  /** Ya no se usa: completar es el botón, no el menú. Queda para las stories viejas. */
  onCompletar?: () => void
}) {
  const alta = () => { cerrarEncuentroHoy('Discharged'); onCambiar('sinEncuentro', avisoEstado('Discharged')) }
  if (estado === 'sinEmpezar') {
    return (
      /* Variante destructive: resaltado, el ícono seguía la regla general de los ítems y se ponía negro (Julián, 2026-11-30). */
      <DropdownMenuItem variant="destructive" className="!text-field-error *:[svg]:!text-field-error" onSelect={() => onCancelar?.()}>
        <XCircle /> Cancel encounter
      </DropdownMenuItem>
    )
  }
  return (
    <>
      {estado === 'enCurso' && (
        <DropdownMenuItem onSelect={() => onCambiar('enPausa', avisoEstado(NOMBRE_ESTADO.enPausa))}>
          <Pause /> Pause encounter
        </DropdownMenuItem>
      )}
      <DropdownMenuItem onSelect={alta}>
        <LogOut /> Discharge patient
      </DropdownMenuItem>
    </>
  )
}

/** El botón del encuentro de red.dev, el mismo en la barra de Clinical Mode y en la ficha: no está sin encuentro creado,
    Completed queda apagado, y cada estado lleva su menú. */
export function BotonEncuentro({ estado, onCambiar, onCompletar, onIniciar, ancho, abierto }: {
  estado: EstadoEncuentro
  onCambiar: (estado: EstadoEncuentro, mensaje: string) => void
  onCompletar: () => void
  /** Al empezar (la ficha lleva a Clinical Mode). */
  onIniciar?: () => void
  /** A todo el ancho (la ficha). */
  ancho?: boolean
  /** El menú abierto (Storybook). */
  abierto?: boolean
}) {
  const [cancelando, setCancelando] = useState(false)
  const [motivo, setMotivo] = useState('')
  if (estado === 'sinEncuentro') return null
  const boton = BOTON_ENCUENTRO[estado]
  const conMenu = estado !== 'completado'
  return (
    <>
      <span className={cn('flex shrink-0 items-center rounded-lg text-[13px] font-semibold', ancho ? 'w-full' : 'max-md:w-full', estado === 'sinEmpezar' && 'anillo', boton.clase)}>
        <button
          type="button" disabled={estado === 'completado'}
          onClick={() => {
            if (estado === 'sinEmpezar') { onCambiar('enCurso', avisoEstado(NOMBRE_ESTADO.enCurso)); onIniciar?.() }
            else if (estado === 'enPausa') onCambiar('enCurso', avisoEstado(NOMBRE_ESTADO.enCurso))
            else if (estado === 'enCurso') onCompletar()
          }}
          className={cn('flex min-w-0 flex-1 items-center justify-center gap-2 py-2 pl-3.5 whitespace-nowrap disabled:cursor-default', conMenu ? 'rounded-l-lg pr-1' : 'rounded-lg pr-3.5', FOCO)}
        >
          <boton.Icono className="size-3.5 shrink-0" /> <span className="truncate">{boton.label}</span>
        </button>
        {conMenu && (
          <DropdownMenu {...(abierto ? { open: true, modal: false } : {})}>
            <DropdownMenuTrigger aria-label="Encounter options" className={cn('group relative pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1 pointer-coarse:after:-right-1 pointer-coarse:after:left-0 rounded-r-lg px-2 py-2 opacity-80 pointer-coarse:px-3 hover:opacity-100', FOCO)}>
              <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px]">
              <OpcionesEncuentro estado={estado} onCambiar={onCambiar} onCancelar={() => { setMotivo(''); setCancelando(true) }} />
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </span>
      {/* Cancel Encounter de red.dev: el motivo es obligatorio. */}
      {cancelando && (
        <ConfirmDialog
          title="Cancel encounter" tone="danger" icon="warning" confirmLabel="Confirm" confirmMissing={!motivo && 'A reason is required.'}
          onCancel={() => setCancelando(false)}
          onConfirm={() => { setCancelando(false); onCambiar('sinEncuentro', avisoEstado('Cancelled')) }}
        >
          <div className="flex flex-col gap-3">
            <p>Please select the reason for cancelling this encounter.</p>
            <SelectField label="Reason" hideLabel placeholder="Select a reason" options={MOTIVOS_CANCELACION} value={motivo || undefined} onChange={setMotivo} />
          </div>
        </ConfirmDialog>
      )}
    </>
  )
}

export function ClinicalTopBar({
  volverA, paciente = 'John Smith', encuentro, onEncuentro,
}: {
  volverA: string
  paciente?: string
  encuentro: EstadoEncuentro
  onEncuentro: (estado: EstadoEncuentro, mensaje: string) => void
}) {
  const [flot, setFlot] = useState<Flot | null>(null)
  const [items, setItems] = useState(ITEMS_INICIALES)
  const tablet = useModoTablet()
  /* Celular: paciente y encuentro en una fila, las constantes con CC / TR y los contadores en una tira que se desliza
     (clinical-mode.md, 2026-12-11). */
  const movil = useMedia('(max-width: 767px)')
  const tira = useRef<HTMLSpanElement>(null)
  useTiraDeslizable(tira, '[aria-expanded="true"]', movil)
  /* Con la barra partida en dos filas: el encuentro con el paciente y CC / TR con los contadores (clinical-mode.md, 2026-12-10). */
  const angosta = useMedia('(max-width: 1419px)'), sinLugar = useMedia('(min-width: 1280px) and (max-width: 1791px)')
  /* Con el panel de la voz al costado entra menos: la misma medida que la variante voz-media. */
  const voz = useAsistenteVoz()
  const partida = angosta || (sinLugar && !!voz?.prendida)
  const contadores = tablet || movil ? [...CONTADORES].sort((a, b) => ORDEN_TABLET.indexOf(a.id) - ORDEN_TABLET.indexOf(b.id)) : CONTADORES
  const [clinico, setClinico] = useState<{ cat: Categoria; item?: ClinicalItem } | null>(null)
  const [nota, setNota] = useState(false)
  /* Complete Encounter cierra el encuentro y ofrece firmar la Clinical Note (Figma 4540:27072). Si el turno tiene
     procedimientos previstos, antes pasa por el drawer End Encounter (CON-4157, clinical-mode.md 2026-11-25). */
  const [revisar, setRevisar] = useState(false)
  const procedimientosCita = useProcedimientosCita()
  /* El encuentro queda en Patient Summary como Completed, con la nota sin firmar hasta que se firme (CON-2726). */
  const cerrar = () => { cerrarEncuentroHoy('Completed'); onEncuentro('completado', avisoEstado(NOMBRE_ESTADO.completado)); setNota(true) }
  const completar = () => (procedimientosCita.length ? setRevisar(true) : cerrar())

  const cuenta = (c: Contador) =>
    CATEGORIA_DE[c.id] ? items[CATEGORIA_DE[c.id]].length : c.items.length

  /* Contadores: botón secundario de la app con el Globo y el radio de las cards clínicas del Patient Dashboard (8 px);
     abierto, azul pleno (README, "Seleccionado", 2026-11-28). */
  const contadorBoton = (c: Contador) => {
    const on = flot?.tipo === 'contador' && flot.c.id === c.id
    const n = cuenta(c)
    const Icono = ICONO_CATEGORIA[CATEGORIA_DE[c.id] ?? 'Referrals']
    return (
      <button
        key={c.id}
        aria-label={\`\${c.titulo}: \${n}\`}
        aria-expanded={on}
        onClick={(e) =>
          setFlot(on ? null : { tipo: 'contador', c, rect: e.currentTarget.getBoundingClientRect() })
        }
        className={cn(
          buttonClasses({ variant: 'secondary', size: 'sm' }), 'shrink-0 rounded-lg',
          on && SELECCIONADO,
        )}
      >
        <span className={cn(CAJA_ICONO, '-ml-1 size-5 rounded-[5px]', on && 'bg-white/20 text-white')}><Icono className="size-3.5" /></span>
        {c.titulo}
        <Globo n={n} texto={['item on record', 'items on record']} invertido={on} />
      </button>
    )
  }

  const guardarItem = (cat: Categoria) => (it: ClinicalItem) =>
    setItems((prev) => {
      const lista = prev[cat]
      const existe = lista.some((x) => x.id === it.id)
      return { ...prev, [cat]: existe ? lista.map((x) => (x.id === it.id ? it : x)) : [...lista, it] }
    })

  const borrarItem = (cat: Categoria) => (it: ClinicalItem) => {
    const indice = items[cat].findIndex((x) => x.id === it.id)
    setItems((prev) => ({ ...prev, [cat]: prev[cat].filter((x) => x.id !== it.id) }))
    aviso.warn(\`\${it.name} was removed.\`, {
      label: 'Undo',
      onClick: () => setItems((prev) => ({
        ...prev,
        [cat]: [...prev[cat].slice(0, indice), it, ...prev[cat].slice(indice)],
      })),
    })
  }

  /* CC y TR cuelgan un desplegable igual que los contadores. Cada uno dice si su workflow (Chief Complaint, Triage) está
     completo en Treatment: verde con tilde, o rojo suave con cruz como en red.dev. */
  const { progreso, abrir } = useWorkflows()
  const listo = (k: TipoBadge) => !!progreso[WORKFLOW_DEL_BADGE[k]]?.completado
  const pastillas = (['CC', 'TR'] as const).map((k) => {
    const on = flot?.tipo === 'pill' && flot.k === k
    const nombre = WORKFLOWS.find((w) => w.id === WORKFLOW_DEL_BADGE[k])!.nombre
    return (
      <button
        key={k}
        onClick={(e) =>
          setFlot(on ? null : { tipo: 'pill', k, rect: e.currentTarget.getBoundingClientRect() })
        }
        aria-expanded={on}
        aria-label={\`\${nombre}: \${listo(k) ? 'completed' : 'not completed'}\`}
        title={\`\${nombre} · \${listo(k) ? 'Completed' : 'Not completed'}\`}
        className={cn(
          AREA_TOQUE, 'anillo shrink-0 rounded-full',
          listo(k) ? '[--anillo:var(--color-green)]' : '[--anillo:var(--color-required)]',
          on && (listo(k) ? 'outline-offset-2 outline-green' : 'outline-offset-2 outline-required'),
        )}
      >
        {/* El badge del design system 2.0 en tamaño md: al del export (22 de alto) el tilde casi no se distinguía. */}
        <ClinicalBadge tipo={k} resultado={listo(k) ? 'ok' : 'no'} estado={listo(k) ? 'active' : 'inactive'} size="md" />
      </button>
    )
  })

  return (
    /* Distribución de la opción A (clinical-mode.md, 2026-11-28): navegación, paciente y constantes, contadores y, al
       final, CC/TR y encuentro. */
    <div className="relative flex flex-wrap items-center gap-x-2 gap-y-2 md:gap-3 min-[1420px]:flex-nowrap voz-media:flex-wrap letra-grande:flex-wrap">
      {/* Tablet: Exit en un botón de ícono y el paciente con sus constantes en dos líneas; la barra entra en una fila
          (clinical-mode.md, 2026-12-09). */}
      {tablet || movil ? (
        <>
          <Link to={volverA} aria-label="Exit Clinical Mode" className={buttonClasses({ variant: 'secondary', size: 'lg', iconOnly: true, className: 'rounded-lg' })}>
            <ChevronLeft />
          </Link>
          <dl className="flex min-w-0 flex-1 flex-col gap-0.5">
            <dt className="sr-only">Patient</dt>
            <dd className={cn('text-[15px] leading-tight font-semibold text-ink', movil ? 'line-clamp-2' : 'truncate')}>{paciente}</dd>
            {!movil && <>
              <dt className="sr-only">Age, sex, height and weight</dt>
              <dd className="truncate text-[12px] text-ink-muted">{CONSTANTES.map((c) => c.valor).join(' · ')}</dd>
            </>}
          </dl>
        </>
      ) : (
        <>
          {/* Exit con su texto siempre a la vista; Overview vive en el switch de la botonera (clinical-mode.md, 2026-11-28). */}
          <Link to={volverA} aria-label="Exit Clinical Mode" className={cn(BOTON, 'hover:bg-surface-muted')}>
            <ChevronLeft className="size-[18px] shrink-0" />
            <span className="mr-1 ml-1.5 whitespace-nowrap">Exit Clinical Mode</span>
          </Link>
          <span className="h-8 w-px shrink-0 bg-line max-md:hidden" />

          {/* El paciente va con sus constantes, con la misma forma de rótulo y valor. */}
          <dl className="flex shrink-0 items-center gap-3 max-md:flex-wrap">
            {/* Sin avatar (clinical-mode.md, 2026-11-28). */}
            <div className="flex flex-col">
              <dt className="text-[10px] font-medium tracking-wide text-ink-muted uppercase">Patient</dt>
              <dd className="text-[13px] font-semibold whitespace-nowrap text-ink">{paciente}</dd>
            </div>
            {CONSTANTES.map((c) => (
              <div key={c.valor} className="flex flex-col">
                <dt className="text-[10px] font-medium tracking-wide text-ink-muted uppercase">{ROTULO[c.icono]}</dt>
                <dd className="text-[13px] font-semibold whitespace-nowrap text-ink">{c.valor}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <span className="mx-2 h-8 w-px shrink-0 bg-line max-[1419px]:hidden voz-media:hidden" />

      {/* Por debajo de 1420 (1320 antes de los íconos) los contadores bajan a su propia línea: la fila no entra. */}
      {movil && (
        <dl className="order-1 flex w-full items-center gap-2">
          <dt className="sr-only">Age, sex, height and weight</dt>
          <dd className="min-w-0 flex-1 truncate text-[12px] text-ink-muted">{CONSTANTES.map((c) => c.valor).join(' · ')}</dd>
          <dd className="flex shrink-0 items-center gap-2">{pastillas}</dd>
        </dl>
      )}
      <span ref={tira} className={cn('relative flex items-center gap-1.5 max-[1419px]:order-last max-[1419px]:w-full voz-media:order-last voz-media:w-full', movil && 'tira-desliza overflow-x-auto px-0.5 py-1')}>
        {contadores.map(contadorBoton)}
        {partida && !movil && <span className="ml-auto flex shrink-0 items-center gap-2">{pastillas}</span>}
      </span>

      <span className="flex shrink-0 items-center gap-3 md:ml-auto">
        {!partida && <span className="flex shrink-0 items-center gap-2">{pastillas}</span>}
        {/* El mismo botón que la ficha del paciente (BotonEncuentro), como red.dev. */}
        <BotonEncuentro estado={encuentro} onCambiar={onEncuentro} onCompletar={completar} />
      </span>

      {/* Categoría clínica: el popover del dashboard del paciente, con alta,
          edición y baja. Referrals: la lista simple. */}
      {flot?.tipo === 'contador' && CATEGORIA_DE[flot.c.id] && (
        <ClinicalPopover
          title={CATEGORIA_DE[flot.c.id]}
          anchor={flot.rect}
          items={items[CATEGORIA_DE[flot.c.id]]}
          anchoMinimo={ANCHO_LISTA_CLINICA}
          /* La lista se cierra al abrir el drawer: no queda encima del velo (README, Auditoría de drawers). */
          onAdd={() => { setClinico({ cat: CATEGORIA_DE[flot.c.id] }); setFlot(null) }}
          onEdit={(it) => { setClinico({ cat: CATEGORIA_DE[flot.c.id], item: it }); setFlot(null) }}
          onDelete={borrarItem(CATEGORIA_DE[flot.c.id])}
          onClose={() => setFlot(null)}
        />
      )}
      {flot?.tipo === 'contador' && !CATEGORIA_DE[flot.c.id] && (
        <Flotante titulo={flot.c.titulo} ancla={flot.rect} onClose={() => setFlot(null)}>
          <ListaContador c={flot.c} />
        </Flotante>
      )}
      {clinico && (
        <ClinicalItemModal
          categoria={clinico.cat}
          item={clinico.item}
          onGuardar={guardarItem(clinico.cat)}
          onClose={() => setClinico(null)}
        />
      )}
      {flot?.tipo === 'pill' && (
        <Flotante titulo={WORKFLOWS.find((w) => w.id === WORKFLOW_DEL_BADGE[flot.k])!.nombre} ancla={flot.rect} ancho={300} onClose={() => setFlot(null)}>
          <ResumenWorkflow
            k={flot.k}
            progreso={progreso[WORKFLOW_DEL_BADGE[flot.k]]}
            onAbrir={() => { setFlot(null); abrir(WORKFLOW_DEL_BADGE[flot.k]) }}
          />
        </Flotante>
      )}
      <EndEncounterDrawer
        open={revisar}
        onClose={() => setRevisar(false)}
        onEnd={() => { setRevisar(false); cerrarEncuentroEjecucion(); cerrar() }}
      />
      <ClinicalNoteDialog open={nota} onClose={() => setNota(false)} paciente={volverA.split('/').pop() ?? ''} onFirmar={() => { firmarNotaUltimoEncuentro(); firmarNota(ENCUENTRO_HOY) }} />
    </div>
  )
}
`})))()}export{n,i as r,r as t};