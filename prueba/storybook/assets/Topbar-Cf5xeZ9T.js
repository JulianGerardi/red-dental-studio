import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  PanelLeftOpen, PanelLeftClose, Search, BellDot, ChevronDown,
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
import { ANCHO_PAGINA, CAJA_ICONO } from '@/lib/estilos'
import { Avatar } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { useTema } from '@/lib/tema'
import { Globo } from '@/components/ui/globo'
import { Button } from '@/components/ui/button'

/* Figma 3636:57489 (Secretary) y 3605:56446 (Provider). Alto 64, fondo blanco.
   El glifo ⌘ del buscador aparece solo en el frame Provider — en recepcionista
   no está. Se replica esa diferencia tal cual. */
/* Índice ficticio para que el buscador global devuelva resultados reales. */
const INDICE = [
  { label: 'Mara Otero', hint: 'Patient', to: '/patients/mara-otero' },
  { label: 'Elias Aguirre', hint: 'Patient', to: '/patients/elias-aguirre' },
  { label: 'Nadia Duarte', hint: 'Patient', to: '/patients/nadia-duarte' },
  { label: 'Dashboard', hint: 'Page', to: '/' },
  { label: 'Patients', hint: 'Page', to: '/patients' },
  { label: 'Scheduling', hint: 'Page', to: '/scheduling' },
  { label: 'Settings', hint: 'Page', to: '/settings' },
]

