import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useContext, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  House, Users, CalendarRange, CreditCard,
  MessageSquare, Phone, Files, ChartPie, CircleHelp, Settings, PanelLeftClose, PanelLeftOpen,
  ChevronRight, ChevronDown, Bot, type LucideIcon,
} from 'lucide-react'
import { SETTINGS_NAV } from '@/data/settings-nav'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { CAJA_ICONO } from '@/lib/estilos'
import { Deslizador, useHoverFluido, useIndicador } from '@/lib/movimiento'
import { NavigationPreview } from './navigation-preview'
import logoBlanco from '@/assets/logo-confidentally-blanco.png'
import nombreBlanco from '@/assets/nombre-confidentally-blanco.png'

/* Botón de ícono sobre el azul del logo. */
const BOTON_LOGO = 'flex size-8 shrink-0 items-center justify-center rounded-md text-white transition-colors outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70'

type NavItem = { to: string; label: string; icon: LucideIcon; end?: boolean }

/* Con el rail colapsado los ítems son sólo un ícono: el nombre sale en un
   tooltip al costado. Expandido no hace falta -el label ya se ve-. Reemplaza
   al \`title\` nativo, que tardaba en aparecer y se veía distinto al resto de la
   app. Settings queda afuera a propósito: al pasar el mouse ya abre su menú
   flotante en ese mismo lugar. */
export function ConTooltip({
  label, mostrar, abierto, children,
}: {
  label: string
  mostrar: boolean
  /** Deja el tooltip abierto sin pasar el mouse (para documentarlo). */
  abierto?: boolean
  children: React.ReactElement
}) {
  if (!mostrar) return children
  return (
    <Tooltip open={abierto || undefined}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10} className="bg-tooltip text-white">{label}</TooltipContent>
    </Tooltip>
  )
}

/* Figma 3605:56447 "Sidebar Rail (Collapsed Icons)".
   Rail 58px en blanco (el Figma lo trae en #fafafa; cambio de Julián, header-sidebar.md),
   bloque de logo 64px en #1a4da9 (un azul más oscuro que el primario #1d56bc, que es el del ítem activo).
   Los ítems van 32×32 con pitch de 50px → gap de 18. */
const NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: House, end: true },
  { to: '/patients', label: 'Patients', icon: Users },
  { to: '/scheduling', label: 'Scheduling', icon: CalendarRange },
  { to: '/billing', label: 'Billing', icon: CreditCard },
  { to: '/message', label: 'Message', icon: MessageSquare },
  { to: '/contacts', label: 'Contacts', icon: Phone },
  { to: '/documents', label: 'Documents', icon: Files },
  { to: '/reports', label: 'Reports', icon: ChartPie },
  { to: '/help', label: 'Help', icon: CircleHelp },
]

/* En el celular estos cuatro están en la barra de abajo (AppShell): la hoja del menú trae el resto. */
const EN_LA_BARRA = ['/', '/patients', '/scheduling', '/billing']

