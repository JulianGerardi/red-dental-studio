import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { useGridParejo } from '@/lib/columnasParejas'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs } from '@/components/ui/tabs'
import { ConMotivo } from '@/components/ui/tooltip'
import { ExamLayout, HOY, PROFESIONAL_SESION, esDelExamen, useFindingsPaciente } from './ExamLayout'
import type { Finding, FindingStatus } from './dental/data'
import { BotonVoz } from './voz/BotonVoz'
import { useEstadoEncuentro } from '@/lib/encuentro'
import { control } from '@/components/patients/form'
import { CHIP_OPCION, CHIP_OPCION_LIBRE, SELECCIONADO, TABLA_ENCABEZADO, TABLA_FILA, TABLA_MARCO, TARJETA_PANEL } from '@/lib/estilos'
import { CATEGORIAS_EXAMEN, MAX_DESCRIPCION, type ExamenCondiciones } from '@/data/examenesCondiciones'

/* ROS y Physical, el mismo formulario de red.dev: categorías, cada condición Negative / Positive con su descripción, los
   negativos por categoría y de todas, y Save. Ver design-reference/figma/modulos/clinical-mode.md (2026-12-02). */

export type Resultado = 'Negative' | 'Positive'
export type Respuesta = { resultado: Resultado | null; nota: string }

const RESULTADOS: Resultado[] = ['Negative', 'Positive']
/* Lo que el formulario muestra como Positive; In treatment y Externally treated no se tocan desde acá (red.dev). */
const POSITIVOS: FindingStatus[] = ['Active', 'Monitoring', 'No treatment needed', 'Patient declined', 'Clinic declined']
const BLOQUEADOS: FindingStatus[] = ['In treatment', 'Externally treated']
const GRILLA = 'grid grid-cols-[var(--cols,minmax(140px,1fr)_176px_minmax(200px,1.6fr))] gap-3'
export const SIN_ENCUENTRO_EXAMEN = 'Start an encounter for this patient before saving the exam.'
const OTRO: Record<ExamenCondiciones, ExamenCondiciones> = { ROS: 'Physical', Physical: 'ROS' }

export const delaCondicion = (findings: Finding[], examen: string, condicion: string) =>
  findings.find((f) => f.kind === 'condition' && !f.area && f.condition === condicion && esDelExamen(f, examen))

export function respuestaGuardada(f?: Finding): Respuesta {
  if (!f || BLOQUEADOS.includes(f.status)) return { resultado: null, nota: '' }
  return { resultado: POSITIVOS.includes(f.status) ? 'Positive' : 'Negative', nota: f.notes }
}