export function Topbar({
  expanded,
  onToggleSidebar,
  showCommandHint = true,
  notificaciones = [],
  ocultasDelBanner = [],
  onVolverAlBanner,
  onAbrirNotificacion,
  onMarcarTodasLeidas,
}: {
  expanded: boolean
  onToggleSidebar: () => void
  showCommandHint?: boolean
  notificaciones?: Notificacion[]
  ocultasDelBanner?: string[]
  onVolverAlBanner?: (id: string) => void
  onAbrirNotificacion?: (id: string) => void
  onMarcarTodasLeidas?: () => void
}) {
  const ToggleIcon = expanded ? PanelLeftClose : PanelLeftOpen

  return (
    <header className="h-16 shrink-0 bg-surface sm:pr-6">
      {/* Mismo sm:pr-6 que <main> y md:px-6 como la página: saludo y perfil en los bordes del contenido (header-sidebar.md, 2026-11-30). */}
      <div className={cn(ANCHO_PAGINA, 'flex h-full items-center gap-2 pr-3 pl-[13px] sm:gap-3 sm:pr-4 md:px-6')}>
      {/* Left Section del Figma: greeting a la izquierda, grupo de controles
          empujado contra su borde derecho (justify-between).
          A medida que baja el ancho van cayendo, de menos a más importante:
          el saludo, la locación, el nombre del perfil y por último el ancho
          fijo del buscador. */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 xl:gap-6">
      <div className="flex min-w-0 shrink-0 items-center gap-3.5">
        {/* Sólo en celular abre el menú; desde md colapsar está al pie del Sidebar (header-sidebar.md, 2026-11-30). */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={expanded}
          className={cn(
            'flex size-8 items-center justify-center rounded-md border border-line bg-surface md:hidden',
            'text-ink-soft transition-all duration-150 hover:bg-surface-muted',
            'active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100',
          )}
        >
          <ToggleIcon className="size-[18px] transition-transform duration-200" />
        </button>

        {/* Se escribe el saludo y después la fecha del día (Saludo, 2026-10-13). */}
        <Saludo className="hidden lg:flex" />
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-4 xl:gap-6">
        <span className="hidden shrink-0 md:block">
          <LocationSelector />
        </span>

        {/* Search */}
        <GlobalSearch showCommandHint={showCommandHint} />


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


/* La flecha del perfil abría nada. Ahora despliega el menú de cuenta que
   pasó Julián: Profile · Suscription · Support, separador, Help center ·
   Log out. "Suscription" va con esa ortografía a propósito -así está en el
   diseño, y acá el contenido se replica tal cual-. */
const CUENTA = [
  { label: 'Profile', icon: CircleUserRound, to: '/settings/account' },
  { label: 'Subscription', icon: CreditCard, to: '/billing' },
  { label: 'Support', icon: CircleHelp, to: '/help' },
]

export function MenuCuenta() {
  const navigate = useNavigate()
  const [tema, setTema] = useTema()
  const oscuro = tema === 'Dark'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors hover:bg-surface-muted">
        <Avatar initials="SS" size={28} />
        {/* Los dos frames del Figma difieren acá: Provider usa nombre negro
            medium + rol gris semibold; Secretary pone ambos en gris semibold.
            Se toma la versión del Provider, que da jerarquía real. */}
        <span className="hidden flex-col items-start text-[11px] leading-[1.25] sm:flex">
          <span className="font-medium text-ink">Sarah Stone</span>
          <span className="font-semibold text-ink-muted">Dentist</span>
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
          <Switch checked={oscuro} tabIndex={-1} aria-hidden className="pointer-events-none" />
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
        className="relative shrink-0 rounded-md p-1 text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
      >
        <BellDot className="size-5" />
        <Globo n={sinLeer} texto={['unread notification', 'unread notifications']} aviso sinTooltip className="absolute -top-0.5 -right-0.5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[360px] p-0">
        <div className="flex items-center justify-between gap-2 px-3 pt-2.5 pb-2">
          <DropdownMenuLabel className="p-0 text-[13px] font-bold text-ink">
            Notifications {sinLeer > 0 && <span className="font-normal text-ink-muted">({sinLeer} unread)</span>}
          </DropdownMenuLabel>
          {sinLeer > 0 && onMarcarTodasLeidas && (
            <Button variant="link" size="sm" onClick={onMarcarTodasLeidas}>
              <CheckCheck /> Mark all as read
            </Button>
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        <div className="max-h-[380px] overflow-y-auto p-1">
          {ultimas.length === 0 ? (
            <p className="px-2 py-6 text-center text-[13px] text-ink-faint">You&apos;re all caught up.</p>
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
                <span aria-hidden className={cn('mt-3 size-2 shrink-0 rounded-full', n.estado === 'unread' ? 'bg-dash-blue' : 'bg-transparent')} />
                <span className={cn(CAJA_ICONO, 'size-8')}>
                  <n.icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1 pt-1.5">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className={cn('truncate text-[13px] leading-5 text-ink', n.estado === 'unread' ? 'font-semibold' : 'font-medium')}>{n.titulo}</span>
                    <span className="shrink-0 text-[11px] text-ink-faint">{haceCuanto(n.hace)}</span>
                  </span>
                  <span className={cn('block text-[12px] leading-snug', n.estado === 'unread' ? 'text-ink-medium' : 'text-ink-muted')}>{n.detalle}</span>
                  {ocultas.includes(n.id) && (
                    <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-ink-faint">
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

export function GlobalSearch({ showCommandHint }: { showCommandHint: boolean }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const resultados = useMemo(
    () => (q.trim() ? INDICE.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())) : []),
    [q],
  )

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div ref={ref} className="relative w-full min-w-0 max-w-[304px]">
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-ink-faint" />
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder="Search..."
        className={cn(
          'h-7 w-full rounded-md border border-line bg-surface pl-8 text-[12px] font-medium',
          'shadow-xs placeholder:text-ink-faint',
          'focus:border-dash-blue focus:outline-none',
          showCommandHint ? 'pr-8' : 'pr-3',
        )}
      />
      {showCommandHint && (
        <span aria-hidden className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[13px] text-ink-muted">
          ⌘
        </span>
      )}
      {open && q.trim() && (
        <div className="motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)] absolute top-[calc(100%+4px)] left-0 z-50 w-full overflow-hidden rounded-md border border-line bg-surface py-1 shadow-lg">
          {resultados.length === 0 ? (
            <p className="px-3 py-2 text-[13px] text-ink-faint">No results for “{q}”</p>
          ) : (
            resultados.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                onClick={() => { setOpen(false); setQ('') }}
                className="flex items-center justify-between px-3 py-2 text-[13px] hover:bg-surface-muted"
              >
                <span className="text-ink">{r.label}</span>
                <span className="text-[11px] text-ink-faint">{r.hint}</span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};