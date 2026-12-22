import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext, useState, type ComponentType } from 'react'
import { ArrowRightLeft, FlaskConical, Pill as IconoPastilla, Plus, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Chip, ChipMas } from '@/components/ui/chip'
import { DataTable, TextCell, type DataTableColumn } from '@/components/ui/data-table'
import { FilterMenu, type FilterGroup } from '@/components/ui/filter-menu'
import { Pill } from '@/components/ui/pill'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { ItemsTarea, TONO_ESTADO, useAccionesTarea, type AccionUI } from '@/components/dashboard/tareas'
import { nombreMedicacion } from '@/data/recetas'
import { LabOrderDetail } from './LabOrderDetail'
import { PrescriptionDetail } from './PrescriptionDetail'
import { ReferralDetail } from './ReferralDetail'
import { cargarPermisos, usePermiso, useSede } from '@/lib/permisos'
import type { Grant } from '@/data/permisos'
import { asegurarRegistro, nuevoRegistro, procedimientosDeRegistro, proveedoresDerivacion, urge, useRegistros, type Registro, type TipoRegistro } from './registros'

/* Las pestañas Lab order, Prescription y Referral de Clinical Mode son el mismo panel: la tabla estándar (sólo *Filter*
   a la izquierda, como red.dev, y la acción New a la derecha: sin buscador ni filtro de fecha, Julián 2026-11-28), la
   fila que abre la ficha, el ⋮ con las acciones del estado (la máquina de \`dashboard/tareas\`; fuera de Pending, *Edit*
   apagado) y la ficha, que es una sola para New, Edit y la vista de sólo lectura. red.dev lista Prescription y Referral
   en cards; acá las tres van en tabla, como el resto de la app. Ver design-reference/figma/modulos/clinical-mode.md
   (2026-11-27 y 2026-11-28). */

type PropsFicha = { registro: Registro; nuevo?: boolean; onVolver: () => void; onAccion: (t: PendingTask, a: AccionUI) => void }

const fecha = (s: string) => s || '—'
const columnaEstado: DataTableColumn<Registro> = { key: 'estado', header: 'Status', width: 120, cell: (r) => <Pill tone={TONO_ESTADO[r.state] ?? 'info'}>{r.state}</Pill> }
const columnasFecha = (): DataTableColumn<Registro>[] => [
  { key: 'actualizado', header: 'Last update', width: 120, cell: (r) => fecha(r.updated) },
  { key: 'creado', header: 'Created date', width: 120, cell: (r) => fecha(r.register) },
  { key: 'vence', header: 'Expiration date', width: 130, cell: (r: Registro) => <span className={cn(urge(r) && 'font-semibold text-dash-bad-fg')}>{fecha(r.expiration)}</span> },
]
const proveedor = (header: string): DataTableColumn<Registro> => ({ key: 'proveedor', header, cell: (r) => <TextCell>{r.provider ?? '—'}</TextCell> })
const especialidadDe = (nombre?: string) => proveedoresDerivacion().find((p) => p.nombre === nombre)?.especialidad

/* Una lista en chips dentro de la fila: el primero y el resto detrás de "+N", que los despliega en la misma línea (como
   las franjas de Working hours, sin la ✕). Medicaciones de una receta y procedimientos de una orden o una derivación
   (clinical-mode.md, 2026-12-22). */
/* Qué filas tienen el "+N" abierto, en el panel: así la tabla se vuelve a dibujar y mide los chips abiertos. */
const ChipsAbiertos = createContext<{ abiertos: string[]; abrir: (id: string) => void }>({ abiertos: [], abrir: () => {} })

