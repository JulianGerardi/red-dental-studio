import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useNavigate } from 'react-router-dom'
import {
  BellDot, Bot, ChevronDown, UserRound,
  CircleUserRound, CreditCard, CircleHelp, Info, LogOut, EyeOff, ArrowRight, CheckCheck, Moon, Sun,
} from 'lucide-react'
import { LocationSelector } from './LocationSelector'
import { Saludo } from './Saludo'
import { haceCuanto, type Notificacion } from '@/data/notificaciones'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { aviso } from '@/components/ui/toaster'
import { cn } from '@/lib/utils'
import { ResalteDeMenu } from '@/lib/movimiento'
import { ANCHO_PAGINA, CAJA_ICONO } from '@/lib/estilos'
import { Avatar } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { useTema } from '@/lib/tema'
import { Globo } from '@/components/ui/globo'
import { Button } from '@/components/ui/button'
import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui'
import { inicialesDe, nombreDe, usePerfil } from '@/data/perfil'
import { useHelp } from '@/components/help/HelpProvider'
import { setPacientesAbierto, useModoTablet, usePacientesAbierto } from '@/lib/flotantesTablet'

/* Botón de ícono del Topbar (campana y, en tablet, Patients y Confibot): 28 con mouse, 40 con dedo. */
const BOTON_TOPBAR = 'relative flex shrink-0 items-center justify-center rounded-md p-1 text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink pointer-coarse:p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue'

/* Figma 3636:57489 (Secretary) y 3605:56446 (Provider). Alto 64, fondo blanco. Sin buscador global desde el
   2026-11-30 (header-sidebar.md). */

