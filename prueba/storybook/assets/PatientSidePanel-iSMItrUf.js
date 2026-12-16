import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { buttonClasses } from '@/components/ui/button'
import { useContext, useEffect, useRef, useState } from 'react'
import { ICONO_DATO, ROTULO_DATO, TARJETA_PANEL, SELECCIONADO } from '@/lib/estilos'
import { Deslizador, useHoverFluido, useIndicadorEntreRutas } from '@/lib/movimiento'
import { usePermiso } from '@/lib/permisos'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'
import { Link, useNavigate } from 'react-router-dom'
import {
  ChevronDown, Eye, Pencil, PanelTop, FileText, ReceiptText, Archive, Shield, BookOpen, ClipboardList, Handshake, PersonStanding, Calendar, Languages, Phone, Mail, MapPin, type LucideIcon, PanelLeftClose, PanelLeftOpen, IdCard, Signature,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { aviso } from '@/components/ui/toaster'
import { EditContactModal } from '@/pages/patients/EditContactModal'
import { EditableAvatar } from '@/components/ui/editable-avatar'
import { usePhoto } from '@/lib/usePhoto'
import { PatientMenuPreview } from './patient-menu-preview'
import { useNotaPendiente } from '@/lib/notaClinica'
import { BotonEncuentro, ClinicalNoteDialog, avisoEstado } from '@/components/clinical/ClinicalTopBar'
import { NOMBRE_ESTADO, setEstadoEncuentro, useEstadoEncuentro, type EstadoEncuentro } from '@/lib/encuentro'
import { Pill } from '@/components/ui/pill'

/* Figma 3646:58836 — panel izquierdo del dashboard del paciente. */

/* Todos los ítems navegan: sin \`to\` el ítem quedaba muerto en las pantallas
   que no manejan estado local, que era lo que pasaba con Ledger. */
const NAV: { key: string; icon: LucideIcon; to?: string }[] = [
  { key: 'Overview', icon: PanelTop, to: '' },
  { key: 'Treatments', icon: Archive, to: '/treatments' },
  { key: 'Insurance', icon: Shield, to: '/insurance' },
  { key: 'Ledger', icon: BookOpen, to: '/ledger' },
  /* Claims del paciente (CON-4244; claims.md). */
  { key: 'Claims', icon: ReceiptText, to: '/claims' },
  { key: 'Documents', icon: ClipboardList, to: '/documents' },
  /* Handshake: la relación con otras personas y quién se hace cargo de pagar. Antes era Ban, el de "prohibido"
     (patient-dashboard.md, 2026-11-06). */
  { key: 'Relationships & billing', icon: Handshake, to: '/relationships' },
]

const GENERAL = [
  { icon: PersonStanding, label: 'Gender', value: 'Male' },
  { icon: Calendar, label: 'DOB', value: '01/28/1999' },
  { icon: Languages, label: 'Language', value: 'Spanish' },
]

const CONTACT = [
  { icon: Phone, label: 'Phone', value: '(555) 234-5678' },
  { icon: Mail, label: 'Email', value: 'Johnsmith@gmail.com' },
  { icon: MapPin, label: 'Address', value: '123 Biscayne Blvd' },
]

/* Anillo azul al llegar con Tab, el mismo de los botones y las pestañas:
   sin él las secciones mostraban el contorno del navegador, distinto en cada
   uno. */
const FOCO = 'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-dash-blue'

/* Mismo mecanismo que \`useEstadoEncuentro\` de más abajo y por el mismo
   motivo: el panel se remonta en cada pantalla del paciente. */
let colapsadoGlobal = false
const oyentesColapso = new Set<() => void>()

/** Deja el menú del paciente colapsado o expandido desde afuera (Storybook). */
export function setPatientMenuCollapsed(v: boolean) {
  colapsadoGlobal = v
  oyentesColapso.forEach((f) => f())
}

function useColapso() {
  const [, redibujar] = useState(0)
  useEffect(() => {
    const f = () => redibujar((n) => n + 1)
    oyentesColapso.add(f)
    return () => { oyentesColapso.delete(f) }
  }, [])
  const set = (v: boolean | ((p: boolean) => boolean)) => {
    colapsadoGlobal = typeof v === 'function' ? v(colapsadoGlobal) : v
    oyentesColapso.forEach((f) => f())
  }
  return [colapsadoGlobal, set] as const
}

export function InfoBlock({
  title,
  items,
  onEdit,
  className,
  enRenglon,
}: {
  title: string
  items: { icon: LucideIcon; label: string; value: string }[]
  onEdit: () => void
  className?: string
  /** Rótulo y valor en el mismo renglón: la ficha en tablet, los dos bloques lado a lado (patient-dashboard.md, 2026-12-11). */
  enRenglon?: boolean
}) {
  return (
    <div className={cn('mt-5', className)}>
      <div className="flex items-center justify-between border-b border-line pb-1.5">
        <span className="text-[13px] font-semibold text-ink">{title}</span>
        <button
          type="button"
          onClick={onEdit}
          aria-label={\`Edit \${title}\`}
          className="relative text-ink-muted transition-colors hover:text-ink pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
        >
          <Pencil className="size-3.5" />
        </button>
      </div>
      <dl className={cn('flex flex-col', enRenglon ? 'mt-3 gap-2.5' : 'mt-3 gap-3')}>
        {items.map(({ icon: Icon, label, value }) => enRenglon ? (
          <div key={label} className="flex items-center gap-3">
            <dt className={cn(ROTULO_DATO, 'flex w-24 shrink-0 items-center gap-2')}><Icon className={ICONO_DATO} /> {label}</dt>
            <dd className="min-w-0 truncate text-[13px] text-ink" title={value}>{value}</dd>
          </div>
        ) : (
          <div key={label}>
            <dt className={cn(ROTULO_DATO, 'flex items-center gap-2')}>
              <Icon className={ICONO_DATO} /> {label}
            </dt>
            <dd className="mt-0.5 text-[13px] text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function PatientSidePanel({
  name,
  initials,
  section,
  basePath,
  onSection,
  onEditGeneral,
  onEditContact,
}: {
  name: string
  initials: string
  section: string
  basePath: string
  onSection?: (s: string) => void
  /* Sin handler, el panel resuelve la edición por su cuenta: antes los
     lápices quedaban muertos en Treatments, Insurance, Documents y
     Relationships, que pasaban funciones vacías. */
  onEditGeneral?: () => void
  onEditContact?: () => void
}) {
  const navigate = useNavigate()
  const vista = useContext(PatientMenuPreview)
  const [contacto, setContacto] = useState(false)
  /* Sin Read Claim, el ítem Claims no aparece (CON-4224). */
  const leerClaims = usePermiso('read.claim')
  const verClaims = leerClaims.cargando || leerClaims.permitido
  const [foto, setFoto] = usePhoto(\`patient-photo:\${basePath}\`)
  /* Sólo colapsa en desktop -en angosto el panel ya es compacto por su
     cuenta-, para liberar ancho cuando el contenido lo necesita (p.ej. las
     tablas del Ledger). El estado vive fuera de React, igual que el del
     botón de encuentro: el panel se vuelve a montar en cada pantalla del
     paciente, así que con \`useState\` volvía a abrirse al cambiar de ítem. */
  const [colapsadoCompartido, setColapsado] = useColapso()
  // El fade de \`aparecer\` sólo al colapsar o expandir, no al cambiar de sección (patient-dashboard.md, 2026-12-02).
  const [alterno, setAlterno] = useState(false)
  const colapsado = vista.collapsed ?? colapsadoCompartido
  const [info, setInfo] = useState(false)
  const [datosAbiertos, setDatosAbiertos] = useState(false)
  const paciente = basePath.split('/').pop() ?? ''
  const notaGuardada = useNotaPendiente(paciente)
  const notaPendiente = vista.pendingSignature ?? notaGuardada
  const [firmar, setFirmar] = useState(false)
  const cierre = useRef<number | null>(null)
  // Activo y hover se deslizan como en el menú principal; el activo arranca de la sección anterior (patient-dashboard.md, 2026-12-02).
  const lista = useRef<HTMLElement>(null)
  const { estado: indicador, ir, viaje } = useIndicadorEntreRutas(lista, '[aria-current="page"]', \`\${section}\${colapsado}\`, 'menu-paciente')
  const hover = useHoverFluido(lista, '[data-fluido]')
  const sobreActivo = !!hover.resaltado.current?.matches('[aria-current="page"]')
  /* En angosto la tira avisa de qué lado sigue y centra la sección activa (README, Responsive · tablet). */
  useTiraDeslizable(lista, '[aria-current="page"]', section)
  const abrirInfo = () => {
    if (cierre.current) window.clearTimeout(cierre.current)
    setInfo(true)
  }
  const cerrarInfo = () => {
    if (cierre.current) window.clearTimeout(cierre.current)
    cierre.current = window.setTimeout(() => setInfo(false), 160)
  }

  /* Envuelve en tooltip sólo cuando el rail está colapsado: expandido el
     ítem ya dice qué es y un tooltip encima sería ruido. */
  const conTooltip = (texto: string, hijo: React.ReactNode) =>
    colapsado ? (
      <Tooltip open={vista.tooltip === texto || undefined}>
        <TooltipTrigger asChild>{hijo}</TooltipTrigger>
        <TooltipContent side="right" className="bg-tooltip text-white">
          {texto}
        </TooltipContent>
      </Tooltip>
    ) : (
      hijo
    )

  return (
    <TooltipProvider delayDuration={150}>
    {/* lg:self-stretch: en columna baja hasta el final de la pantalla del paciente, sin hueco debajo (patient-dashboard.md,
        2026-10-13). */}
    {/* Al colapsar o expandir, el ancho se anima y lo que aparece entra con fade cuando el panel ya se abrió (\`aparecer\`,
        index.css): un elemento que deja de estar oculto vuelve a correr su animación. */}
    <aside aria-label="Patient" data-alterno={alterno || undefined} className={cn('panel-paciente', TARJETA_PANEL, 'w-full p-4 lg:shrink-0 lg:self-stretch lg:transition-[width,padding] lg:duration-(--duracion-lenta) lg:ease-fluido', colapsado ? 'lg:w-[60px] lg:p-2' : 'lg:w-[218px]')}>
      <button
        type="button"
        onClick={() => { setAlterno(true); setColapsado((v) => !v) }}
        aria-label={colapsado ? 'Expand patient menu' : 'Collapse patient menu'}
        className={cn(
          'hidden rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink lg:mb-2 lg:flex lg:size-9 lg:items-center lg:justify-center',
          FOCO,
          colapsado ? 'lg:mx-auto' : 'lg:ml-auto',
        )}
      >
        {colapsado ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
      </button>

      <div className={cn('flex items-center gap-3 lg:flex-col lg:gap-1.5', colapsado && 'lg:gap-0')}>
        {/* Colapsado el pill "Active" no entra, pero el estado del paciente
            no es un dato que se pueda perder: pasa a un punto verde sobre el
            avatar, con el nombre y la edad en el tooltip. */}
        <div className="relative">
          <EditableAvatar
            foto={foto}
            iniciales={initials}
            onChange={setFoto}
            label={name}
            size={62}
            className={cn('max-md:size-12! max-md:text-base', colapsado && 'lg:size-9 lg:text-[13px]')}
          />
          {colapsado && conTooltip(\`\${name} · Active · 50 years\`, (
            <span
              tabIndex={0}
              aria-label={\`\${name}, Active, 50 years\`}
              className="absolute right-0 bottom-0 hidden size-3 rounded-full border-2 border-surface bg-green lg:block"
            />
          ))}
        </div>
        {/* Celular: el nombre arriba y, en un renglón, el estado y la edad (patient-dashboard.md, 2026-12-12). */}
        <div className={cn('aparecer flex min-w-0 flex-col items-start gap-1.5 max-md:flex-row max-md:flex-wrap max-md:items-center max-md:gap-x-2 max-md:gap-y-1 lg:items-center', colapsado && 'lg:hidden')}>
          <p className="max-w-full truncate text-lg font-bold text-ink max-md:basis-full">{name}</p>
          <Pill tone="success">
            Active
          </Pill>
          <p className="text-[11px] text-ink-muted">50 years</p>
        </div>
      </div>

      {/* Tablet: General y Contact lado a lado debajo del nombre, siempre a la vista (patient-dashboard.md, 2026-12-11). */}
      <div className="mt-4 mb-4 hidden grid-cols-2 gap-x-8 md:max-lg:grid">
        <InfoBlock enRenglon className="mt-0" title="General" items={GENERAL} onEdit={onEditGeneral ?? (() => navigate(\`\${basePath}/edit\`))} />
        <InfoBlock enRenglon className="mt-0" title="Contact" items={CONTACT} onEdit={onEditContact ?? (() => setContacto(true))} />
      </div>

      <div className={cn('aparecer mt-3 flex flex-col gap-2 sm:flex-row sm:max-lg:*:min-w-0 sm:max-lg:*:flex-1 lg:flex-col', colapsado && 'lg:hidden')}>
        {notaPendiente ? <PendingSignatureButton onClick={() => setFirmar(true)} /> : <EncounterButton basePath={basePath} />}
        <Link
          to={\`\${basePath}/clinical-mode\`}
          data-tour="pat-clinical-mode"
          className={buttonClasses({ variant: 'tonal', className: 'degradado-ia w-full' })}
        >
          <Eye className="size-3.5" /> Clinical Mode
        </Link>
      </div>

      {/* Colapsado, Clinical Mode y los datos del paciente siguen
          disponibles como íconos: son contenido del panel, no adorno que se
          pueda esconder. General/Contact se leen desde un popover. */}
      {colapsado && (
        <div className="aparecer mt-2 hidden flex-col items-center gap-1 lg:flex">
          {/* Un pendiente no se pierde al colapsar: queda como ícono, igual que Clinical Mode. */}
          {notaPendiente && conTooltip('Pending signature', <PendingSignatureButton soloIcono onClick={() => setFirmar(true)} />)}
          {conTooltip('Clinical Mode', (
            <Link
              to={\`\${basePath}/clinical-mode\`}
              aria-label="Clinical Mode"
              className={buttonClasses({ variant: 'tonal', iconOnly: true, className: 'degradado-ia' })}
            >
              <Eye className="size-4" />
            </Link>
          ))}
          {/* Abre con el mouse encima además de con click: es información de
              consulta, no una acción, y a esa altura del rail el usuario
              está apenas paseando. El cierre va con retardo para poder
              cruzar el hueco entre el botón y el panel sin que se escape. */}
          <Popover open={info || !!vista.infoCard} onOpenChange={setInfo}>
            {/* Sin tooltip: abriendo con el mouse encima, el panel ya dice
                qué es y el tooltip se le encimaba. */}
            <PopoverTrigger
              aria-label="Patient information"
              onMouseEnter={abrirInfo}
              onMouseLeave={cerrarInfo}
              onFocus={abrirInfo}
              className="flex size-9 items-center justify-center rounded-md text-ink hover:bg-surface-muted"
            >
              <IdCard className="size-4" />
            </PopoverTrigger>
            <PopoverContent
              side="right"
              align="start"
              onOpenAutoFocus={(e) => e.preventDefault()}
              onMouseEnter={abrirInfo}
              onMouseLeave={cerrarInfo}
              className="w-64 p-4"
            >
              <InfoBlock className="mt-0" title="General" items={GENERAL} onEdit={onEditGeneral ?? (() => navigate(\`\${basePath}/edit\`))} />
              <InfoBlock title="Contact" items={CONTACT} onEdit={onEditContact ?? (() => setContacto(true))} />
            </PopoverContent>
          </Popover>
        </div>
      )}

      {/* Apilado el panel ocupa toda la pantalla antes del contenido. En
          angosto la nav pasa a una tira horizontal —con altura de toque real
          y degradé del lado donde sigue (tira-desliza)— y los bloques de
          datos van a dos columnas. */}
      <div className="relative mt-3 lg:mt-0">
      <nav aria-label="Patient record" ref={lista} {...hover.handlers} data-tour="pat-tabs" className={cn(
        'tira-desliza relative -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:mx-0 lg:mt-3 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0 lg:pb-0',
        colapsado && 'lg:mt-2 lg:items-center lg:gap-1',
      )}>
        <Deslizador estado={{ ...hover.estado, visible: hover.estado.visible && !sobreActivo }} className="rounded-md bg-surface-muted max-lg:hidden" />
        <Deslizador estado={indicador} viaje={viaje} velocidad="lenta" className="rounded-md bg-dash-blue max-lg:hidden" />
        {NAV.filter((n) => n.key !== 'Claims' || verClaims).map(({ key, icon: Icon, to }) => {
          const clase = cn(
            'relative flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3 text-left text-[13px] font-medium whitespace-nowrap',
            FOCO,
            'lg:h-auto lg:shrink lg:gap-2.5 lg:rounded-md lg:border-0 lg:px-2.5 lg:py-2 lg:text-xs',
            colapsado && 'lg:size-9 lg:justify-center lg:gap-0 lg:p-0',
            // Mientras el azul viaja, el texto cambia de color con él (index.css, texto-llega / texto-deja).
            viaje && (section === key ? 'texto-llega' : viaje.de === key && 'texto-deja'),
            section === key
              ? \`\${SELECCIONADO} lg:border-transparent lg:bg-transparent lg:hover:bg-transparent\`
              : 'border-line bg-surface text-ink hover:bg-surface-muted lg:border-transparent lg:bg-transparent lg:hover:bg-transparent',
          )
          const contenido = (
            <>
              <Icon className={cn('size-4 shrink-0 lg:size-3.5', colapsado && 'lg:size-4')} />
              <span className={cn('aparecer', colapsado && 'lg:hidden')}>{key}</span>
            </>
          )
          /* Colapsado el label va oculto por CSS, así que sin aria-label el
             ítem queda sin nombre accesible: el tooltip es sólo visual. */
          const item = to !== undefined ? (
            <Link
              to={\`\${basePath}\${to}\`} aria-current={section === key ? 'page' : undefined} data-fluido
              onClick={(e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && section !== key) ir(e.currentTarget, section) }}
              aria-label={colapsado ? key : undefined} className={clase}>{contenido}</Link>
          ) : (
            <button type="button" aria-current={section === key ? 'page' : undefined} data-fluido aria-label={colapsado ? key : undefined} onClick={() => onSection?.(key)} className={clase}>{contenido}</button>
          )
          return <div key={key} className="contents">{conTooltip(key, item)}</div>
        })}
      </nav>
      </div>

      {/* En celular General y Contact van plegados: abiertos empujaban el título de la sección debajo del primer scroll
          (patient-dashboard.md, 2026-11-20). En tablet van al lado del nombre y en desktop siempre se ven. */}
      <button
        type="button"
        onClick={() => setDatosAbiertos((v) => !v)}
        aria-expanded={datosAbiertos}
        aria-controls="datos-paciente"
        className={cn('mt-3 flex h-9 w-full items-center gap-1.5 rounded-md px-1 text-[13px] font-semibold text-ink hover:bg-surface-muted md:hidden', FOCO)}
      >
        Patient information
        <ChevronDown aria-hidden className={cn('size-4 text-ink-muted transition-transform', datosAbiertos && 'rotate-180')} />
      </button>
      <div id="datos-paciente" className={cn('aparecer gap-x-6 sm:grid-cols-2 md:max-lg:hidden lg:grid lg:grid-cols-1', datosAbiertos ? 'grid' : 'hidden', colapsado && 'lg:hidden')}>
        <InfoBlock title="General" items={GENERAL} onEdit={onEditGeneral ?? (() => navigate(\`\${basePath}/edit\`))} />
        <InfoBlock title="Contact" items={CONTACT} onEdit={onEditContact ?? (() => setContacto(true))} />
      </div>

      {contacto && <EditContactModal onClose={() => setContacto(false)} />}
      <ClinicalNoteDialog open={firmar} onClose={() => setFirmar(false)} paciente={paciente} />
    </aside>
    </TooltipProvider>
  )
}

export { FileText }

/* Pending Signature (red.dev): el encuentro terminó y la Clinical Note quedó sin firmar. Ocupa el lugar del botón de
   encuentro, pero no es uno de sus estados ni lleva desplegable. Tinte violeta: el ámbar ya es Resume encounter
   (patient-dashboard.md, 2026-11-10). */
export function PendingSignatureButton({ soloIcono, className, ...props }: React.ComponentProps<'button'> & { soloIcono?: boolean }) {
  return (
    <button
      type="button"
      aria-label={soloIcono ? 'Pending signature' : undefined}
      {...props}
      className={cn(
        'flex items-center justify-center gap-2 bg-purple-bg text-[13px] font-semibold text-purple-fg hover:bg-purple-fg/15',
        soloIcono ? 'size-9 rounded-md' : 'w-full rounded-lg py-2',
        FOCO,
        className,
      )}
    >
      <Signature className={cn('shrink-0', soloIcono ? 'size-4' : 'size-3.5')} />
      {!soloIcono && 'Pending signature'}
    </button>
  )
}


/* Figma (Design System) 7740:12244, estados de CON-1612. El botón es el mismo que en Clinical Mode: lib/encuentro (clinical-mode.md, 2026-11-28). */

/** Deja el botón de encuentro en un estado desde afuera (Storybook). */
export const setEncounterState = setEstadoEncuentro

export function EncounterButton({ basePath = '/patients/john-smith' }: { basePath?: string }) {
  const [estadoCompartido, setEstado] = useEstadoEncuentro()
  const vista = useContext(PatientMenuPreview)
  const estado = vista.encounter ?? estadoCompartido
  const navegar = useNavigate()
  const [nota, setNota] = useState(false)
  const cambiar = (e: EstadoEncuentro, mensaje: string) => { setEstado(e); aviso.ok(mensaje) }
  /* Complete Encounter cierra el encuentro (Completed) y ofrece firmar la Clinical Note, como en Clinical Mode. */
  const completar = () => { cambiar('completado', avisoEstado(NOMBRE_ESTADO.completado)); setNota(true) }

  return (
    <div className="relative w-full">
      {/* El mismo botón que la barra de Clinical Mode (BotonEncuentro), como red.dev. */}
      <BotonEncuentro
        estado={estado} onCambiar={cambiar} onCompletar={completar} ancho abierto={vista.encounterOptions}
        onIniciar={() => navegar(\`\${basePath}/clinical-mode\`)}
      />
      <ClinicalNoteDialog open={nota} onClose={() => setNota(false)} paciente={basePath.split('/').pop() ?? ''} />
    </div>
  )
}
`})))()}export{n,i as r,r as t};