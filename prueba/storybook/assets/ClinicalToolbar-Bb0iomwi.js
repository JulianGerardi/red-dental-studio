import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef, type MouseEvent } from 'react'
import { ClipboardList, LayoutDashboard, Mic, Stethoscope } from 'lucide-react'
import { useMenuAbajo } from '@/lib/flotantesTablet'
import { useAsistenteVoz } from '@/components/voz/contexto'
import { useTiraDeslizable } from '@/lib/tiraDeslizable'
import { buttonClasses } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { BarraInferior } from '@/components/ui/barra-inferior'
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
  /* Celular y tablet vertical: Overview / Exams / Records y la voz van en una barra fija al pie, y arriba queda sólo la
     tira de exámenes o registros (clinical-mode.md, 2026-12-11 y 2026-12-31, menú de tablet). */
  const abajo = useMenuAbajo()
  const voz = useAsistenteVoz()
  const seccion = enOverview ? 'overview' : juego.current
  const ir = (j: 'overview' | 'exams' | 'records') => (j === 'overview' ? onOverview?.() : onPestana(ultimo.current[j]))

  return (
    <div className="flex items-center gap-[10.64px]">
      {abajo ? (
        <BarraInferior etiqueta="Clinical sections" items={[
          ...SECCIONES.filter((x) => x.value !== 'overview' || onOverview).map(({ value, label, Icono }) => ({ label, Icono, activa: value === seccion, onClick: () => ir(value) })),
          ...(voz ? [{ label: 'Voice', Icono: Mic, abierta: voz.prendida, onClick: (e: MouseEvent) => (voz.prendida ? voz.apagar() : voz.prender(e.currentTarget)) }] : []),
        ]} />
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