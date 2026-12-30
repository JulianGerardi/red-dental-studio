import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext, useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen, PanelTopClose, PanelTopOpen, Pencil, Power, PowerOff, Search, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Pill, type PillTone } from '@/components/ui/pill'
import { SearchInput } from '@/components/ui/search-input'
import { EmptyState } from '@/components/ui/empty-state'
import { RowActionsItems, RowActionsMenu } from '@/components/ui/row-actions-menu'
import { TARJETA_PANEL, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { useMedia } from '@/lib/media'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'

/* Patrón común de Coverage tables y Consent templates: lista a la izquierda y editor a la derecha, en dos cards. Ver
   settings-billing.md y consents.md (2026-11-24, estandarización). */

/* Lista de 340 px y el editor con el resto; en angosto, o con la lista plegada, una debajo de la otra. Va dentro de un
   \`@container\`. */
export const GRILLA_LISTA_EDITOR = 'mt-5 grid grid-cols-1 items-start gap-5 @3xl:[&:not(:has([data-lista-plegada]))]:grid-cols-[340px_minmax(0,1fr)]'

/* La lista se pliega en una tira de cards compactas: el editor gana el ancho y se sigue pasando de una card a otra.
   Arranca plegada debajo de 1024 y lo elegido a mano se recuerda mientras dure la sesión (settings-billing.md, 2026-12-11). */
const plegadas = new Map<string, boolean>()
const oyentes = new Set<() => void>()
export function useListaPlegada(clave: string, sinElegir = false) {
  const angosto = useMedia('(max-width: 1023px)')
  /* Celular sin nada elegido: la lista arranca abierta; plegada, la pantalla queda vacía (figma/README.md, Celular). */
  const abierta = useMedia('(max-width: 767px)') && sinElegir
  const guardada = useSyncExternalStore((f) => { oyentes.add(f); return () => { oyentes.delete(f) } }, () => plegadas.get(clave))
  const plegar = (v?: boolean) => { if (v === undefined) plegadas.delete(clave); else plegadas.set(clave, v); oyentes.forEach((f) => f()) }
  return [guardada ?? (angosto && !abierta), plegar, angosto] as const
}
const ListaPlegada = createContext({ compacto: false, alElegir: () => {} })

/* La lista plegada: el botón que la abre y la tira de chips, que se desliza de costado. */
export function TiraLista({ titulo, onAbrir, children }: { titulo: string; onAbrir: () => void; children: ReactNode }) {
  const angosto = useMedia('(max-width: 1023px)')
  const tira = useRef<HTMLUListElement>(null)
  useTiraDeslizable(tira, '[aria-current]', titulo)
  const Abrir = angosto ? PanelTopOpen : PanelLeftOpen
  return (
    <section aria-label={titulo} data-lista-plegada className={cn(TARJETA_PANEL, 'flex min-w-0 items-center gap-2 p-2 sm:px-3')}>
      <Button variant="secondary" size="lg" aria-expanded={false} aria-label={\`Show the \${titulo.toLowerCase()} list\`} onClick={onAbrir} className="shrink-0 px-3">
        <Abrir /> <span className="max-sm:hidden">List</span>
      </Button>
      <ul ref={tira} aria-label={titulo} className="tira-desliza flex min-w-0 flex-1 items-center gap-2 overflow-x-auto p-1">{children}</ul>
    </section>
  )
}

/* Un ítem de la tira: una card de un renglón con el nombre y su estado, sin ⋮ (las acciones están en la lista abierta). */
export function ChipLista({ nombre, estado, elegido, apagado, to, onElegir, etiqueta, icono }: {
  nombre: string
  estado: EstadoLista
  elegido: boolean
  /** En gris: un ítem inactivo. */
  apagado?: boolean
  to?: string
  onElegir?: () => void
  etiqueta?: string
  icono?: ReactNode
}) {
  /* La elegida queda a la vista. */
  const item = useRef<HTMLLIElement>(null)
  useLayoutEffect(() => {
    const li = item.current, t = li?.parentElement
    if (elegido && li && t) t.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - t.clientWidth / 2, behavior: 'smooth' })
  }, [elegido])
  const chip = cn(
    'flex h-9 max-w-[280px] items-center md:pointer-coarse:h-10 gap-2 rounded-lg border px-3 text-[13px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-dash-blue',
    elegido ? TARJETA_SELECCIONADA : 'border-line bg-surface hover:bg-surface-muted', apagado ? 'text-ink-muted' : 'text-ink',
  )
  const dentro = <><span className="contents *:mt-0">{icono}</span><span className="truncate">{nombre}</span><Pill tone={estado.tono} size="sm">{estado.nombre}</Pill></>
  return (
    <li ref={item} className="shrink-0">
      {to
        ? <Link to={to} aria-current={elegido ? 'page' : undefined} aria-label={etiqueta} className={chip}>{dentro}</Link>
        : <button type="button" onClick={onElegir} aria-current={elegido || undefined} aria-label={etiqueta} className={chip}>{dentro}</button>}
    </li>
  )
}
/* La card del editor: el pie (PieEditor) cuenta con este padding. */
export const TARJETA_EDITOR = cn(TARJETA_PANEL, 'flex min-w-0 flex-col gap-4 p-4 sm:p-5')
/* "Nada elegido" sólo con las dos columnas: apilado, abajo de la lista, decía "from the list on the left" (README, Responsive, 2026-12-01). */
export const TARJETA_EDITOR_VACIO = cn(TARJETA_EDITOR, 'hidden @3xl:flex')

/** Va en la grilla. Apilado (celular), al elegir otro ítem baja hasta el editor: si no, el cambio queda fuera de la pantalla. */
export function useEditorALaVista(id: string | undefined) {
  const ref = useRef<HTMLDivElement>(null)
  const previo = useRef(id)
  useEffect(() => {
    if (id === previo.current) return
    previo.current = id
    const el = ref.current?.lastElementChild
    if (el && id && el.getBoundingClientRect().top > window.innerHeight * 0.6) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [id])
  return ref
}

/* El panel de la izquierda: título, buscador (con Filter al lado si hay), pestañas si hay y la lista. */
/* Sin título visible: lo dice la página (README, 2026-11-30); queda como nombre accesible. */
export function PanelLista({ titulo, q, onQ, placeholder, filtro, pestanas, vacio, sinElegir, children }: {
  titulo: string
  q: string
  onQ: (v: string) => void
  placeholder: string
  /** Al lado del buscador: Filter en Consents. */
  filtro?: ReactNode
  /** Debajo del buscador: Percentage / Copayment en Coverage. */
  pestanas?: ReactNode
  /** Sin coincidencias. */
  vacio: boolean
  /** No hay ítem elegido: en celular la lista arranca abierta. */
  sinElegir?: boolean
  children: ReactNode
}) {
  const [plegada, plegar, angosto] = useListaPlegada(titulo, sinElegir)
  /* Apilada, elegir un ítem de la lista abierta la vuelve a plegar: si no, el editor queda debajo de toda la lista. */
  const ctx = { compacto: plegada, alElegir: () => { if (angosto) { onQ(''); plegar() } } }
  const Cerrar = angosto ? PanelTopClose : PanelLeftClose
  if (plegada) return (
    <ListaPlegada.Provider value={ctx}>
      <TiraLista titulo={titulo} onAbrir={() => plegar(false)}>
        {vacio ? <li className="px-2 text-[13px] text-ink-muted">No matching results</li> : children}
      </TiraLista>
    </ListaPlegada.Provider>
  )
  return (
    <ListaPlegada.Provider value={ctx}>
      <section aria-label={titulo} className={cn(TARJETA_PANEL, 'flex flex-col gap-3 p-4 sm:p-5')}>
        <div className="flex items-center gap-2">
          <SearchInput size="sm" value={q} onChange={onQ} placeholder={placeholder} aria-label={placeholder} clearable className="sm:max-w-none" />
          {filtro}
          <Button variant="secondary" size="lg" iconOnly aria-expanded aria-label={\`Collapse the \${titulo.toLowerCase()} list\`} onClick={() => { onQ(''); plegar(true) }}><Cerrar /></Button>
        </div>
        {pestanas}
        <ul aria-label={titulo} className="-m-1 flex max-h-[560px] flex-col gap-2 overflow-y-auto p-1">
          {vacio ? <li><EmptyState icon={Search} title="No matching results" className="py-6" /></li> : children}
        </ul>
      </section>
    </ListaPlegada.Provider>
  )
}

/* Un estado con otro nombre que Active / Inactive (Archived en Fee schedules), con el tono de su pill. */
export type EstadoLista = { nombre: string; tono: PillTone }
const pillEstado = (activo: boolean, estado?: EstadoLista) =>
  estado ?? { nombre: activo ? 'Active' : 'Inactive', tono: activo ? 'success' as const : 'neutral' as const }

/* Un ítem de la lista: nombre y ⋮ en la primera línea, estado y datos secundarios debajo. Se abre con \`to\` (ruta) u
   \`onElegir\`. El menú: Activate o Deactivate y, después de una línea, Delete en rojo; \`acciones\` lo reemplaza. */
export function ItemLista({ nombre, activo, estado, elegido, to, onElegir, extra, onAlternar, onBorrar, onEditar, acciones, bloqueado, abierto, etiqueta, sinMenu, icono }: {
  nombre: string
  activo: boolean
  /** La pill cuando no es Active / Inactive: los estados de un fee schedule. */
  estado?: EstadoLista
  elegido: boolean
  to?: string
  onElegir?: () => void
  /** Debajo del nombre, después del estado: System, cantidad de procedimientos, Default. */
  extra?: ReactNode
  onAlternar?: () => void
  onBorrar?: () => void
  /** Edit primero en el ⋮ (guía de botoneras); Consents no lo lleva: la plantilla se edita al elegirla. */
  onEditar?: () => void
  /** Los ítems del ⋮ en lugar de Activate / Delete (Fee schedules: Inactive y Archive). */
  acciones?: ReactNode
  /** El motivo por el que no se puede activar, desactivar ni borrar (un template System): las acciones quedan deshabilitadas. */
  bloqueado?: string
  /** Sólo para las stories: deja el menú abierto. */
  abierto?: boolean
  /** El nombre para el lector de pantalla, si no alcanza con el texto (Treatment plan: "caso, estado"). */
  etiqueta?: string
  /** Sin ⋮: un ítem que no es un registro (Unassigned items en Treatment plan). */
  sinMenu?: boolean
  /** Antes del nombre (el marcador del caso en Treatment plan). */
  icono?: ReactNode
}) {
  const { compacto, alElegir } = useContext(ListaPlegada)
  if (compacto) return <ChipLista nombre={nombre} estado={pillEstado(activo, estado)} elegido={elegido} apagado={!activo} to={to} onElegir={onElegir} etiqueta={etiqueta} icono={icono} />
  const contenido = (
    <>
      <span className={cn('flex w-full items-start gap-2 text-sm font-semibold', activo ? 'text-ink' : 'text-ink-muted')}>{icono}<span className="line-clamp-2 min-w-0 flex-1">{nombre}</span></span>
      <span className="flex flex-wrap items-center gap-1.5">
        <Pill tone={pillEstado(activo, estado).tono} size="sm">{pillEstado(activo, estado).nombre}</Pill>
        {extra}
      </span>
    </>
  )
  const area = 'flex min-w-0 flex-1 flex-col items-start gap-1.5 text-left focus-visible:outline-none'
  return (
    <li
      className={cn(
        'flex items-start gap-2 rounded-lg border py-2.5 pr-2 pl-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-dash-blue/40',
        elegido ? TARJETA_SELECCIONADA : 'border-line bg-surface hover:bg-surface-muted',
      )}
    >
      {to ? (
        <Link to={to} onClick={alElegir} aria-current={elegido ? 'page' : undefined} aria-label={etiqueta} className={area}>{contenido}</Link>
      ) : (
        <button type="button" onClick={() => { onElegir?.(); alElegir() }} aria-current={elegido || undefined} aria-label={etiqueta} className={area}>{contenido}</button>
      )}
      {!sinMenu && <RowActionsMenu label={nombre} abierto={abierto} className="-my-0.5">
        {acciones ?? <>
        <RowActionsItems items={[
          ...(onEditar ? [{ label: 'Edit', icon: Pencil, onSelect: onEditar }] : []),
          { label: activo ? 'Deactivate' : 'Activate', icon: activo ? PowerOff : Power, onSelect: onAlternar, motivo: bloqueado || undefined },
          { label: 'Delete', icon: Trash2, onSelect: onBorrar, motivo: bloqueado || undefined },
        ]} />
        </>}
      </RowActionsMenu>}
    </li>
  )
}

/* El título del editor: el nombre del ítem elegido (o "New …") con su estado al lado (README, "Breadcrumb y título"). */
export function EncabezadoEditor({ titulo, activo, estado, extra }: { titulo: string; activo?: boolean; estado?: EstadoLista; extra?: ReactNode }) {
  const pill = activo !== undefined || estado ? pillEstado(activo ?? false, estado) : undefined
  return (
    <div className="flex flex-wrap items-center gap-2">
      <h2 className="text-[15px] font-bold text-ink">{titulo}</h2>
      {pill && <Pill tone={pill.tono} size="sm">{pill.nombre}</Pill>}
      {extra}
    </div>
  )
}

/* El pie del editor, fijo abajo mientras se baja: a la izquierda lo que no cierra (Preview), a la derecha Cancel y Save. */
export function PieEditor({ izquierda, onCancelar, onGuardar, etiquetaGuardar = 'Save', secundario, motivo, ocupado }: {
  izquierda?: ReactNode
  onCancelar: () => void
  onGuardar: () => void
  /** Otra acción principal: Publish en el Draft de un fee schedule. */
  etiquetaGuardar?: string
  /** Entre Cancel y la principal: Save draft. */
  secundario?: ReactNode
  /** La principal no se puede y el porqué ya está a la vista: la apaga y lo repite en un tooltip (Import fees, CON-4325). */
  motivo?: string
  /** Esperando al servidor: apaga los botones. */
  ocupado?: boolean
}) {
  return (
    <div className="sticky bottom-(--barra-inferior,0px) z-10 -mx-4 -mb-4 flex flex-wrap items-center justify-end gap-3 rounded-b-lg border-t border-line bg-surface px-4 py-3 sm:-mx-5 sm:-mb-5 sm:px-5">
      {izquierda && <div className="mr-auto">{izquierda}</div>}
      {/* En celular los tres no entran: el secundario va arriba a lo ancho y Cancel queda junto a la principal (README, Responsive, 2026-12-01). */}
      <div className="flex min-w-0 flex-1 flex-wrap gap-3 sm:flex-none sm:flex-nowrap [&>span]:flex-1 sm:[&>span]:order-3 sm:[&>span]:flex-none">
        {secundario && <div className="w-full *:w-full sm:order-2 sm:w-auto">{secundario}</div>}
        <Button variant="secondary" className="flex-1 px-3 sm:order-1 sm:flex-none sm:px-6" disabled={ocupado} onClick={onCancelar}>Cancel</Button>
        <Button className="flex-1 px-3 sm:order-3 sm:flex-none sm:px-6" disabled={ocupado} motivo={motivo} onClick={onGuardar}>{etiquetaGuardar}</Button>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};