/** Save del examen: cada respuesta cambiada, aplicada sobre los findings del paciente. */
export function conRespuestas(lista: Finding[], examen: ExamenCondiciones, cambiadas: [string, Respuesta][]): Finding[] {
  let nueva = [...lista]
  for (const [c, { resultado, nota }] of cambiadas) {
    if (!resultado) continue
    const propio = delaCondicion(nueva, examen, c)
    const status: FindingStatus = resultado === 'Positive' ? 'Active' : 'Discarded'
    if (propio && !(resultado === 'Positive' && !POSITIVOS.includes(propio.status) && !BLOQUEADOS.includes(propio.status))) {
      /* El mismo finding: cambia el resultado (Positive → Negative lo descarta, CON-1406) o sólo la nota. */
      const sigue = BLOQUEADOS.includes(propio.status) || (resultado === 'Positive' && POSITIVOS.includes(propio.status))
      nueva = nueva.map((f) => (f.id === propio.id ? { ...f, status: sigue ? f.status : status, notes: nota.trim() } : f))
      continue
    }
    /* Positive en ROS y en Physical es un solo finding, con los dos exámenes y las notas una debajo de otra (CON-2295, CON-2497). */
    const delOtro = resultado === 'Positive' ? nueva.find((f) => f.kind === 'condition' && !f.area && f.condition === c && esDelExamen(f, OTRO[examen]) && !esDelExamen(f, examen) && POSITIVOS.includes(f.status)) : undefined
    if (delOtro) {
      nueva = nueva.map((f) => (f.id === delOtro.id ? { ...f, examen: \`\${f.examen}, \${examen}\`, notes: [f.notes, nota.trim()].filter(Boolean).join('\\n') } : f))
      continue
    }
    /* Negative → Positive crea uno nuevo; el descartado o tratado queda (CON-1406, CON-1452). */
    nueva = [{
      id: \`F-\${examen}-\${Date.now()}-\${c}\`, area: '', condition: c, descriptor: '', date: HOY, status, tooth: null,
      provider: PROFESIONAL_SESION, surfaces: [], notes: nota.trim(), linked: [], diagnoses: [], examen, kind: 'condition',
    }, ...nueva]
  }
  return nueva
}

export function CondicionesExam({ examen }: { examen: ExamenCondiciones }) {
  const { findings, setFindings } = useFindingsPaciente()
  const [encuentro] = useEstadoEncuentro()
  const categorias = CATEGORIAS_EXAMEN[examen]
  const [categoria, setCategoria] = useState(categorias[0].nombre)
  const todas = useMemo(() => [...new Set(categorias.flatMap((c) => c.condiciones))], [categorias])

  const guardadas = useMemo(
    () => Object.fromEntries(todas.map((c) => [c, respuestaGuardada(delaCondicion(findings, examen, c))])) as Record<string, Respuesta>,
    [findings, examen, todas],
  )
  const [cambios, setCambios] = useState<Record<string, Respuesta>>({})
  const respuesta = (c: string) => cambios[c] ?? guardadas[c]
  const cambiadas = todas.filter((c) => cambios[c] && (cambios[c].resultado !== guardadas[c].resultado || cambios[c].nota.trim() !== guardadas[c].nota.trim()))

  const responder = (c: string, r: Partial<Respuesta>) => setCambios((x) => ({ ...x, [c]: { ...respuesta(c), ...r } }))
  const condicionesDe = (nombre?: string) => (nombre ? categorias.find((c) => c.nombre === nombre)?.condiciones ?? [] : todas)
  /* Los dos negativos se ven marcados cuando todo está en Negative: al pasar algo a Positive se apagan solos (CON-2305). */
  const todasNegativas = (cs: string[]) => cs.every((c) => respuesta(c).resultado === 'Negative')
  /* Apagarlos vuelve a lo guardado, como red.dev. */
  function negativas(cs: string[], on: boolean) {
    setCambios((x) => {
      const n = { ...x }
      for (const c of cs) {
        if (on) n[c] = { ...respuesta(c), resultado: 'Negative' }
        else delete n[c]
      }
      return n
    })
  }

  const actual = [...condicionesDe(categoria)].sort((a, b) => a.localeCompare(b))
  /* Sin encuentro no se puede guardar (precondición, con su motivo); sin cambios, Save avisa en vez de deshabilitarse
     (figma/README.md, "Botón Save e íconos", 2026-12-03). */
  const motivo = encuentro !== 'enCurso' ? SIN_ENCUENTRO_EXAMEN : undefined

  function guardar() {
    if (!cambiadas.length) return aviso.info('No changes to save.')
    setFindings((lista) => conRespuestas(lista, examen, cambiadas.map((c) => [c, cambios[c]!])))
    setCambios({})
    aviso.ok('The condition has been successfully saved to the exam.')
  }

  const pareja = useGridParejo([{ min: 140, achica: true }, { min: 176 }, { min: 200, achica: true }])
  return (
    <ExamLayout examen={examen} sinCondicion sinNoFinding soloDelExamen findingsAlAlto extra={<BotonVoz examen={examen} />}>
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        <Tabs aria-label={\`\${examen} categories\`} tabs={categorias.map((c) => c.nombre)} value={categoria} onChange={setCategoria} />

        <div className={cn(TARJETA_PANEL, 'flex min-h-0 flex-1 flex-col gap-3 p-4')}>
          <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2">
            <label className="relative pointer-coarse:after:absolute pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-2 flex items-center gap-2 text-[13px] font-medium text-ink-muted">
              <Checkbox label="Mark Category as Negative" on={todasNegativas(actual)} onChange={(v) => negativas(actual, v)} />
              Mark Category as Negative
            </label>
            <label className="relative pointer-coarse:after:absolute pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-2 flex items-center gap-2 text-[13px] font-medium text-ink-muted">
              <Checkbox label="Negative All Categories" on={todasNegativas(todas)} onChange={(v) => negativas(todas, v)} />
              Negative All Categories
            </label>
          </div>

          <div className="overflow-x-auto">
            <div ref={pareja.ref} style={pareja.style} role="table" aria-label={\`\${examen} · \${categoria}\`} className={cn(TABLA_MARCO, 'min-w-[560px] max-md:min-w-0')}>
              {/* Celular: cada condición apilada (nombre, resultado y descripción), sin deslizar de costado (clinical-mode.md, 2026-12-12). */}
              <div role="row" data-fila-pareja className={cn(GRILLA, TABLA_ENCABEZADO, 'max-md:hidden')}>
                <span role="columnheader">Conditions</span>
                <span role="columnheader">Results</span>
                <span role="columnheader">Description</span>
              </div>
              {actual.map((c) => {
                const r = respuesta(c)
                return (
                  <div key={c} role="row" data-fila-pareja className={cn(GRILLA, TABLA_FILA, 'max-md:grid-cols-1! max-md:gap-2 max-md:py-3')}>
                    <span role="cell" className="text-ink max-md:font-semibold">{c}</span>
                    <div role="cell">
                      <div role="radiogroup" aria-label={\`\${c} result\`} className="flex gap-1.5">
                        {RESULTADOS.map((o) => (
                          <button
                            key={o} type="button" role="radio" aria-checked={r.resultado === o}
                            onClick={() => responder(c, { resultado: o })}
                            className={cn(CHIP_OPCION, 'flex-1', r.resultado === o ? SELECCIONADO : CHIP_OPCION_LIBRE)}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div role="cell">
                      {/* Escribir una descripción sin resultado marca la condición como Positive (red.dev). */}
                      <textarea
                        value={r.nota} rows={1} maxLength={MAX_DESCRIPCION} aria-label={\`\${c} description\`}
                        placeholder={\`Add description (Max. \${MAX_DESCRIPCION} characters)\`}
                        onChange={(e) => responder(c, { nota: e.target.value })}
                        onBlur={(e) => { if (e.target.value.trim() && !r.resultado) responder(c, { resultado: 'Positive' }) }}
                        className={cn(control(), 'h-auto min-h-9 [field-sizing:content] resize-y px-3 py-2 leading-[18px] max-lg:min-h-[54px]')}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Save a la derecha y md, como el pie de Periodontal (clinical-mode.md, 2026-12-10). */}
          <div className="mt-auto flex justify-end pt-2">
            <ConMotivo motivo={motivo}>
              <Button size="md" disabled={!!motivo} onClick={guardar}>Save</Button>
            </ConMotivo>
          </div>
        </div>
      </div>
    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};