function ChipsCelda({ fila, items, que }: { fila: string; items: { id: string; texto: string; titulo?: string }[]; que: string }) {
  const { abiertos, abrir } = useContext(ChipsAbiertos)
  const abierto = abiertos.includes(fila)
  if (!items.length) return <>—</>
  const visibles = abierto ? items : items.slice(0, 1)
  return (
    /* La columna mide los chips enteros y crece si hay lugar; si no entran, bajan de renglón (y uno solo muy largo se corta). */
    <span data-chips className="flex min-w-0 flex-wrap items-center gap-1.5">
      {visibles.map((x) => <Chip key={x.id} title={x.titulo ?? x.texto} className="min-w-0">{x.texto}</Chip>)}
      {items.length > visibles.length && (
        <ChipMas
          n={items.length - visibles.length} label={\`Show \${items.length - visibles.length} more \${que}: \${items.slice(1).map((x) => x.texto).join(', ')}\`}
          onClick={(e) => { e.stopPropagation(); abrir(fila) }}
        />
      )}
    </span>
  )
}
const medicaciones = (r: Registro) => (r.receta?.medicaciones ?? []).map((m) => ({ id: String(m.id), texto: nombreMedicacion(m) }))
/* El código en el chip y el nombre en el tooltip: la columna queda corta (Julián, 2026-12-22). */
const procedimientos = (r: Registro) => procedimientosDeRegistro(r).map((p) => ({ id: p.id, texto: p.codigo, titulo: \`\${p.codigo} · \${p.nombre}\` }))
const columnaProcedimientos: DataTableColumn<Registro> = { key: 'procedimientos', header: 'Procedures', cell: (r) => <ChipsCelda fila={\`\${r.id}:procedimientos\`} items={procedimientos(r)} que="procedures" /> }

const CONFIG: Record<TipoRegistro, {
  /** Además de Status y Provider, Lab order filtra por laboratorio (CON-2219). */
  grupoExtra?: { titulo: string; de: (r: Registro) => string }
  nombre: string
  plural: string
  icono: LucideIcon
  estados: string[]
  Ficha: ComponentType<PropsFicha>
  columnas: DataTableColumn<Registro>[]
  /** Qué nombra a la fila para el lector de pantalla. */
  rotulo: (r: Registro) => string
  crear: Grant
}> = {
  'Lab orders': {
    nombre: 'lab order', plural: 'lab orders', icono: FlaskConical, Ficha: LabOrderDetail, crear: 'create.labOrder',
    grupoExtra: { titulo: 'Laboratory', de: (r) => r.lab?.laboratorio ?? '' },
    estados: ['Pending', 'Requested', 'Delayed', 'Delivered', 'Rejected', 'Cancelled'],
    columnas: [proveedor('Provider'), { key: 'laboratorio', header: 'Laboratory', cell: (r) => <TextCell>{r.lab?.laboratorio || '—'}</TextCell> }, columnaProcedimientos, columnaEstado, ...columnasFecha()],
    rotulo: (r) => \`lab order for \${r.lab?.laboratorio || r.person}, \${r.state}, created \${r.register}\`,
  },
  Prescriptions: {
    nombre: 'prescription', plural: 'prescriptions', icono: IconoPastilla, Ficha: PrescriptionDetail, crear: 'create.prescription',
    estados: ['Pending', 'Active', 'Expired', 'Cancelled'],
    columnas: [
      proveedor('Provider'),
      { key: 'medicacion', header: 'Medication', cell: (r) => <ChipsCelda fila={\`\${r.id}:medicaciones\`} items={medicaciones(r)} que="medications" /> },
      columnaEstado, ...columnasFecha(),
    ],
    rotulo: (r) => \`prescription of \${r.receta?.medicaciones.map(nombreMedicacion).join(', ') || r.person}, \${r.state}, created \${r.register}\`,
  },
  Referrals: {
    nombre: 'referral', plural: 'referrals', icono: ArrowRightLeft, Ficha: ReferralDetail, crear: 'create.referral',
    estados: ['Pending', 'Requested', 'Completed', 'Rejected', 'Cancelled'],
    columnas: [
      proveedor('Referring provider'),
      { key: 'derivado', header: 'Referred provider', cell: (r) => (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-ink">{r.derivacion?.proveedor || '—'}</span>
          {especialidadDe(r.derivacion?.proveedor) && <span className="truncate text-[11px]">{especialidadDe(r.derivacion?.proveedor)}</span>}
        </span>
      ) },
      /* CON-2976: los procedimientos derivados, como en Lab order (Julián, 2026-12-22). */
      columnaProcedimientos,
      /* CON-2609: Referral date, provider referido, provider creador y Status; el vencimiento, como la lista de red.dev. */
      columnaEstado, ...columnasFecha(),
    ],
    rotulo: (r) => \`referral to \${r.derivacion?.proveedor || r.person}, \${r.state}, created \${r.register}\`,
  },
}

type Vista = { modo: 'lista' } | { modo: 'ficha'; id: string } | { modo: 'nuevo'; borrador: Registro }

export function RegistrosPanel({ kind, paciente, pacienteId, tarea, maximo }: {
  kind: TipoRegistro
  /** El paciente de Clinical Mode: a su nombre quedan los registros nuevos (y su PDF). */
  paciente?: string
  pacienteId?: string
  /** La tarea de Pending Task que abrió Complete this task: entra directo a su ficha (CON-2643). */
  tarea?: PendingTask
  /** Cuántos registros mostrar como mucho (Storybook). */
  maximo?: number
}) {
  const c = CONFIG[kind]
  const [chipsAbiertos, setChipsAbiertos] = useState<string[]>([])
  const [vista, setVista] = useState<Vista>(() => {
    asegurarRegistro(tarea)
    return tarea?.id ? { modo: 'ficha', id: tarea.id } : { modo: 'lista' }
  })
  const [estados, setEstados] = useState<string[]>([])
  const [proveedores, setProveedores] = useState<string[]>([])
  const [extras, setExtras] = useState<string[]>([])
  const todos = useRegistros(kind)
  const registros = maximo === undefined ? todos : todos.slice(0, maximo)
  const acciones = useAccionesTarea({ paciente: tarea?.patientId })
  const { sede } = useSede()
  const crear = usePermiso(c.crear, \`You don't have permission to create \${c.plural}.\`)
  const aLista = () => setVista({ modo: 'lista' })
  /* Edit abre la ficha acá mismo; el resto pasa por la pregunta de su acción. */
  const hacer = (t: PendingTask, a: AccionUI) => (a === 'Edit' && t.id ? setVista({ modo: 'ficha', id: t.id }) : acciones.hacer(t, a))

  if (vista.modo === 'nuevo') return <c.Ficha registro={vista.borrador} nuevo onVolver={aLista} onAccion={hacer} />

  const abierto = vista.modo === 'ficha' ? registros.find((r) => r.id === vista.id) : undefined
  /* Borrado desde su ⋮: ya no hay ficha que mostrar, vuelve a la lista. */
  if (vista.modo === 'ficha' && !abierto) { aLista(); return null }
  if (abierto) {
    return (
      <>
        {/* Otro estado, otra ficha: lo que no se guardó antes de Cancel o Delete no queda a la vista como si estuviera. */}
        <c.Ficha key={\`\${abierto.id}-\${abierto.state}\`} registro={abierto} onVolver={aLista} onAccion={hacer} />
        {acciones.dialogo}
      </>
    )
  }

  /* En Clinical Mode nada de esto pide un encuentro abierto: ni New, ni editar, ni las acciones (Julián, 2026-11-27). */
  const nuevo = <Button size="md" motivo={crear.motivo} onClick={() => setVista({ modo: 'nuevo', borrador: nuevoRegistro(kind, tarea ? { person: tarea.person, initials: tarea.initials, patientId: tarea.patientId } : paciente ? { person: paciente, patientId: pacienteId, initials: paciente.split(/\\s+/).map((x) => x[0]).join('').slice(0, 2).toUpperCase() } : undefined) })}><Plus /> New {c.nombre}</Button>
  const visibles = registros.filter((r) =>
    (!estados.length || estados.includes(r.state))
    && (!proveedores.length || proveedores.includes(r.provider ?? ''))
    && (!extras.length || extras.includes(c.grupoExtra?.de(r) ?? '')))
  const contar = (de: (r: Registro) => string) => (v: string) => ({ value: v, count: registros.filter((r) => de(r) === v).length })
  const unicos = (de: (r: Registro) => string) => [...new Set(registros.map(de).filter(Boolean))].sort()
  /* Los grupos del Filters de red.dev: Status y Provider en los tres, Laboratory en Lab order. Referral sólo Status. */
  const grupos: FilterGroup[] = [
    { title: 'Status', options: c.estados.map(contar((r) => r.state)), value: estados, onChange: setEstados },
    ...(c.grupoExtra ? [{ title: c.grupoExtra.titulo, options: unicos(c.grupoExtra.de).map(contar(c.grupoExtra.de)), value: extras, onChange: setExtras }] : []),
    ...(kind !== 'Referrals' ? [{ title: 'Provider', options: unicos((r) => r.provider ?? '').map(contar((r) => r.provider ?? '')), value: proveedores, onChange: setProveedores }] : []),
  ]
  return (
    <ChipsAbiertos.Provider value={{ abiertos: chipsAbiertos, abrir: (id) => setChipsAbiertos((v) => [...v, id]) }}>
    <div>
      <DataTable
        columns={c.columnas}
        rows={visibles}
        rowKey={(r) => r.id}
        rowLabel={c.rotulo}
        toolbarStart={<FilterMenu label={\`Filter \${c.plural}\`} groups={grupos} align="start" />}
        actions={nuevo}
        rowActionsLoad={(r) => cargarPermisos(\`\${sede}:\${r.id}\`)}
        rowActions={(r) => (
          /* A la ficha se entra sólo desde el ⋮ (Julián, 2026-11-28): Edit siempre, fuera de Pending en sólo lectura (README, botoneras). */
          /* El documento, en el ⋮ como View PDF cuando ya existe; sin columna propia (Julián, 2026-12-22). */
          <ItemsTarea task={r} onAccion={hacer} pdf />
        )}
        pageSize={10}
        empty={registros.length === 0
          ? { icon: c.icono, title: \`No \${c.plural} yet\`, detail: \`New \${c.plural} for this patient will show up here.\` }
          : { icon: c.icono, title: \`No \${c.plural} match the current filters\`, detail: 'Try different filters.' }}
      />
      {acciones.dialogo}
    </div>
    </ChipsAbiertos.Provider>
  )
}
`})))()}export{n,i as r,r as t};