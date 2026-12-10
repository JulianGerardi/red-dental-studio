import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef } from 'react'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'
import { buttonClasses } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { CapaActiva } from '@/lib/movimiento'
import { EXAMENES, REGISTROS, type Pestana } from '@/data/clinical-mode'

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

  return (
    <div className="flex items-center gap-[10.64px]">
      <Tabs
        size="md"
        aria-label="Clinical sections"
        tabs={[
          ...(onOverview ? [{ value: 'overview' as const, label: 'Overview', className: 'rounded-lg' }] : []),
          { value: 'exams' as const, label: 'Exams', className: 'rounded-lg' },
          { value: 'records' as const, label: 'Records', className: 'rounded-lg' },
        ]}
        value={enOverview ? 'overview' : juego.current}
        onChange={(j) => (j === 'overview' ? onOverview?.() : onPestana(ultimo.current[j]))}
        className="shrink-0 p-0"
      />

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
            todos="button" activa='[aria-current="page"]' clave={\`\${juego.current}\${pestana}\`}
            etiquetas={items.map((p) => ({ contenido: p, className: 'text-[12px] font-medium' }))}
            className="bg-dash-blue text-white group-has-[[aria-current=page]:hover]/fila:bg-dash-blue-hover group-has-[[aria-current=page]:active]/fila:bg-dash-blue-active dark:shadow-glow"
          />
        </div>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};