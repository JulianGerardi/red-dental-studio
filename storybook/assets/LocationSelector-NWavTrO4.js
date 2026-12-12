import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, ChevronDown, Check, Star, Hospital } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Deslizador, useHoverFluido } from '@/lib/movimiento'
import { CAJA_ICONO, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { aviso } from '@/components/ui/toaster'
import { Globo } from '@/components/ui/globo'
import { SearchInput } from '@/components/ui/search-input'
import { setSede, useSede } from '@/lib/permisos'
import { useMedia } from '@/lib/media'
import { HOJA_CELULAR } from '@/lib/estilos'
import { AgarreHoja } from '@/components/ui/agarre-hoja'

/* Figma 3605:56446 → "Select Location Modal" (I3605:56446;7805:3715).

   Rediseño propio del panel, pedido por Julián. Qué cambió y por qué:

   - **El contador dice cuántas hay de verdad.** El frame rotula "40
     locations" con dos en la lista; con el buscador andando el número tiene
     que seguir a lo que se ve.
   - **Los favoritos se marcan y desmarcan**, y **suben al tope de la lista**
     en su propio grupo. En el frame la estrella es decorativa, y una lista de
     40 sin forma de fijar las de siempre no sirve.
   - **Cada fila pasó a una sola línea de identidad**: inicial en cuadrito,
     nombre y ciudad juntos, y la zona horaria y los roles debajo. Antes el
     nombre competía con la zona horaria en la misma línea y los roles
     colgaban sueltos.
   - **La elegida se marca con la barra de acento azul** del sistema, no sólo
     con un borde: se distingue de un vistazo entre muchas. */

type Location = {
  name: string
  ciudad: string
  timezone: string
  roles: string[]
}

export const LOCATIONS: Location[] = [
  { name: 'Abril', ciudad: 'Los Angeles', timezone: 'Europe/Berlin', roles: ['Administrator', 'Dentist', '+1'] },
  { name: 'Alaska Medical', ciudad: 'Anchorage', timezone: 'Europe/Berlin', roles: ['Administrator'] },
  { name: 'Bayside Dental', ciudad: 'Miami', timezone: 'America/New_York', roles: ['Dentist'] },
  { name: 'Northgate Clinic', ciudad: 'Seattle', timezone: 'America/Los_Angeles', roles: ['Administrator', 'Hygienist'] },
  { name: 'Riverside Care', ciudad: 'Austin', timezone: 'America/Chicago', roles: ['Hygienist'] },
]

export function Fila({
  loc, actual, favorita, onElegir, onFavorita, pulso,
}: {
  loc: Location
  actual: boolean
  favorita: boolean
  /** Cambia cada vez que se toca su estrella: la fila pasa de lista y se remonta, así que lo lleva el padre. */
  pulso?: number
  onElegir: () => void
  onFavorita: () => void
}) {
  return (
    <div
      data-fluido={actual ? undefined : ''}
      className={cn(
        /* Padding parejo de los cuatro lados y la estrella centrada con la fila (README, "Seleccionado", 2026-11-28). */
        'flex items-center gap-2.5 rounded-lg p-2.5 transition-colors',
        pulso && 'motion-safe:animate-[loc-in_var(--duracion-lenta)_var(--ease-fluido)]',
        actual ? TARJETA_SELECCIONADA : 'relative',
      )}
    >
      <button type="button" onClick={onElegir} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
        <span className={cn(CAJA_ICONO, 'size-8', actual && 'bg-surface')}><Hospital className="size-4" /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[13px] leading-none font-semibold text-ink">
              {loc.name}
            </span>
            <span className="truncate text-[13px] leading-none text-ink-muted">· {loc.ciudad}</span>
            {actual && <Check className="text-dash-blue size-3.5 shrink-0" />}
          </span>
          {/* Los roles y la zona horaria en un solo renglón de texto: tres
              pastillas por fila multiplicadas por 40 locaciones eran una
              alfombra de color que competía con el nombre. */}
          <span className="mt-1 block truncate text-[11px] leading-relaxed text-ink-muted">
            {loc.timezone} · {loc.roles.join(' · ')}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={onFavorita}
        aria-label={favorita ? \`Remove \${loc.name} from favorites\` : \`Add \${loc.name} to favorites\`}
        aria-pressed={favorita}
        className="flex size-7 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-dash-blue"
      >
        {/* Sólo anima al tocarla, no al abrir la lista (lib/movimiento). */}
        <span
          key={pulso ?? 0}
          className={cn(
            'flex rounded-full',
            favorita ? 'text-amber-400' : 'text-ink-muted',
            pulso && (favorita
              ? 'motion-safe:animate-[estrella-on_360ms_cubic-bezier(0.34,1.56,0.64,1),estrella-anillo_520ms_ease-out]'
              : 'motion-safe:animate-[estrella-off_var(--duracion-media)_var(--ease-fluido)]'),
          )}
        >
          <Star className={cn('size-4', favorita && 'fill-current')} />
        </span>
      </button>
    </div>
  )
}

export function LocationSelector({ locations = LOCATIONS }: {
  /** Las sedes a las que tiene acceso el usuario; con una sola no hay menú. */
  locations?: Location[]
}) {
  const [open, setOpen] = useState(false)
  const { sede } = useSede()
  const actual = locations.some((l) => l.name === sede) ? sede : locations[0].name
  const [favoritas, setFavoritas] = useState<string[]>([locations[0].name])
  const [q, setQ] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const elegida = locations.find((l) => l.name === actual) ?? locations[0]

  /* Estado explícito en vez de :focus — un click en un button no siempre
     mueve document.activeElement ni dispara :focus-visible. */
  /* Al abrir, el foco va al buscador; Escape lo devuelve al botón y salir con Tab cierra (accesibilidad.md). */
  const boton = useRef<HTMLButtonElement>(null)
  const buscador = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!open) return
    buscador.current?.focus()
    const fuera = (t: EventTarget | null) => ref.current && !ref.current.contains(t as Node)
    const onDown = (e: MouseEvent) => { if (fuera(e.target)) setOpen(false) }
    const onFoco = (e: FocusEvent) => { if (fuera(e.target)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); boton.current?.focus() } }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('focusin', onFoco)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('focusin', onFoco)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const { favs, resto } = useMemo(() => {
    const visibles = locations.filter((l) =>
      \`\${l.name} \${l.ciudad} \${l.timezone}\`.toLowerCase().includes(q.trim().toLowerCase()),
    )
    return {
      favs: visibles.filter((l) => favoritas.includes(l.name)),
      resto: visibles.filter((l) => !favoritas.includes(l.name)),
    }
  }, [q, favoritas, locations])

  const elegir = (loc: Location) => {
    setOpen(false)
    setQ('')
    if (loc.name === actual) return
    setSede(loc.name)
    aviso.ok(\`Switched to \${loc.name} - \${loc.ciudad}.\`)
  }

  const [tocada, setTocada] = useState({ nombre: '', n: 0 })
  const lista = useRef<HTMLDivElement>(null)
  const hover = useHoverFluido(lista, '[data-fluido]')
  const alternarFavorita = (loc: Location) => {
    setTocada((t) => ({ nombre: loc.name, n: t.n + 1 }))
    setFavoritas((prev) =>
      prev.includes(loc.name) ? prev.filter((n) => n !== loc.name) : [...prev, loc.name],
    )
  }

  const total = favs.length + resto.length

  const identidad = (
    <>
      <span className={cn(CAJA_ICONO, 'size-8')}><MapPin className="size-4" /></span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-sm font-medium text-ink">{elegida.name}</span>
        <span className="truncate text-[13px] text-ink-muted">{elegida.ciudad}</span>
      </span>
    </>
  )

  /* Con una sola sede no hay a dónde cambiar: se muestra, sin flecha ni menú (header-sidebar.md, 2026-11-30). */
  if (locations.length <= 1) {
    return <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label={\`Location: \${elegida.name}, \${elegida.ciudad}\`}>{identidad}</div>
  }

  const movil = useMedia('(max-width: 767px)')
  return (
    <div ref={ref} className="relative max-md:min-w-0 md:shrink-0">
      <button
        ref={boton}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={\`Location: \${elegida.name}, \${elegida.ciudad}\`}
        className={cn(
          /* Como el saludo y el perfil: cuadrado celeste y dos renglones, sin caja (header-sidebar.md, 2026-11-30). */
          '-mx-1.5 flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left whitespace-nowrap transition-colors max-md:mx-0 max-md:max-w-full',
          'hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-dash-blue',
          open && 'bg-surface-muted',
        )}
      >
        {identidad}
        <ChevronDown className={cn('size-3.5 shrink-0 text-ink-muted transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Select location"
          className={movil ? cn(HOJA_CELULAR, 'flex flex-col gap-3 px-4') : cn(
            'absolute top-[calc(100%+5px)] left-0 z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-line bg-surface p-4',
            'flex flex-col gap-3 shadow-floating',
            'motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)]',
          )}
        >
          {movil && <AgarreHoja />}
          {/* El contador de la app al lado del título; sigue a la lista (el frame decía 40 con dos). */}
          <p className="text-base leading-[1.3] font-semibold text-ink">
            Select location <Globo n={total} texto={['location', 'locations']} />
          </p>

          <SearchInput ref={buscador} size="sm" value={q} onChange={setQ} placeholder="Search..." className="flex-none sm:max-w-none" />

          {/* Un solo borde izquierdo: título, buscador, rótulos y el contenido de cada fila; el fondo de la fila sale al padding (header-sidebar.md, 2026-11-30). */}
          <div ref={lista} {...hover.handlers} className="relative -mx-2.5 flex max-h-[416px] flex-col gap-1 overflow-y-auto">
            <Deslizador estado={hover.estado} className="rounded-lg bg-surface-muted" />
            {total === 0 && (
              <p className="px-2.5 py-6 text-center text-xs text-ink-muted">No locations match “{q}”.</p>
            )}

            {favs.length > 0 && (
              <>
                <p className="px-2.5 pt-1 text-[10px] font-semibold tracking-wide text-ink-muted uppercase">
                  Favorites&nbsp;<Globo n={favs.length} texto={['location', 'locations']} />
                </p>
                {favs.map((loc) => (
                  <Fila
                    key={loc.name} loc={loc} actual={loc.name === actual} favorita
                    onElegir={() => elegir(loc)} onFavorita={() => alternarFavorita(loc)}
                    pulso={tocada.nombre === loc.name ? tocada.n : undefined}
                  />
                ))}
              </>
            )}

            {resto.length > 0 && (
              <>
                {favs.length > 0 && (
                  <p className="px-2.5 pt-2 text-[10px] font-semibold tracking-wide text-ink-muted uppercase">
                    All locations&nbsp;<Globo n={resto.length} texto={['location', 'locations']} />
                  </p>
                )}
                {resto.map((loc) => (
                  <Fila
                    key={loc.name} loc={loc} actual={loc.name === actual} favorita={false}
                    onElegir={() => elegir(loc)} onFavorita={() => alternarFavorita(loc)}
                    pulso={tocada.nombre === loc.name ? tocada.n : undefined}
                  />
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};