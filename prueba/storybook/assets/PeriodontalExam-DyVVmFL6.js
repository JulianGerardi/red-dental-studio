import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
import { ChartColumn, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LIENZO_CHART, TARJETA_PANEL } from '@/lib/estilos'
import { Alert } from '@/components/ui/alert'
import { Button, buttonClasses } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs } from '@/components/ui/tabs'
import { aviso } from '@/components/ui/toaster'
import { SelectField } from '@/components/patients/form'
import { OdontogramEmbed } from '@/components/clinical/OdontogramEmbed'
import { ExamLayout } from './ExamLayout'
import { BotonVoz } from './voz/BotonVoz'
import { BotoneraDientes } from './dental/BotoneraDientes'
import { CONDICIONES } from './dental/condiciones'
import { leerArea } from './dental/seleccionChart'
import { altoDental } from './dental/altoExamen'
import { descartarBorrador, elegirExamen, empezarBorrador, examenElegido, guardarBorrador, listaExamenes } from './dental/examenesPerio'

/* Periodontal, como red.dev: el aviso, el selector de exámenes con New exam, Summary y Maxilar / Mandibular, la botonera de
   selección y el chart de sondaje de la librería. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28). */

const ARCADAS = ['Maxilar', 'Mandibular'] as const

export const ahora = () => new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).replace(',', '')

/* Summary lee los números que calcula la librería, al abrirse. */
export function leerResumen(): [string, string][] {
  return [...document.querySelectorAll('.odonto-embed .perio-summary-card .perio-fullgrid-summary-item')].map((i) => [
    i.querySelector('.perio-fullgrid-summary-label')?.textContent ?? '',
    i.querySelector('.perio-fullgrid-summary-value')?.textContent ?? '–',
  ])
}

function Resumen() {
  const [filas, setFilas] = useState<[string, string][]>([])
  return (
    <Popover onOpenChange={(abierto) => abierto && setFilas(leerResumen())}>
      <PopoverTrigger asChild>
        <button type="button" aria-label="Periodontal summary" className={buttonClasses({ variant: 'secondary', size: 'md', iconOnly: true })}>
          <ChartColumn />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} className="w-[420px] p-4">
        <p className="mb-3 text-[13px] font-semibold text-ink">Summary</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
          {filas.map(([label, valor]) => (
            <div key={label} className="flex items-center justify-between gap-3 text-xs">
              <dt className="text-ink-muted">{label}</dt>
              <dd className="font-semibold text-ink tabular-nums">{valor}</dd>
            </div>
          ))}
        </dl>
      </PopoverContent>
    </Popover>
  )
}

