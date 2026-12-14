import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { slug } from '@/data/patientsStore'
import {
  Receipt, Wallet, HandCoins, MoveHorizontal, FileText, MinusCircle, Plus, PlusCircle, House, UserRound, ShieldCheck, type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { EmptyState } from '@/components/ui/empty-state'
import { PieTabla, RowChevron } from '@/components/ui/data-table'
import { PatientSidePanel } from '@/components/patients/PatientSidePanel'
import { PatientBreadcrumb } from '@/components/patients/PatientBreadcrumb'
import { TooltipProvider } from '@/components/ui/tooltip'
import { StatCard } from '@/components/ui/stat-card'
import { PageTitle } from '@/components/ui/page-title'
import { Button, buttonClasses } from '@/components/ui/button'
import { PostPaymentDialog } from '@/components/billing/PostPaymentDialog'
import type { TipoAjusteBilling } from '@/data/billing'
import {
  APLICACIONES, MOVIMIENTOS, GUARANTOR, DEPENDIENTES, PROVIDERS_LEDGER, alcanceDe, coberturaSeguro, conSaldo, fechaCorta, moneda,
  pendienteDe, tieneCredito, type Aplicacion, type Movimiento,
} from '@/data/ledger'
import { DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { RowActionsGroup, RowActionsMenu } from '@/components/ui/row-actions-menu'
import { Avatar, inicialesDe } from '@/components/ui/avatar'
import { tratamientoDe } from '@/components/clinical/RecordDetail'
import { PROCEDIMIENTOS } from '@/data/clinical-mode'
import { ROTULO_DATO, TARJETA_INTERNA, TARJETA_PANEL, TOQUE_LINEA } from '@/lib/estilos'
import { useMedia } from '@/lib/media'
import { aviso } from '@/components/ui/toaster'
import { Pill } from '@/components/ui/pill'
import { ColumnPicker } from '@/components/patients/ledger/ColumnPicker'
import { useAnchoColumnas, useAnchoVisible, ManijaResize } from '@/components/patients/ledger/useAnchoColumnas'
import { LedgerRowDetail, LedgerRowModal, BotonExpandirTodo, FilaConTooltip, PillTipo } from '@/components/patients/ledger/LedgerRowDetail'
import { AplicarCreditoModal } from '@/components/patients/ledger/AplicarCreditoModal'
import { CONTENEDOR_PAGINA } from '@/lib/estilos'
import { Tabs } from '@/components/ui/tabs'
import { formatMDY } from '@/lib/fecha'
import { ALCANCE_GUARANTOR } from '@/lib/ledgerAplicacion'
import { useContenidoColumnas } from '@/lib/columnasParejas'
import { avisoDe, usePermiso } from '@/lib/permisos'
import { Alert } from '@/components/ui/alert'
import { CreateClaimDrawer } from '@/components/claims/CreateClaimDrawer'
import { usePermisosClaims } from '@/components/claims/piezas'

/* Figma 4582:28487 / 4588:84886. Ver design-reference/figma/modulos/ledger.md. */

/* Type con los nombres de CON-3753 (Procedure, Patient Payment…); el código va en su propia columna, CDT Code.
   Ver ledger.md (2026-11-12). */
/** Un cargo (procedimiento o Charge Adjustment): lo que tiene saldo propio. */
const esCargo = (m: Movimiento) => m.tipo !== 'Insurance' && m.monto > 0


/* Columnas de CON-3753 / CON-3755 (ledger.md, 2026-11-12). Unapplied Credit es opcional: arranca oculta. */
type ColLedger = 'fecha' | 'codigo' | 'paciente' | 'tipo' | 'desc' | 'provider' | 'monto' | 'pendiente' | 'saldo' | 'credito'

const ANCHO_BASE: Record<ColLedger, number> = {
  fecha: 84, codigo: 64, paciente: 120, tipo: 132, desc: 180, provider: 120, monto: 88, pendiente: 88, saldo: 96, credito: 136,
}
const OCULTAS_DE_ENTRADA: ColLedger[] = ['credito']
/* En tablet (hasta 1279, con el iPad horizontal) arrancan ocultas también las secundarias, para que entren Amount y los
   saldos (README, Responsive, 2026-12-01; ledger.md, 2026-12-11). */
const OCULTAS_TABLET: ColLedger[] = [...OCULTAS_DE_ENTRADA, 'codigo', 'paciente', 'tipo', 'provider']

/* Piso de cada columna: hasta acá pueden encoger para que la tabla entre
   entera cuando el menú lateral y el panel del paciente están abiertos, en
   vez de desbordar y pedir scroll. Medidos contra el contenido real:
   "March 17, 2025" 93px, la pastilla "Ins Payment" 86, "-$9,850.00" 71.
   Patient/Description/Provider truncan y ya tienen tooltip. */
const ANCHO_MINIMO: Record<ColLedger, number> = {
  fecha: 76, codigo: 48, paciente: 72, tipo: 124, desc: 120, provider: 80, monto: 76, pendiente: 76, saldo: 76, credito: 128,
}

type ColumnaLedger = {
  id: ColLedger; label: string
  elastica?: boolean; derecha?: boolean; bloqueada?: boolean
  claseCelda?: string
  titulo?: (m: Fila) => string
  celda: (m: Fila) => React.ReactNode
}
type Fila = Movimiento & { saldo: number; pendiente?: number }

/* Celular: los cuatro datos que quedan a la vista en la card; el resto se ve al abrir la fila (ledger.md, 2026-12-14). */
const A_LA_VISTA: ColLedger[] = ['fecha', 'monto', 'pendiente', 'saldo']
const COLUMNAS: ColumnaLedger[] = [
  { id: 'fecha', label: 'Trans. date', bloqueada: true, claseCelda: 'tabular-nums', celda: (m) => fechaCorta(m.fecha) },
  { id: 'codigo', label: 'CDT code', claseCelda: 'text-[12px] font-medium tabular-nums', celda: (m) => (m.tipo === 'Charge' ? m.codigo : '—') },
  /* Un pago o crédito de la cuenta (scope guarantor) no es de un paciente: CON-3755. */
  {
    id: 'paciente', label: 'Patient / account', claseCelda: 'truncate text-ink',
    titulo: (m) => cuentaDe(m), celda: (m) => cuentaDe(m),
  },
  { id: 'tipo', label: 'Type', celda: (m) => <PillTipo m={m} /> },
  { id: 'desc', label: 'Description', elastica: true, claseCelda: 'truncate text-ink', titulo: (m) => m.descripcion, celda: (m) => m.descripcion },
  { id: 'provider', label: 'Provider', claseCelda: 'truncate', titulo: (m) => m.provider, celda: (m) => m.provider },
  /* Los negativos bajan la cuenta: van en verde. */
  {
    id: 'monto', label: 'Amount', derecha: true, claseCelda: 'font-medium tabular-nums',
    celda: (m) => <span className={m.monto < 0 ? 'text-dash-ok-fg' : 'text-ink'}>{moneda(m.monto)}</span>,
  },
  /* Trans. Bal.: lo que falta del cargo; un pago o crédito no tiene saldo propio (—). Ledger Bal.: la cuenta corrida. */
  {
    id: 'pendiente', label: 'Trans. bal.', derecha: true, claseCelda: 'tabular-nums text-ink',
    celda: (m) => (m.pendiente === undefined ? <span className="text-ink-muted">—</span> : moneda(m.pendiente)),
  },
  { id: 'saldo', label: 'Ledger bal.', derecha: true, bloqueada: true, claseCelda: 'font-semibold tabular-nums text-ink', celda: (m) => moneda(m.saldo) },
  {
    /* Opcional (CON-3753): Apply credit también está en el ⋮ y en el detalle de la fila. */
    id: 'credito', label: 'Unapplied credit', derecha: true,
    celda: (m) => {
      if (!tieneCredito(m)) return null
      return (
        <button
          type="button"
          data-apply-credit
          aria-label={\`Apply \${moneda(m.creditoDisponible ?? 0)} credit from \${m.descripcion}\`}
          className={buttonClasses({ variant: 'tonal', size: 'sm', className: 'px-1.5 tabular-nums' })}
        >
          <HandCoins className="size-3.5 shrink-0" />
          {moneda(m.creditoDisponible ?? 0)} · Apply
        </button>
      )
    },
  },
]
/** Saldo corrido y lo que falta de cada cargo, de lo más nuevo a lo más viejo. */
const filasDe = (lista: Movimiento[], apls: Aplicacion[]): Fila[] =>
  conSaldo(lista).map((m) => ({ ...m, pendiente: esCargo(m) ? pendienteDe(m, apls) : undefined })).reverse()
const cuentaDe = (m: Movimiento) => (alcanceDe(m) === 'guarantor' ? 'Guarantor / account' : m.paciente)

/** El caso de Treatment Plan de un procedimiento, por su vínculo; de ahí sale Estimation details del ⋮. */
const casoDelCargo = (m: Movimiento) => {
  const pr = m.procedimiento ? PROCEDIMIENTOS.find((p) => p.id === m.procedimiento) : undefined
  return pr ? tratamientoDe(pr)?.caso : undefined
}

/* El ⋮ de la fila (CON-3753): Apply credit con crédito sin aplicar y Estimation details en un procedimiento con caso. Sin
   acciones no hay ⋮: un menú que dice "No actions available" es un clic perdido (ledger.md, 2026-11-12). */
export function AccionesFila({ m, onAplicar, onAbrirCaso, onOpenChange }: {
  m: Movimiento; onAplicar: () => void; onAbrirCaso: (caso: string) => void; onOpenChange: (open: boolean) => void
}) {
  const caso = casoDelCargo(m)
  const credito = tieneCredito(m)
  if (!credito && !caso) return null
  return (
    <RowActionsMenu label={m.descripcion} onOpenChange={onOpenChange}>
      {credito && (
        <DropdownMenuItem onSelect={onAplicar}>
          <HandCoins /> Apply credit
        </DropdownMenuItem>
      )}
      {credito && caso && <DropdownMenuSeparator />}
      {caso && (
        <>
          <RowActionsGroup>Estimation details</RowActionsGroup>
          <DropdownMenuItem onSelect={() => onAbrirCaso(caso.id)}>
            <FileText /> <span className="truncate">{caso.nombre}</span>
          </DropdownMenuItem>
        </>
      )}
    </RowActionsMenu>
  )
}

/* Guarantor View: quiénes comparten la cuenta, como en red.dev (CON-4076). */
export function Household() {
  const personas = [{ nombre: GUARANTOR, rol: 'Guarantor' }, ...DEPENDIENTES.map((nombre) => ({ nombre, rol: 'Dependent' }))]
  return (
    <section aria-labelledby="ledger-household" className={cn(TARJETA_PANEL, 'mt-4 p-4')}>
      <h2 id="ledger-household" className="text-[15px] font-bold text-ink">Household</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {personas.map((p) => (
          <li key={p.nombre} className={cn(TARJETA_INTERNA, 'flex min-w-0 items-center gap-3 p-3')}>
            <Avatar aria-hidden initials={inicialesDe(p.nombre)} size={36} />
            {/* El nombre lleva a la ficha de cada uno (ledger.md, 2026-11-19). */}
            <Link
              to={\`/patients/\${slug(p.nombre)}\`}
              title={p.nombre}
              className={cn(TOQUE_LINEA, 'text-dash-blue min-w-0 flex-1 truncate rounded-sm text-[13px] font-semibold underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue')}
            >
              {p.nombre}
            </Link>
            <Pill tone={p.rol === 'Guarantor' ? 'info' : 'neutral'} size="sm">{p.rol}</Pill>
          </li>
        ))}
      </ul>
    </section>
  )
}

const VISTAS = ['Patient view', 'Guarantor view'] as const
type Vista = (typeof VISTAS)[number]

/* Los tres botones de red.dev, en la fila del título y en azul; cada uno abre su drawer, el mismo de Billing (ledger.md, 2026-11-19). */
/* Sin permiso de postear en la Location, los tres quedan apagados con el motivo (canCreatePayment / canCreateAdjustment). */
export function AccionesLedger({ onAccion, className, children }: { onAccion: (tipo: TipoAjusteBilling) => void; className?: string; /** Otra acción de la pantalla, después de las tres (Create claim). */ children?: React.ReactNode }) {
  const { motivo } = usePermiso('create.ledgerTransaction', 'You do not have permission to post transactions on this ledger.')
  return (
    <div className={cn('grid w-full grid-cols-2 gap-2 max-sm:*:min-w-0 max-sm:*:px-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center', className)}>
      <Button size="md" motivo={motivo} onClick={() => onAccion('Patient Payment')}><Wallet /> Patient payment (-)</Button>
      <Button size="md" motivo={motivo} onClick={() => onAccion('Credit Adjustment')}><MinusCircle /> Credit adjustment (-)</Button>
      <Button size="md" motivo={motivo} onClick={() => onAccion('Charge Adjustment')}><PlusCircle /> Charge adjustment (+)</Button>
      {children}
    </div>
  )
}

type Metrica = { label: string; value: string; info: string; icon: LucideIcon }

export default function Ledger() {
  const { id = 'john-smith' } = useParams()
  const [movs, setMovs] = useState(MOVIMIENTOS)
  const sinLectura = avisoDe(usePermiso('read.ledgerTransaction', 'You do not have permission to view ledger transactions at this location.'))
  /* A qué cargo fue cada pago o ajuste: lo lee el detalle de la fila (Financial details, Applied transactions) y lo suma
     Apply credit. Ver ledger.md (2026-10-14). */
  const [aplicaciones, setAplicaciones] = useState(APLICACIONES)
  const [vista, setVista] = useState<Vista>('Patient view')
  const [accion, setAccion] = useState<TipoAjusteBilling | null>(null)
  /* Create claim, sólo con Manage Claim (CON-4224, CON-4225; claims.md). */
  const { puedeGestionar } = usePermisosClaims()
  const [creandoClaim, setCreandoClaim] = useState(false)
  const [pagina, setPagina] = useState(1)
  const [tamPagina, setTamPagina] = useState(10)
  const [expandidas, setExpandidas] = useState<string[]>([])
  const [ocultas, setOcultas] = useState<ColLedger[]>(() => (window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches ? OCULTAS_TABLET : OCULTAS_DE_ENTRADA))
  const alternarCol = (id: ColLedger) =>
    setOcultas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const [enModal, setEnModal] = useState<Fila | null>(null)
  /* La fila a la que se llegó desde el link de otra transacción: se resalta un momento. */
  const [resaltada, setResaltada] = useState<string | null>(null)
  const navegar = useNavigate()
  const [enCredito, setEnCredito] = useState<Fila | null>(null)
  const [menuDe, setMenuDe] = useState<string | null>(null)
  const anchos = useAnchoColumnas<ColLedger>(ANCHO_BASE)
  const refVisible = useAnchoVisible<HTMLDivElement>()
  /* Si la tabla no entra, el ⋮ queda fijo a la derecha con su línea, como en \`ui/data-table\` (ledger.md, 2026-12-11). */
  const [desborda, setDesborda] = useState(false)
  /* Celular: una card por movimiento, con las mismas columnas (figma/README.md, Celular, 2026-12-12). */
  const movil = useMedia('(max-width: 767px)')
  const fijo = desborda && !movil && 'sticky right-0 z-[1] -mr-4 w-14 self-stretch border-l border-line-row pr-4 pl-3'

  const alternarFila = (id: string) =>
    setExpandidas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  /* Aplicar crédito no genera un movimiento nuevo -esa plata ya está
     contada en el saldo desde que el Payment/Adjustment se registró-, sólo
     descuenta lo aplicado del remanente de la transacción de origen. */
  const aplicarCredito = (id: string, monto: number, porCargo: Record<string, number>) => {
    setMovs((prev) => prev.map((mv) =>
      mv.id === id ? { ...mv, creditoDisponible: Math.max((mv.creditoDisponible ?? 0) - monto, 0) } : mv,
    ))
    const hoy = formatMDY(new Date())
    setAplicaciones((p) => [...p, ...Object.entries(porCargo).map(([cargo, m], i) => ({ id: \`a-\${Date.now()}-\${i}\`, origen: id, cargo, fecha: hoy, monto: m }))])
    aviso.ok(\`\${moneda(monto)} of credit applied.\`)
    setEnCredito(null)
  }

  /* Una columna movida a mano se queda donde la dejaron. Las demás parten de su contenido más largo, ceden hasta su piso
     para que la tabla entre entera y, si sobra lugar, suman todas lo mismo (tablas parejas, design-system.md). */
  const tabla = useRef<HTMLDivElement>(null)
  const contenido = useContenidoColumnas(tabla)
  const estilo = (c: ColumnaLedger) => {
    const fijada = anchos.manual(c.id) !== undefined
    if (fijada) {
      return { width: anchos.ancho(c.id), minWidth: anchos.ancho(c.id), flexGrow: 0, flexShrink: 0 }
    }
    /* El piso nunca corta el encabezado. Cede en proporción a lo que tiene sobre su piso: todas llegan al piso juntas.
       × 1000: si los factores suman menos de 1, flex reparte sólo esa parte del sobrante y la tabla desborda (ledger.md, 2026-12-11). */
    const piso = Math.max(ANCHO_MINIMO[c.id], contenido[\`\${c.id}:enc\`] ?? 0)
    const base = Math.max(piso, contenido[c.id] ?? anchos.ancho(c.id))
    return { flex: \`1 \${(1000 * (base - piso)) / base} \${base}px\`, minWidth: piso }
  }
  const columnasVisibles = COLUMNAS.filter((c) => !ocultas.includes(c.id))
  const tituloCard = columnasVisibles.find((c) => c.elastica)
  const tipoCard = columnasVisibles.find((c) => c.id === 'tipo')
  const restoCard = columnasVisibles.filter((c) => c !== tituloCard && c !== tipoCard)
  const vistaCard = [...restoCard.filter((c) => A_LA_VISTA.includes(c.id)), ...restoCard.filter((c) => !A_LA_VISTA.includes(c.id))].slice(0, A_LA_VISTA.length)
  const datosCard = { vista: restoCard.filter((c) => vistaCard.includes(c)), plegadas: restoCard.filter((c) => !vistaCard.includes(c)) }
  useEffect(() => {
    const el = refVisible.current
    if (!el) return
    const medir = () => setDesborda(el.scrollWidth > el.clientWidth + 1)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [refVisible, columnasVisibles.length])

  /* + la flecha de la fila (16 y su gap). */
  const anchoMinimo = columnasVisibles.reduce(
    (a, c) => a + (anchos.manual(c.id) ?? ANCHO_MINIMO[c.id]), 0,
  ) + columnasVisibles.length * 12 + 16 + 24 + 28 + 12

  /* Ledger Bal. corre en orden de fecha sobre lo que muestra la vista (en Patient View, sólo lo del paciente: así la
     primera fila da el Patient balance), y la tabla va de lo más nuevo a lo más viejo (CON-3753, ledger.md 2026-11-12). */
  const enOrden = useMemo(() => {
    const fecha = (m: Movimiento) => new Date(m.fecha).getTime() || 0
    return movs.map((m, i) => ({ m, i })).sort((a, b) => fecha(a.m) - fecha(b.m) || a.i - b.i).map((x) => x.m)
  }, [movs])
  const conSaldoTotal = useMemo(() => filasDe(enOrden, aplicaciones), [enOrden, aplicaciones])
  const delaVista = useMemo(
    () => (vista === 'Guarantor view' ? conSaldoTotal : filasDe(enOrden.filter((m) => m.paciente === GUARANTOR), aplicaciones)),
    [conSaldoTotal, enOrden, vista, aplicaciones],
  )

  const filas = delaVista
  const paginas = Math.max(1, Math.ceil(filas.length / tamPagina))
  const paginaActual = Math.min(pagina, paginas)
  const filasPagina = filas.slice((paginaActual - 1) * tamPagina, paginaActual * tamPagina)

  /* "todas" es sobre lo que se ve en pantalla, no sobre la cuenta entera:
     abrir 26 filas de golpe en una tabla paginada no le sirve a nadie. */
  const todasAbiertas = filasPagina.length > 0 && filasPagina.every((m) => expandidas.includes(m.id))
  const hayAlgunaAbierta = filasPagina.some((m) => expandidas.includes(m.id))
  const expandirTodo = () =>
    setExpandidas((p) => [...new Set([...p, ...filasPagina.map((m) => m.id)])])
  const colapsarTodo = () =>
    setExpandidas((p) => p.filter((id) => !filasPagina.some((m) => m.id === id)))

  /* Las cuatro de red.dev con los textos de sus ⓘ; las tres primeras salen de CON-3753 / CON-3755 (ledger.md, 2026-11-12). */
  const stats: Metrica[] = useMemo(() => {
    const cuenta = vista === 'Guarantor view'
    const abiertos = delaVista.filter((m) => (m.pendiente ?? 0) > 0)
    const saldo = delaVista.reduce((a, m) => a + m.monto, 0)
    /* Con el reclamo pendiente, el paciente debe sólo lo que el seguro no cubriría. */
    const responsabilidad = abiertos.reduce(
      (a, m) => a + (m.pendiente ?? 0) * (m.estado === 'Pending' ? 1 - coberturaSeguro(m.codigo) : 1), 0,
    )
    const credito = delaVista.filter((m) => tieneCredito(m) && (cuenta || alcanceDe(m) === 'patient'))
      .reduce((a, m) => a + (m.creditoDisponible ?? 0), 0)
    return [
      cuenta
        ? { label: 'Guarantor balance', value: moneda(saldo), icon: House, info: 'Consolidated balance of the household ledger. A negative value means available credit.' }
        : { label: 'Patient balance', value: moneda(saldo), icon: UserRound, info: 'What the patient owes in this ledger. A negative value means available credit.' },
      cuenta
        ? { label: 'Guarantor responsibility', value: moneda(responsabilidad), icon: ShieldCheck, info: 'The portion of the household balance the guarantor is responsible for.' }
        : { label: 'Patient responsibility', value: moneda(responsabilidad), icon: ShieldCheck, info: 'The portion of the balance the patient is responsible for.' },
      { label: 'Unapplied credits', value: moneda(credito), icon: PlusCircle, info: cuenta ? 'Household credit that is still available.' : 'Credit originated by this patient that is still available.' },
      { label: 'Open charges', value: String(abiertos.length), icon: Receipt, info: 'Charges with a remaining balance greater than zero.' },
    ]
  }, [delaVista, vista])

  /* Lo guardado en el drawer entra a la tabla y, si aplicó algo, a qué cargos fue cada parte: así los cargos pagados dejan de
     figurar como abiertos y lo que quedó sin aplicar es crédito disponible (ledger.md, 2026-11-19). */
  const agregar = (m: Omit<Movimiento, 'id'>, aplicado: Record<string, number> = {}) => {
    const id = \`m-\${Date.now()}\`
    setMovs((p) => [...p, { ...m, id }])
    setAplicaciones((p) => [...p, ...Object.entries(aplicado).map(([cargo, monto], i) => ({ id: \`a-\${id}-\${i}\`, origen: id, cargo, fecha: m.fecha, monto }))])
  }

  const cargosDeLaCuenta = movs.filter((m) => m.tipo === 'Charge')
  /* El link a otra transacción (ledger.md, 2026-10-14): si está en la tabla con la búsqueda y el filtro de ahora, va a
     su página, la despliega y la resalta; si no, abre su registro. Nunca cambia los filtros. */
  const verTransaccion = (x: Movimiento) => {
    const i = filas.findIndex((f) => f.id === x.id)
    if (i < 0) return setEnModal(conSaldoTotal.find((f) => f.id === x.id) ?? null)
    setEnModal(null)
    setPagina(Math.floor(i / tamPagina) + 1)
    setExpandidas((p) => (p.includes(x.id) ? p : [...p, x.id]))
    setResaltada(x.id)
  }
  const abrirClinica = ({ caso, procedimiento }: { caso?: string; procedimiento?: string }) =>
    navegar(\`/patients/\${id}/clinical-mode?\${new URLSearchParams(caso ? { case: caso } : { procedure: procedimiento ?? '' })}\`)
  useEffect(() => {
    if (!resaltada) return
    document.getElementById(\`fila-\${resaltada}\`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const t = setTimeout(() => setResaltada(null), 1800)
    return () => clearTimeout(t)
  }, [resaltada])

  return (
    <div className={CONTENEDOR_PAGINA}>
      <PatientBreadcrumb name="John Smith" section="Ledger" />
      <div className="flex flex-col gap-5 lg:flex-row">
        <PatientSidePanel
          name="John Smith" initials="JS" section="Ledger"
          basePath={\`/patients/\${id}\`}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Al lado del título, sólo las acciones; la vista va en la barra de la tabla (ledger.md, 2026-11-20). */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <PageTitle>Ledger</PageTitle>
            <AccionesLedger onAccion={setAccion}>
              {puedeGestionar && <Button size="md" onClick={() => setCreandoClaim(true)}><Plus /> Create claim</Button>}
            </AccionesLedger>
          </div>

          {/* Una card por métrica, como Billing y Edit Account (\`ui/stat-card\`). El ancho lo decide el contenedor: con el
              menú y la ficha abiertos, cuatro en fila recién desde 896px (ledger.md, 2026-11-24). */}
          <div className="@container mt-4">
            <div className="grid grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-4">
              {stats.map((s) => <StatCard key={s.label} enFila {...s} />)}
            </div>
          </div>

          {/* \`skipDelayDuration={0}\`: sin esto Radix deja una ventana de gracia
              y al barrer la tabla el tooltip de la fila siguiente abre al
              instante -y alcanza a mostrar el contenido de la anterior-, que
              es el parpadeo que hacía imposible leerlo. */}
          {/* Sin read.ledgerTransaction la tabla sigue a la vista, con el aviso arriba (guía de permisos, Ledger 3517). */}
          {sinLectura && <Alert tone="warning" title="Read permission denied" className="mt-4">{sinLectura}</Alert>}
          <TooltipProvider delayDuration={500} skipDelayDuration={0}>
          {/* La tabla en su card, con Columns arriba a la derecha como red.dev; sin buscador ni filtro (no están en red.dev
              ni en CON-3753). Sin Export statement: no está en red.dev (ledger.md, 2026-11-20). */}
          <div className="mt-4 flex w-full flex-col overflow-hidden rounded-lg border border-line-row bg-surface lg:flex-1">
          {/* Pestañas a la izquierda, Columns en la otra punta, como Billing (ledger.md, 2026-11-20). */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-row px-4 py-2.5">
            <Tabs size="sm" className="shrink-0" aria-label="Ledger view" tabs={VISTAS} value={vista} onChange={(v) => { setVista(v); setPagina(1) }} />
            <div className="flex items-center gap-2">
            {filasPagina.length > 0 && (
              <BotonExpandirTodo todasAbiertas={todasAbiertas} hayAlgunaAbierta={hayAlgunaAbierta}
                onExpandirTodo={expandirTodo} onColapsarTodo={colapsarTodo} />
            )}
            <ColumnPicker
              size="sm"
              columnas={COLUMNAS}
              ocultas={ocultas}
              onToggle={alternarCol}
              onReset={() => setOcultas(OCULTAS_DE_ENTRADA)}
              porDefecto={OCULTAS_DE_ENTRADA}
            />
            </div>
          </div>
          <div ref={refVisible} data-tabla-scroll className="w-full overflow-x-auto lg:flex lg:flex-1 lg:flex-col">
            <div ref={tabla} style={{ minWidth: movil ? undefined : anchoMinimo }} className="lg:flex lg:flex-1 lg:flex-col">
              <div data-tabla-header className={cn('group/fila flex h-11 items-center gap-3 bg-surface-alt px-4 text-[11px] font-semibold text-ink-muted', movil && 'hidden')}>
                <span className="w-4 shrink-0" aria-hidden />
                {columnasVisibles.map((c, i) => (
                  <span
                    key={c.id}
                    data-col={c.id}
                    data-encabezado
                    data-elastica={c.elastica || undefined}
                    style={estilo(c)}
                    className={cn('relative flex items-center', c.derecha && 'justify-end')}
                  >
                    <span className="truncate">{c.label}</span>
                    <ManijaResize id={c.id} label={c.label} estado={anchos} indice={i} />
                  </span>
                ))}
                <span className={cn('relative flex w-7 shrink-0 items-center', fijo && cn(fijo, 'bg-surface-alt'))}><span className="sr-only">Actions</span></span>
              </div>

              {filasPagina.length === 0 ? (
                <EmptyState icon={Receipt} title="No ledger available for this patient because no financial transaction has been posted yet." />
              ) : (
                filasPagina.map((m) => {
                  const abierta = expandidas.includes(m.id)
                  return (
                  <div
                    key={m.id}
                    id={\`fila-\${m.id}\`}
                    className={cn(
                      'border-t border-line-row',
                      /* Barra azul de 4px al borde de las filas con crédito
                         sin aplicar; cubre también el detalle si se expande. */
                      tieneCredito(m) && 'relative before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-dash-blue',
                    )}
                  >
                    <FilaConTooltip m={m} abierta={abierta} callado={menuDe === m.id}>
                    <div
                      onClick={(e) => {
                        if ((e.target as HTMLElement).closest('[role="separator"]')) return
                        /* El botón "Apply credit" vive adentro de la celda de
                           Description -no tiene sentido un handler propio por
                           columna sólo para esto-, así que se intercepta acá
                           igual que el \`separator\` del resize de columnas. */
                        if ((e.target as HTMLElement).closest('[data-apply-credit]')) { setEnCredito(m); return }
                        alternarFila(m.id)
                      }}
                      className={cn(
                        'group/fila flex min-h-11 cursor-pointer items-center gap-3 px-4 py-3 text-[13px] text-ink-soft transition-colors duration-700 hover:bg-surface-muted max-md:items-start',
                        resaltada === m.id ? 'bg-dash-count-bg' : abierta && 'bg-surface-subtle',
                      )}
                    >
                      {/* Con teclado la fila se abre desde este botón: la fila tiene otros controles adentro (WCAG 4.1.2). */}
                      <button type="button" aria-expanded={abierta} aria-label={\`Toggle details for \${m.descripcion}\`}
                        onClick={(e) => { e.stopPropagation(); alternarFila(m.id) }}
                        className="-m-1 flex shrink-0 rounded p-1 focus-visible:outline-2 focus-visible:outline-dash-blue max-md:order-2 max-md:mt-0.5">
                        <RowChevron open={abierta} />
                      </button>
                      {movil ? (
                        /* La card de las tablas en celular: el tipo al lado del título, cuatro datos a la vista y el resto
                           al abrir la fila (ledger.md, 2026-12-14). */
                        <span className="flex min-w-0 flex-1 flex-col gap-2.5">
                          <span className="min-w-0 text-[14px] leading-relaxed font-semibold text-ink">
                            {tituloCard && <span data-col={tituloCard.id}>{tituloCard.celda(m)}</span>}
                            {tipoCard && '\\u2002'}
                            {tipoCard && <span data-col={tipoCard.id} className="inline-flex align-middle"><span className="sr-only">{tipoCard.label}: </span>{tipoCard.celda(m)}</span>}
                          </span>
                          <span className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                            {(abierta ? [...datosCard.vista, ...datosCard.plegadas] : datosCard.vista).map((c) => (
                              <span key={c.id} data-col={c.id} className="min-w-0">
                                <span className={cn(ROTULO_DATO, 'block truncate')}>{c.label}</span>
                                <span className="mt-0.5 block min-w-0">{c.celda(m)}</span>
                              </span>
                            ))}
                          </span>
                        </span>
                      ) : columnasVisibles.map((c) => (
                        <span
                          key={c.id}
                          data-col={c.id}
                          style={estilo(c)}
                          className={cn('relative', c.derecha && 'text-right', c.claseCelda)}
                        >
                          {c.celda(m)}
                        </span>
                      ))}
                      {/* El menú vive en un portal pero sus clics suben por React: se cortan acá para no abrir la fila. Las
                          teclas no: la fila ya ignora las que no son suyas, y cortarlas acá dejaba sin Escape al menú. */}
                      <span
                        className={cn('flex w-7 shrink-0 items-center justify-end max-md:order-3', fijo && cn(fijo, '-my-3 transition-colors duration-700 group-hover/fila:bg-surface-muted',
                          resaltada === m.id ? 'bg-dash-count-bg' : abierta ? 'bg-surface-subtle' : 'bg-surface'))}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <AccionesFila m={m} onAplicar={() => setEnCredito(m)} onAbrirCaso={(caso) => abrirClinica({ caso })}
                          onOpenChange={(open) => setMenuDe(open ? m.id : null)} />
                      </span>
                    </div>
                    </FilaConTooltip>
                    {abierta && (
                      <LedgerRowDetail
                        m={m}
                        aplicaciones={aplicaciones}
                        movimientos={movs}
                        onVerTransaccion={verTransaccion}
                        onAbrirClinica={abrirClinica}
                        onAplicarCredito={tieneCredito(m) ? () => setEnCredito(m) : undefined}
                      />
                    )}
                  </div>
                  )
                })
              )}

              {/* El pie de todas las tablas: "results", Rows per page y el paginador (tablas estandarizadas v2, 2026-11-24). */}
              <PieTabla
                className="sticky left-0 w-[var(--tabla-visible,100%)] px-3 lg:mt-auto"
                desde={filas.length ? (paginaActual - 1) * tamPagina + 1 : 0}
                hasta={(paginaActual - 1) * tamPagina + filasPagina.length}
                total={filas.length}
                pagina={paginaActual} paginas={paginas} onPagina={setPagina}
                filasPorPagina={tamPagina} onFilasPorPagina={(n) => { setTamPagina(n); setPagina(1) }}
              >
                {anchos.avisando && (
                  <span className="motion-safe:animate-[col-hint_2.4s_ease-in-out_both] hidden items-center gap-1.5 font-medium text-ink-muted lg:flex">
                    <MoveHorizontal className="size-3.5" /> Drag column edges to resize · double-click to reset
                  </span>
                )}
                {anchos.hayCambios && (
                  <button type="button" onClick={anchos.resetear} className="text-dash-blue hidden hover:underline lg:inline">
                    Reset column widths
                  </button>
                )}
              </PieTabla>
            </div>
          </div>
          </div>
          </TooltipProvider>
          {/* Household en las dos vistas, como red.dev (CON-4076), con link a la ficha de cada uno (ledger.md, 2026-11-19). */}
          <Household />
        </div>
      </div>

      {accion && (
        <PostPaymentDialog
          tipoInicial={accion}
          movs={movs}
          aplicaciones={aplicaciones}
          garante={GUARANTOR}
          dependientes={DEPENDIENTES}
          alcanceInicial={vista === 'Guarantor view' ? ALCANCE_GUARANTOR : GUARANTOR}
          providers={PROVIDERS_LEDGER}
          onClose={() => setAccion(null)}
          onGuardar={(m, ap) => { agregar(m, ap); aviso.ok(\`\${m.descripcion} of \${moneda(Math.abs(m.monto))} posted for \${m.paciente}.\`); setAccion(null) }}
        />
      )}
      {enModal && <LedgerRowModal key={enModal.id} m={enModal} aplicaciones={aplicaciones} movimientos={movs} onVerTransaccion={verTransaccion} onAbrirClinica={abrirClinica} onClose={() => setEnModal(null)} />}
      {creandoClaim && <CreateClaimDrawer onClose={() => setCreandoClaim(false)} />}
      {enCredito && (
        <AplicarCreditoModal
          m={enCredito}
          /* Lo que falta de cada cargo, no su monto original: lo ya pagado no se vuelve a cubrir. */
          cargos={cargosDeLaCuenta.filter((c) => c.paciente === enCredito.paciente && pendienteDe(c, aplicaciones) > 0).map((c) => ({ ...c, monto: pendienteDe(c, aplicaciones) }))}
          onClose={() => setEnCredito(null)}
          onAplicar={(monto, porCargo) => aplicarCredito(enCredito.id, monto, porCargo)}
        />
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};