export function Sidebar({
  expanded,
  onClose,
  onToggle,
  onConfibot,
}: {
  expanded: boolean
  onClose?: () => void
  /** Colapsar / expandir desde el bloque del logo. */
  onToggle?: () => void
  /** Celular: Confibot no tiene pestaña en el borde y va como una fila de la hoja (header-sidebar.md, 2026-12-12). */
  onConfibot?: () => void
}) {
  const { pathname } = useLocation()
  const vista = useContext(NavigationPreview)

  /* Mismo criterio que el \`isActive\` de NavLink. Se calcula acá y no con la
     función de \`className\` de NavLink porque el tooltip envuelve al link con
     \`asChild\`, y Radix Slot no sabe combinar una \`className\` que es función:
     la pasa como texto y el link perdía todos sus estilos. */
  const activa = (to: string, end?: boolean) =>
    pathname === to || (!end && pathname.startsWith(to) && pathname.charAt(to.length) === '/')

  /* En mobile el panel siempre está abierto de ancho completo, así que los
     ítems van con label; el modo icono es sólo para el rail de escritorio. */
  const item = (active: boolean) =>
    cn(
      'flex items-center rounded-md text-sm font-medium transition-colors',
      'mx-3 gap-3 px-3 py-2',
      expanded ? '' : 'md:mx-0 md:size-8 md:justify-center md:px-0 md:py-0',
      active ? 'bg-dash-blue text-white' : 'text-dash-muted hover:bg-surface-muted',
    )
  /* Las rutas no pintan su fondo: el activo y el hover son fondos que se deslizan (lib/movimiento). */
  const itemFluido = (active: boolean) =>
    cn(
      'relative flex items-center rounded-md text-sm font-medium transition-colors duration-(--duracion-media)',
      'mx-3 gap-3 px-3 py-2',
      expanded ? '' : 'md:mx-0 md:size-8 md:justify-center md:px-0 md:py-0',
      active ? 'text-white' : 'text-dash-muted',
    )
  const lista = useRef<HTMLElement>(null)
  const indicador = useIndicador(lista, '[aria-current="page"]', \`\${pathname}\${expanded}\`)
  const hover = useHoverFluido(lista, '[data-fluido]')
  const sobreActivo = !!hover.resaltado.current?.matches('[aria-current="page"], [aria-pressed="true"]')

  return (
    <TooltipProvider delayDuration={100}>
      {/* Fondo del panel en mobile. Arriba de md el rail es parte del layout. */}
      {expanded && (
        <div
          onClick={onClose}
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/40 max-md:top-0 md:top-0 xl:hidden"
          aria-hidden
        />
      )}
      {/* En tablet el rail expandido va encima del contenido: este hueco de 58 le guarda el lugar (README, Responsive · tablet). */}
      {expanded && <div aria-hidden className="hidden w-[58px] shrink-0 md:max-xl:block" />}

      <aside
        aria-label="App"
        className={cn(
          /* El scroll va sólo en mobile: en desktop un overflow acá recorta el
             menú flotante de Settings, que se sale del ancho del rail. */
          'flex flex-col bg-surface transition-[width,transform,visibility] duration-200 max-md:h-[calc(100svh-4rem)] md:h-svh',
          'max-md:overflow-y-auto md:overflow-visible',
          /* Mobile: panel fijo que entra desde la izquierda, debajo del header (su botón Menu pasa a X, como ui.shadcn.com).
             Sigue en 234: tapa el contenido en vez de correrlo. */
          'fixed top-16 left-0 z-50 w-[234px] md:top-0',
          expanded ? 'translate-x-0' : '-translate-x-full',
          /* Celular: hoja que sube desde la barra de abajo, con los destinos que no están en ella (header-sidebar.md, 2026-12-12). */
          'max-md:inset-x-0 max-md:top-auto max-md:bottom-(--barra-inferior) max-md:h-auto max-md:max-h-[calc(100svh-var(--barra-inferior)-4rem)] max-md:w-full max-md:rounded-t-2xl max-md:pt-3 max-md:shadow-floating',
          expanded ? 'max-md:translate-y-0' : 'max-md:invisible max-md:translate-x-0 max-md:translate-y-[calc(100%+8rem)]',
          /* Desde md vuelve a ser una columna del layout. El z-index explicito
             no es decorativo: \`position: sticky\` arma su propio contexto de
             apilamiento, asi que el z-50 del menu flotante de Settings solo
             compite adentro del rail. Con \`z-auto\` el rail entero se pintaba
             en orden de documento —antes que <main>— y cualquier caja del
             contenido le pasaba por encima. Con z-40 el rail sube completo;
             los modales y popovers del contenido usan z-50 y lo siguen
             tapando. */
          'md:sticky md:z-40 md:shrink-0 md:translate-x-0',
          /* 200 expandido: con 176 el logo quedaba amontonado; con 234 le quitaba demasiado a la pantalla (header-sidebar.md). */
          expanded ? 'md:w-[200px] md:max-xl:fixed md:max-xl:top-0 md:max-xl:z-50 md:max-xl:shadow-floating' : 'md:w-[58px]',
        )}
      >
      {/* Bloque del logo, alto del header. px-6: logo y nombre en la columna del ícono y el texto de los ítems.
          El logo es el botón de colapsar (header-sidebar.md, 2026-11-30). */}
      <div
        className={cn(
          'bg-dash-blue-hover flex h-16 shrink-0 items-center gap-3 px-6 text-white max-md:hidden',
          expanded ? '' : 'md:justify-center md:px-0',
        )}
      >
        {onToggle ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onToggle}
                aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
                aria-expanded={expanded}
                className={cn(BOTON_LOGO, 'group relative', expanded && 'size-7')}
              >
                <img src={logoBlanco} alt="" className={cn(expanded ? 'size-7' : 'size-5', 'group-hover:opacity-0 group-focus-visible:opacity-0')} />
                {expanded
                  ? <PanelLeftClose className="absolute size-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  : <PanelLeftOpen className="absolute size-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />}
              </button>
            </TooltipTrigger>
            <TooltipContent side={expanded ? 'bottom' : 'right'} sideOffset={10} className="bg-tooltip text-white">
              {expanded ? 'Collapse sidebar' : 'Expand sidebar'}
            </TooltipContent>
          </Tooltip>
        ) : (
          <img src={logoBlanco} alt="" className={cn(expanded ? 'size-7' : 'size-5', 'shrink-0')} />
        )}
        {/* Abierto, con las proporciones del logo horizontal: la C 4 veces el alto del nombre y casi pegada (header-sidebar.md). */}
        <img src={nombreBlanco} alt="Confidentally" className={cn('-ml-[11px] h-auto w-[123px] shrink-0', expanded ? '' : 'md:hidden')} />
      </div>

      {/* Celular: la hoja de Menu, una lista pareja de filas con caja de ícono y flecha, como el menú del portal
          (header-sidebar.md, 2026-12-14). */}
      <nav aria-label="Menu" className="flex flex-col divide-y divide-line-soft px-4 pb-2 md:hidden">
        {NAV.filter((n) => !EN_LA_BARRA.includes(n.to)).map(({ to, label, icon }) => <FilaMenu key={to} to={to} icon={icon} activa={activa(to)}>{label}</FilaMenu>)}
        {onConfibot && <FilaMenu icon={Bot} onClick={onConfibot}>Confibot</FilaMenu>}
        <FilaMenu to="/settings" icon={Settings} activa={pathname.startsWith('/settings')}>Settings</FilaMenu>
      </nav>
      <nav
        aria-label="Main"
        ref={lista}
        {...hover.handlers}
        className={cn(
          'relative flex flex-col gap-1 pt-6 max-md:hidden',
          expanded ? '' : 'md:items-center md:gap-[18px]',
        )}
      >
        <Deslizador estado={{ ...hover.estado, visible: hover.estado.visible && !sobreActivo }} className="rounded-md bg-surface-muted" />
        <Deslizador estado={indicador} velocidad="lenta" className="rounded-md bg-dash-blue" />
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <ConTooltip key={to} label={label} mostrar={!expanded} abierto={vista.tooltip === label}>
            <NavLink to={to} end={end} aria-label={label} data-fluido className={itemFluido(activa(to, end))}>
              <Icon className="size-4 shrink-0" />
              <span className={cn(expanded ? '' : 'md:hidden')}>{label}</span>
            </NavLink>
          </ConTooltip>
        ))}
      </nav>

      {/* Settings va al pie del rail, en el mismo lugar colapsado y expandido:
          Julián pidió que no cambie de sitio al abrir o cerrar el menú. El
          ítem colapsado mide 32 y el expandido 36, así que se le suman 2px de
          padding abajo para que el ícono caiga exactamente en la misma altura. */}
      <div className={cn('mt-auto flex flex-col pb-6 max-md:hidden', expanded ? '' : 'md:items-center md:pb-[26px]')}>
          <SettingsItem clase={item} mostrarLabel={expanded} forzarAbierto={vista.settingsMenu} />
        </div>
      </aside>
    </TooltipProvider>
  )
}


function FilaMenu({ icon: Icon, children, activa, ...p }: { icon: LucideIcon; children: string; activa?: boolean } & ({ to: string } | { onClick: () => void })) {
  const clase = cn('flex min-h-13 items-center gap-3 py-2 text-left text-[14px] font-medium text-ink active:bg-surface-muted', activa && 'font-semibold text-dash-blue')
  const cuerpo = (
    <>
      <span className={cn(CAJA_ICONO, 'size-9')}><Icon className="size-[18px]" aria-hidden /></span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <ChevronRight className="size-4 shrink-0 text-ink-muted" aria-hidden />
    </>
  )
  return 'to' in p
    ? <NavLink to={p.to} aria-current={activa ? 'page' : undefined} className={clase}>{cuerpo}</NavLink>
    : <button type="button" onClick={p.onClick} className={clase}>{cuerpo}</button>
}

/* Abrir con hover y cerrar con un respiro: si no, el menú desaparece al cruzar el hueco entre el ítem y el panel.
   Se cierra solo al navegar. */
function useFlotante(forzarAbierto?: boolean) {
  const [abiertoPropio, setAbierto] = useState(false)
  const cierre = useRef<number | null>(null)
  const { pathname } = useLocation()
  const abrir = () => {
    if (cierre.current) window.clearTimeout(cierre.current)
    setAbierto(true)
  }
  const cerrarConDelay = () => {
    cierre.current = window.setTimeout(() => setAbierto(false), 140)
  }
  useEffect(() => setAbierto(false), [pathname])
  useEffect(() => () => { if (cierre.current) window.clearTimeout(cierre.current) }, [])
  return { abierto: abiertoPropio || !!forzarAbierto, setAbierto, abrir, cerrarConDelay, pathname }
}

const PANEL_FLOTANTE = 'motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)] z-50 rounded-2xl border border-line bg-surface p-2 max-md:mt-2 max-md:max-h-[45svh] max-md:overflow-y-auto md:absolute md:left-full md:ml-2 md:w-[236px] md:shadow-floating'

/* Settings ya no abre un sidebar propio adentro de la sección: sus pantallas
   cuelgan de un menú flotante que sale al costado del ítem, como en el
   ejemplo que pasó Julián. Se abre con hover en escritorio y con clic en el
   chevron, para que también funcione con dedo. */
export function SettingsItem({
  clase,
  mostrarLabel,
  forzarAbierto,
}: {
  clase: (active: boolean) => string
  mostrarLabel: boolean
  forzarAbierto?: boolean
}) {
  const { abierto, setAbierto, abrir, cerrarConDelay, pathname } = useFlotante(forzarAbierto)
  const panel = useRef<HTMLDivElement>(null)
  const hover = useHoverFluido(panel, '[data-fluido]')
  /* Billing es el único con sub-items: se despliega con su chevron en vez de
     mostrarlos siempre. */
  const [grupo, setGrupo] = useState<string | null>(null)
  /* Fee Schedules, Carriers y Coverage Table viven sólo acá, no en el ítem de Billing (header-sidebar.md, 2026-10-13). */
  const activo = pathname.startsWith('/settings')

  useEffect(() => {
    const dentro = SETTINGS_NAV.find((s) => s.children && pathname.startsWith(s.to))
    if (dentro) setGrupo(dentro.to)
  }, [pathname])

  return (
    <div
      className="relative"
      /* Sólo con mouse: con el dedo el hover llegaba antes que el toque y el chevron lo volvía a cerrar. */
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') abrir() }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') cerrarConDelay() }}
    >
      {/* El chevron es un botón aparte y no un icono adentro del link: dentro,
          cancelar la navegación dependía de que el preventDefault ganara la
          carrera contra el Link, y en touch terminaba navegando igual. */}
      {/* Sin w-full: sumado al mx-3 del ítem lo sacaba 12px por fuera del rail. */}
      <div className={clase(activo)} data-tour="settings-menu">
        <NavLink
          to="/settings"
          title="Settings"
          /* Colapsado el ícono va centrado en su caja de 32: sin esto quedaba
             corrido 8px a la izquierda del resto de la columna. */
          className={cn('flex min-w-0 flex-1 items-center gap-3 self-stretch', !mostrarLabel && 'md:justify-center')}
        >
          <Settings className="size-4 shrink-0" />
          <span className={cn(mostrarLabel ? '' : 'md:hidden')}>Settings</span>
        </NavLink>
        <button
          type="button"
          aria-label="Settings menu"
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
          className={cn('shrink-0 opacity-60 hover:opacity-100', mostrarLabel ? '' : 'md:hidden')}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      {abierto && (
        /* Anclado abajo: el ítem vive al pie del rail y hacia arriba es el
           único lado donde el panel entra completo. */
        <div
          /* En el panel mobile no hay lugar al costado: ahí se despliega en
             el mismo lugar, debajo del ítem. */
          className={cn(PANEL_FLOTANTE, 'md:bottom-0')}
          {...hover.handlers}
          /* En mobile el ítem vive al pie del panel, así que los once destinos
             nacen abajo del pliegue. Se los trae a la vista al abrir; en
             desktop no hace falta porque el flotante sale al costado. */
          ref={(el) => {
            panel.current = el
            if (el && window.matchMedia('(max-width: 767px)').matches) {
              el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
            }
          }}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') abrir() }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') cerrarConDelay() }}
        >
          <Deslizador estado={hover.estado} className="rounded-lg bg-surface-muted" />
          {SETTINGS_NAV.map((s) => (
            <div key={s.to}>
              <span
                data-fluido={pathname.startsWith(s.to) ? undefined : ''}
                className={cn(
                  'relative flex items-center rounded-lg pr-1 transition-colors',
                  pathname.startsWith(s.to) && 'bg-dash-count-bg',
                )}
              >
                <NavLink
                  to={s.to}
                  className={({ isActive }) =>
                    cn(
                      'block flex-1 px-3 py-2 text-sm',
                      isActive ? 'text-dash-blue-hover font-medium' : 'text-ink',
                    )
                  }
                >
                  {s.label}
                </NavLink>
                {s.children && (
                  <button
                    type="button"
                    aria-label={\`\${s.label} options\`}
                    aria-expanded={grupo === s.to}
                    onClick={() => setGrupo((g) => (g === s.to ? null : s.to))}
                    className="rounded p-1 text-ink-muted hover:text-ink"
                  >
                    <ChevronDown className={cn('size-4 transition-transform', grupo === s.to && 'rotate-180')} />
                  </button>
                )}
              </span>
              {grupo === s.to && s.children?.map((c) => (
                <NavLink
                  key={c.to}
                  to={c.to}
                  data-fluido
                  className={({ isActive }) =>
                    cn(
                      'relative block rounded-lg py-1.5 pr-3 pl-7 text-[13px] transition-colors',
                      isActive ? 'text-dash-blue font-medium' : 'text-ink-muted',
                    )
                  }
                >
                  {c.label}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};