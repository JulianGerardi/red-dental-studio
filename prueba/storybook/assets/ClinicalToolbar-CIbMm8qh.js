import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { Tabs } from '@/components/ui/tabs'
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

  return (
    <div className="flex items-center gap-[10.64px]">
      <Tabs
        size="sm"
        aria-label="Clinical sections"
        tabs={[
          ...(onOverview ? [{ value: 'overview' as const, label: 'Overview' }] : []),
          { value: 'exams' as const, label: 'Exams' },
          { value: 'records' as const, label: 'Records' },
        ]}
        value={enOverview ? 'overview' : juego.current}
        onChange={(j) => (j === 'overview' ? onOverview?.() : onPestana(ultimo.current[j]))}
        className="shrink-0 self-start"
      />

      {/* Fill container: en desktop las pestañas se reparten el ancho en
          partes iguales, como en el frame. En angosto vuelven a su tamaño y
          scrollean. */}
      <div className="-mx-1 min-w-0 flex-1 overflow-x-auto px-1 pb-1">
        {/* El hueco entre pestañas queda fijo en 10.64, el del export. El
            sobrante lo absorben las **pestañas**, no los huecos: \`grow\` con
            base automática reparte el extra en partes iguales, así cada una
            crece lo mismo y conserva su diferencia de ancho. Con
            \`justify-between\` el sobrante caía en los huecos y quedaban de 47;
            con \`basis-0\` todas terminaban del mismo ancho. */}
        <div className="flex w-max items-center gap-[10.64px] lg:w-full">
          {items.map((p) => {
            const on = p === pestana
            return (
              <button
                key={p}
                onClick={() => onPestana(p)}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  /* Del export de la Tab Bar: alto 33.96, padding 21.27, radio
                     5.32, label 11.52/600. Cada pestaña mide lo que dice: el
                     ancho de la fila lo da el padding de la pantalla, no un
                     estiramiento de los botones. */
                  'flex h-[33.96px] shrink-0 items-center justify-center rounded-[5.32px] px-[21.27px] text-[12px] font-semibold whitespace-nowrap transition-colors',
                  'lg:grow',
                  on
                    ? 'bg-dash-blue font-semibold text-white'
                    : 'border border-line bg-surface font-medium text-ink shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] hover:bg-surface-subtle',
                )}
              >
                {p}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};