/* La grilla de la librería sólo trae \`title\`: cada campo recibe su nombre con el diente (design-reference/accesibilidad.md). */
const CAMPOS_PERIO: Record<string, string> = { pd: 'Probing depth', gm: 'Gingival margin', bop: 'Bleeding on probing', kg: 'Keratinized gingiva', mobility: 'Mobility' }
function etiquetarPerio(raiz: HTMLElement) {
  raiz.querySelectorAll('main').forEach((m) => m.setAttribute('role', 'presentation'))
  for (const el of raiz.querySelectorAll<HTMLElement>('[id^="perio-fg-"]:is(input, select):not([aria-label])')) {
    const [, , campo, diente] = el.id.split('-')
    const sitio = campo === 'kg' || campo === 'mobility' ? '' : \` \${el.title}\`
    el.setAttribute('aria-label', \`\${CAMPOS_PERIO[campo] ?? el.title}\${sitio}, tooth \${diente}\`)
  }
}

export function PeriodontalExam() {
  const [lienzo, setLienzo] = useState<HTMLDivElement | null>(null)
  const [examenes, setExamenes] = useState(listaExamenes)
  const [elegido, setElegido] = useState(examenElegido)
  const [arcada, setArcada] = useState<(typeof ARCADAS)[number]>('Maxilar')

  const fechaDe = (id: string) => examenes.find((e) => e.id === id)?.fecha ?? ''
  const cambiar = (fecha: string) => {
    const id = examenes.find((e) => e.fecha === fecha)?.id
    if (!id) return
    elegirExamen(id)
    setElegido(id)
  }
  /* New exam abre un borrador: sin aviso, selector, Add Condition ni botonera, y Cancel / Save measures al pie (red.dev). */
  const [borrador, setBorrador] = useState(false)
  const enBorrador = useRef(false)
  useEffect(() => { enBorrador.current = borrador }, [borrador])
  /* Salir del examen con el borrador abierto lo descarta. */
  useEffect(() => () => { if (enBorrador.current) descartarBorrador({ saliendo: true }) }, [])
  const empezar = () => { empezarBorrador(); setBorrador(true) }
  const cancelar = () => { descartarBorrador(); setBorrador(false) }
  const guardar = () => {
    const nuevo = guardarBorrador(ahora())
    setExamenes(listaExamenes())
    setElegido(nuevo.id)
    setBorrador(false)
    aviso.ok(\`Periodontal exam saved on \${nuevo.fecha}.\`)
  }

  /* El examen mide lo mismo que Dental assessment: la grilla se corta a lo que sobra y scrollea adentro (desde lg). */
  const [bloque, setBloque] = useState<HTMLDivElement | null>(null)
  useEffect(() => {
    if (!bloque) return
    let pedido: ReturnType<typeof setTimeout> | undefined
    const ajustar = () => {
      const cuerpos = [...bloque.querySelectorAll<HTMLElement>('.perio-tabs-cuerpo')]
      const visible = cuerpos.find((c) => c.offsetHeight > 0)
      if (!visible) return
      /* Con el dedo tampoco: scrollea la página, no una caja chica (clinical-mode.md, 2026-12-11). */
      if (window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) { cuerpos.forEach((c) => c.style.removeProperty('max-height')); return }
      const sobra = bloque.offsetHeight - altoDental(bloque.offsetWidth)
      const alto = \`\${Math.max(160, Math.round(visible.offsetHeight - sobra))}px\`
      cuerpos.forEach((c) => { if (c.style.maxHeight !== alto) c.style.maxHeight = alto })
    }
    const pedir = () => { clearTimeout(pedido); pedido = setTimeout(() => { ajustar(); etiquetarPerio(bloque) }) }
    const ro = new ResizeObserver(pedir)
    ro.observe(bloque)
    const mo = new MutationObserver(pedir)
    mo.observe(bloque, { childList: true, subtree: true })
    pedir()
    return () => { clearTimeout(pedido); ro.disconnect(); mo.disconnect() }
  }, [bloque])

  return (
    <ExamLayout examen="Periodontal" findingsAlAlto seleccion={leerArea} condiciones={CONDICIONES.Periodontal} sinCondicion={borrador} extra={borrador ? undefined : <BotonVoz examen="Periodontal" />}>
      <div ref={setBloque} className="flex min-w-0 flex-col gap-3">
        {!borrador && (
          <Alert tone="info" title="To record findings, a periodontal exam must exist.">
            Use the exam selector to choose the most recent exam, or click New exam to create a new one.
          </Alert>
        )}

        <div className="flex flex-wrap items-end gap-3">
          {!borrador && <>
            <SelectField label="Exams" value={fechaDe(elegido)} onChange={cambiar} options={examenes.map((e) => e.fecha)} className="w-full sm:w-[280px]" />
            <Button size="md" onClick={empezar}><Plus /> New exam</Button>
          </>}
          <div className="ml-auto flex items-center gap-2">
            <Resumen />
            <Tabs aria-label="Arch" tabs={ARCADAS} value={arcada} onChange={setArcada} />
          </div>
        </div>

        <div ref={setLienzo} className={cn('relative flex min-w-0 flex-col gap-3 overflow-x-auto p-4', TARJETA_PANEL, LIENZO_CHART)} data-examen>
          <OdontogramEmbed
            vista="perio" arcadaPerio={arcada === 'Maxilar' ? 0 : 1} controlesAbiertos={false} onCerrarControles={() => {}}
            accionesBarra={borrador ? undefined : <BotoneraDientes raiz={lienzo} denticion={false} />}
          />
        </div>

        {borrador && (
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="md" onClick={cancelar}>Cancel</Button>
            <Button size="md" onClick={guardar}>Save</Button>
          </div>
        )}
      </div>
    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};