export function Topbar({
  expanded,
  onToggleSidebar,
  notificaciones = [],
  ocultasDelBanner = [],
  onVolverAlBanner,
  onAbrirNotificacion,
  onMarcarTodasLeidas,
}: {
  expanded: boolean
  onToggleSidebar: () => void
  notificaciones?: Notificacion[]
  ocultasDelBanner?: string[]
  onVolverAlBanner?: (id: string) => void
  onAbrirNotificacion?: (id: string) => void
  onMarcarTodasLeidas?: () => void
}) {
  return (
    <header className="h-16 shrink-0 bg-surface sm:pr-6 md:max-xl:pr-0">
      {/* Mismo sm:pr-6 que <main> y md:px-6 como la página: saludo y perfil en los bordes del contenido (header-sidebar.md, 2026-11-30). */}
      <div className={cn(ANCHO_PAGINA, 'flex h-full items-center gap-2 pr-3 pl-[13px] sm:gap-3 sm:pr-4 md:px-6')}>
      {/* El saludo a la izquierda; la location, la campana y el perfil a la derecha (header-sidebar.md, 2026-11-30).
          Al bajar el ancho cae primero el saludo y después la location. */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 xl:gap-6">
      <div className="flex min-w-0 shrink-0 items-center gap-3.5">
        {/* Sólo en celular abre el menú; desde md colapsar está al pie del Sidebar (header-sidebar.md, 2026-11-30).
            Como el menú de ui.shadcn.com en celular: dos líneas que se cruzan en una X, con "Menu" al lado. */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={expanded ? 'Close menu' : 'Open menu'}
          aria-expanded={expanded}
          className="-ml-1.5 flex h-8 items-center gap-2 rounded-md px-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted md:hidden"
        >
          <span aria-hidden className="relative block size-4">
            <span className={cn('absolute left-0.5 block h-[1.5px] w-3 rounded-full bg-current transition-all duration-(--duracion-media) ease-fluido', expanded ? 'top-[7px] rotate-45' : 'top-[5px]')} />
            <span className={cn('absolute left-0.5 block h-[1.5px] w-3 rounded-full bg-current transition-all duration-(--duracion-media) ease-fluido', expanded ? 'top-[7px] -rotate-45' : 'top-[9.5px]')} />
          </span>
          Menu
        </button>

        <Saludo className="hidden lg:flex" />
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-4 xl:gap-6">
        <span className="hidden shrink-0 md:block">
          <LocationSelector />
        </span>
        <FlotantesTablet />
        <Campana items={notificaciones} ocultas={ocultasDelBanner} onVolverAlBanner={onVolverAlBanner} onAbrir={onAbrirNotificacion} onMarcarTodasLeidas={onMarcarTodasLeidas} />
      </div>

      </div>

      {/* Perfil. El borde izquierdo es el divisor que separa del resto. */}
      <div className="flex h-[42px] shrink-0 items-center border-l border-line pl-3 sm:pl-[18px]">
        <MenuCuenta />
      </div>
      </div>
    </header>
  )
}


/* En tablet los disparadores de Patients y Confibot dejan el borde derecho, donde tapaban contenido, y vienen acá; sus
   paneles se despliegan debajo (lib/flotantesTablet; README, Responsive · tablet, 2026-12-09). */
function FlotantesTablet() {
  const tablet = useModoTablet()
  const pacientes = usePacientesAbierto()
  const { confibotAbierto, openConfibot, closeConfibot } = useHelp()
  if (!tablet) return null
  return (
    <span className="flex shrink-0 items-center gap-1">
      <button
        type="button" data-pacientes-toggle aria-expanded={pacientes} title="Currently being seen"
        aria-label={pacientes ? 'Hide currently being seen list' : 'Open currently being seen'}
        onClick={() => { setPacientesAbierto((v) => !v); closeConfibot() }}
        className={cn(BOTON_TOPBAR, pacientes && 'bg-surface-muted text-ink')}
      >
        <UserRound className="size-5" />
      </button>
      <button
        type="button" data-confibot-toggle aria-expanded={confibotAbierto} title="Confibot"
        aria-label={confibotAbierto ? 'Hide Confibot chat' : 'Open Confibot'}
        onClick={() => { if (confibotAbierto) closeConfibot(); else { setPacientesAbierto(false); openConfibot() } }}
        className={cn(BOTON_TOPBAR, 'text-dash-blue', confibotAbierto && 'bg-surface-muted')}
      >
        <Bot className="size-5" />
      </button>
    </span>
  )
}

/* Menú de cuenta (header-sidebar.md, 2026-09-08). Profile abre My profile, los datos de la persona (profile.md). */
const CUENTA = [
  { label: 'Profile', icon: CircleUserRound, to: '/profile' },
  { label: 'Subscription', icon: CreditCard, to: '/billing' },
  { label: 'Support', icon: CircleHelp, to: '/help' },
]

export function MenuCuenta() {
  const navigate = useNavigate()
  const [tema, setTema] = useTema()
  const oscuro = tema === 'Dark'
  const yo = usePerfil()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors hover:bg-surface-muted">
        <Avatar initials={inicialesDe(yo.datos)} photo={yo.foto ?? undefined} size={28} />
        {/* Los dos frames del Figma difieren acá: Provider usa nombre negro
            medium + rol gris semibold; Secretary pone ambos en gris semibold.
            Se toma la versión del Provider, que da jerarquía real. */}
        <span className="hidden flex-col items-start text-[11px] leading-[1.25] sm:flex">
          <span className="font-medium text-ink">{nombreDe(yo.datos)}</span>
          <span className="font-semibold text-ink-muted">{yo.cargo}</span>
        </span>
        <ChevronDown className="hidden size-3.5 shrink-0 text-ink-muted sm:block" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[248px]">
        <DropdownMenuLabel className="text-[15px] font-bold text-ink">My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {CUENTA.map(({ label, icon: Icon, to }) => (
          <DropdownMenuItem key={label} onSelect={() => navigate(to)} className="gap-2.5 py-2 text-[13px]">
            <Icon className="size-4 shrink-0" /> {label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        {/* Atajo al tema de Preferences: toda la fila es el switch y el menú queda abierto para ver el cambio
            (preferences.md, 2026-11-26). El Switch es sólo el dibujo. */}
        <DropdownMenuItem
          role="menuitemcheckbox" aria-checked={oscuro}
          onSelect={(e) => { e.preventDefault(); setTema(oscuro ? 'Light' : 'Dark') }}
          className="gap-2.5 py-2 text-[13px]"
        >
          {oscuro ? <Moon className="size-4 shrink-0" /> : <Sun className="size-4 shrink-0" />}
          <span className="flex-1">Dark mode</span>
          <span inert className="flex"><Switch checked={oscuro} tabIndex={-1} className="pointer-events-none" /></span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => navigate('/help')} className="gap-2.5 py-2 text-[13px]">
          <Info className="size-4 shrink-0" /> Help center
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => { aviso.ok('Signed out.'); navigate('/login') }}
          className="gap-2.5 py-2 text-[13px]"
        >
          <LogOut className="size-4 shrink-0" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* La campana: las últimas notificaciones, con la lógica del Inbox de Notion. El número son las que no se leyeron;
   abrir una la marca leída y lleva a donde pasó. Todas están en Notifications ("View all notifications"), donde se
   marcan como leídas o sin leer. Nada se borra desde acá. Ver
   design-reference/figma/modulos/notifications.md. */
const EN_CAMPANA = 5

export function Campana({
  items, ocultas, onVolverAlBanner, onAbrir, onMarcarTodasLeidas,
}: {
  items: Notificacion[]
  ocultas: string[]
  onVolverAlBanner?: (id: string) => void
  onAbrir?: (id: string) => void
  onMarcarTodasLeidas?: () => void
}) {
  const navigate = useNavigate()
  const sinLeer = items.filter((n) => n.estado === 'unread').length
  const ultimas = [...items].sort((a, b) => a.hace - b.hace).slice(0, EN_CAMPANA)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={sinLeer ? \`Notifications (\${sinLeer} unread)\` : 'Notifications'}
        className={BOTON_TOPBAR}
      >
        <BellDot className="size-5" />
        <Globo n={sinLeer} texto={['unread notification', 'unread notifications']} aviso className="absolute -top-0.5 -right-0.5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[360px] p-0">
        <div className="flex items-center justify-between gap-2 px-3 pt-2.5 pb-2">
          <DropdownMenuLabel className="p-0 text-[13px] font-bold text-ink">
            Notifications {sinLeer > 0 && <span className="font-normal text-ink-muted">({sinLeer} unread)</span>}
          </DropdownMenuLabel>
          {/* Ítem del menú (con flechas), sin cerrarlo: dentro de role="menu" no puede ir un botón suelto (accesibilidad.md). */}
          {sinLeer > 0 && onMarcarTodasLeidas && (
            <DropdownMenuPrimitive.Item asChild onSelect={(e) => { e.preventDefault(); onMarcarTodasLeidas() }}>
              <Button variant="link" size="sm" className="outline-hidden data-highlighted:underline">
                <CheckCheck /> Mark all as read
              </Button>
            </DropdownMenuPrimitive.Item>
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        <div className="revelar-items relative max-h-[380px] overflow-y-auto p-1">
          <ResalteDeMenu />
          {ultimas.length === 0 ? (
            <p className="px-2 py-6 text-center text-[13px] text-ink-muted">You&apos;re all caught up.</p>
          ) : (
            ultimas.map((n) => (
              /* Abrirla desde acá la marca leída, la devuelve al banner si
                 estaba oculta y lleva a la tarea. */
              <DropdownMenuItem
                key={n.id}
                onSelect={() => { onAbrir?.(n.id); onVolverAlBanner?.(n.id); navigate(n.to) }}
                className="items-start gap-2.5 py-2.5 pl-1.5"
              >
                {/* La misma fila que Notifications: punto, ícono en cuadrado celeste y negrita si no se leyó (notifications.md, 2026-11-28). */}
                <span aria-hidden className={cn('mt-3 size-2 shrink-0 rounded-full bg-dash-blue transition-[scale,opacity] duration-(--duracion-media) ease-fluido', n.estado !== 'unread' && 'scale-0 opacity-0')} />
                <span className={cn(CAJA_ICONO, 'size-8')}>
                  <n.icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1 pt-1.5">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className={cn('truncate text-[13px] leading-5 text-ink', n.estado === 'unread' ? 'font-semibold' : 'font-medium')}>{n.titulo}</span>
                    <span className="shrink-0 text-[11px] text-ink-muted">{haceCuanto(n.hace)}</span>
                  </span>
                  <span className={cn('block text-[12px] leading-snug', n.estado === 'unread' ? 'text-ink-medium' : 'text-ink-muted')}>{n.detalle}</span>
                  {ocultas.includes(n.id) && (
                    <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                      <EyeOff className="size-3" /> Hidden from banner
                    </span>
                  )}
                </span>
              </DropdownMenuItem>
            ))
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        <DropdownMenuItem onSelect={() => navigate('/notifications')} className="m-1 justify-center gap-1.5 py-2 text-[13px] font-semibold text-dash-blue">
          View all notifications <ArrowRight className="size-3.5" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`})))()}export{n,i as r,r as t};