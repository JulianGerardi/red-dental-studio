import { useState } from 'react'
import { ChartColumn, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LIENZO_CHART } from '@/lib/estilos'
import { Alert } from '@/components/ui/alert'
import { Button, buttonClasses } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tabs } from '@/components/ui/tabs'
import { aviso } from '@/components/ui/toaster'
import { SelectField } from '@/components/patients/form'
import { OdontogramEmbed } from '@/components/clinical/OdontogramEmbed'
import { ExamLayout } from './ExamLayout'
import { BotoneraDientes } from './dental/BotoneraDientes'
import { CONDICIONES } from './dental/condiciones'
import { leerArea } from './dental/seleccionChart'
import { elegirExamen, examenElegido, listaExamenes, nuevoExamen } from './dental/examenesPerio'

/* Periodontal, como red.dev: el aviso, el selector de exámenes con New exam, Summary y Maxilar / Mandibular, la botonera de
   selección y el chart de sondaje de la librería. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28). */

const ARCADAS = ['Maxilar', 'Mandibular'] as const

const ahora = () => new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).replace(',', '')

/* Summary lee los números que calcula la librería, al abrirse. */
function leerResumen(): [string, string][] {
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
  const crear = () => {
    const nuevo = nuevoExamen(ahora())
    setExamenes(listaExamenes())
    setElegido(nuevo.id)
    aviso.ok(`Periodontal exam created on ${nuevo.fecha}.`)
  }

  return (
    <ExamLayout examen="Periodontal" seleccion={leerArea} condiciones={CONDICIONES.Periodontal}>
      <div className="flex min-w-0 flex-col gap-3">
        <Alert tone="info" title="To record findings, a periodontal exam must exist.">
          Use the exam selector to choose the most recent exam, or click New exam to create a new one.
        </Alert>

        <div className="flex flex-wrap items-end gap-3">
          <SelectField label="Exams" value={fechaDe(elegido)} onChange={cambiar} options={examenes.map((e) => e.fecha)} className="w-full sm:w-[280px]" />
          <Button size="md" onClick={crear}><Plus /> New exam</Button>
          <div className="ml-auto flex items-center gap-2">
            <Resumen />
            <Tabs aria-label="Arch" tabs={ARCADAS} value={arcada} onChange={setArcada} />
          </div>
        </div>

        <div ref={setLienzo} className={cn('relative flex min-w-0 flex-col gap-3 overflow-x-auto rounded-xl border border-line p-4', LIENZO_CHART)} data-examen>
          <OdontogramEmbed
            vista="perio" arcadaPerio={arcada === 'Maxilar' ? 0 : 1} controlesAbiertos={false} onCerrarControles={() => {}}
            accionesBarra={<BotoneraDientes raiz={lienzo} denticion={false} />}
          />
        </div>
      </div>
    </ExamLayout>
  )
}
