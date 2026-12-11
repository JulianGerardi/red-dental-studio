import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ClipboardList, LayoutDashboard, Stethoscope } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useMedia } from '@/lib/media'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'
import { buttonClasses } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { CapaActiva } from '@/lib/movimiento'
import { EXAMENES, REGISTROS, type Pestana } from '@/data/clinical-mode'

const SECCIONES = [
  { value: 'overview', label: 'Overview', Icono: LayoutDashboard },
  { value: 'exams', label: 'Exams', Icono: Stethoscope },
  { value: 'records', label: 'Records', Icono: ClipboardList },
] as const

/* Botonera de Clinical Mode. Las pestañas son las de siempre; el switch Overview / Exams / Records (ui/tabs) vuelve al
   overview o al último examen o registro abierto (clinical-mode.md, 2026-11-28). */
export function ClinicalToolbar({
  pestana, onPestana, enOverview = false, onOverview,
}: {
  pestana: Pestana
  onPestana: (p: Pestana) => void
  enOverview?: boolean
  onOverview?: () => void
}) {
  const ultimo = useRef<{ exams: Pestana; records: Pestana }>({ exams: 'Vitals', records: 'Treatment plan' })
  const juego = useRef<'exams' | 'records'>('exams')
  if ((EXAMENES as readonly string[]).includes(pestana)) { ultimo.current.exams = pestana; juego.current = 'exams' }
  if ((REGISTROS as readonly string[]).includes(pestana)) { ultimo.current.records = pestana; juego.current = 'records' }
  const items: readonly Pestana[] = juego.current === 'records' ? REGISTROS : EXAMENES
  const tira = useRef<HTMLDivElement>(null)
  useTiraDeslizable(tira, '[aria-current="page"]', pestana)
  /* Celular: Overview / Exams / Records bajan a una barra fija al pie, al alcance del pulgar, y arriba queda sólo la
     tira de exámenes o registros (clinical-mode.md, 2026-12-11). */
  const movil = useMedia('(max-width: 767px)')
  /* Los avisos (ui/toaster) suben por encima de la barra. */
  useEffect(() => {
    if (!movil) return
    document.documentElement.style.setProperty('--barra-inferior', 'calc(5rem + env(safe-area-inset-bottom))')
    return () => { document.documentElement.style.removeProperty('--barra-inferior') }
  }, [movil])
  const seccion = enOverview ? 'overview' : juego.current
  const ir = (j: 'overview' | 'exams' | 'records') => (j === 'overview' ? onOverview?.() : onPestana(ultimo.current[j]))

  return (
    <div className="flex items-center gap-[10.64px]">
      {movil ? createPortal(
        <nav aria-label="Clinical sections" className="fixed inset-x-0 bottom-0 z-40 border-t border-line-soft bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(0_0_0/0.06)] backdrop-blur">
          <ul className="grid auto-cols-fr grid-flow-col">
            {SECCIONES.filter((s) => s.value !== 'overview' || onOverview).map(({ value, label, Icono }) => {
              const activa = value === seccion
              return (
                <li key={value}>
                  <button type="button" onClick={() => ir(value)} aria-current={activa ? 'page' : undefined}
                    className={cn('flex h-16 w-full flex-col-reverse items-center justify-center gap-0.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-blue', activa ? 'font-bold text-dash-blue' : 'font-medium text-ink-muted')}>
                    <span aria-hidden className={cn('size-1 rounded-full bg-current transition-opacity', !activa && 'opacity-0')} />
                    {label}
                    <Icono aria-hidden className="mb-0.5 size-5" strokeWidth={activa ? 2.25 : 2} />
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>,
        document.body,
      ) : <Tabs
        size="md"
        aria-label="Clinical sections"
        tabs={[
          ...(onOverview ? [{ value: 'overview' as const, label: 'Overview', className: 'rounded-lg' }] : []),
          { value: 'exams' as const, label: 'Exams', className: 'rounded-lg' },
          { value: 'records' as const, label: 'Records', className: 'rounded-lg' },
        ]}
        value={seccion}
        onChange={ir}
        className="shrink-0 p-0"
      />}

      {/* Las opciones del switch y las pestañas miden lo mismo: 32 px, radio 8 y letra de 12 px; en desktop las pestañas
          se reparten el ancho hasta el borde de la card, en angosto scrollean (clinical-mode.md, 2026-11-28). */}
      <div ref={tira} className="tira-desliza -mx-1 min-w-0 flex-1 overflow-x-auto px-1 py-1">
        {/* Todas blancas debajo; el azul de la elegida viaja con su texto (CapaActiva, README de movimiento). */}
        <div className="group/fila relative flex w-max items-center gap-2 lg:w-full">
          {items.map((p) => (
            <button
              key={p}
              onClick={() => onPestana(p)}
              aria-current={p === pestana ? 'page' : undefined}
              className={buttonClasses({ variant: 'secondary', size: 'md', className: 'rounded-lg text-[12px] lg:grow' })}
            >
              {p}
            </button>
          ))}
          <CapaActiva
            todos="button" activa='[aria-current="page"]' clave={`${juego.current}${pestana}`}
            etiquetas={items.map((p) => ({ contenido: p, className: 'text-[12px] font-medium' }))}
            className="bg-dash-blue text-white group-has-[[aria-current=page]:hover]/fila:bg-dash-blue-hover group-has-[[aria-current=page]:active]/fila:bg-dash-blue-active dark:shadow-glow"
          />
        </div>
      </div>
    </div>
  )
}
