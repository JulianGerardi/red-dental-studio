import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
import { WORKFLOWS, contestada, preguntasVisibles, type PasoWorkflow, type Pregunta, type ProgresoWorkflow, type Valor, type Workflow } from '@/data/workflows'
import { cual, enLetras, limpiar, numero } from '@/components/clinical/voz/comandos'
import { aviso, hecho, pide, type Respuesta } from '@/components/clinical/voz/modulos'
import { sinMovimiento } from '@/lib/accesibilidad'
import { frasesDe, leerRespuesta, opcionesDe, pistaDe, respuestaCorta, seNumera } from './cuestionario'
import { useAsistenteVoz, useManejadorVoz } from './contexto'

/* Treatment por voz: la pregunta activa se contesta hablando y pasa sola a la que sigue, también a las que se abren por
   una respuesta. Nada se guarda sin decir "Save". Ver clinical-mode.md (2026-12-30, voz en Treatment). */

/* Con el paso contestado ninguna pregunta escucha: un "no" suelto de la charla no pisa la última respuesta. */
const LISTO = '-'

const ORDENES = ['next', 'back', 'previous question', 'skip', 'clear answer', 'undo', 'save', 'whats missing', 'no to the rest', 'next workflow', 'create narrative', 'repeat question']
const AYUDA: [string, string][] = [
  ['Yes', 'Or the option, its number, a date, a tooth…'], ['Next · Back · Skip', 'Move between questions'],
  ['Question 12', 'Jump to a question of this step'], ['No to the rest', 'Answers the pending Yes / No questions, after you confirm'],
  ['Clear answer · Undo', 'Fix the last answer'], ['What’s missing', 'Goes to the first required question left'],
  ['Save', 'Saves the step and opens the next one'], ['Open Triage', 'Any workflow or step, by its name'],
]

export function useVozTreatment({ wf, estado, paso, abrirPaso, elegirWorkflow, responder, guardar, narrativa, sinEncuentro }: {
  wf: Workflow
  estado: ProgresoWorkflow
  paso?: PasoWorkflow
  abrirPaso: (id: string) => void
  elegirWorkflow: (id: string) => void
  responder: (pregunta: string, v: Valor) => void
  /** Guarda el paso abierto y abre el que sigue. */
  guardar: () => void
  narrativa: () => boolean
  sinEncuentro: boolean
}) {
  const voz = useAsistenteVoz()
  const activa = !!voz?.activa
  const [actual, setActual] = useState<string | null>(null)
  const deshacer = useRef<{ paso: string; id: string; antes: Valor | undefined }[]>([])
  const enBloque = useRef<string[] | null>(null)

  /* Una frase puede traer varias respuestas ("yes, no, no"): cada una parte de lo que dejó la anterior, antes de que React
     vuelva a dibujar. */
  const r = useRef(estado.respuestas)
  r.current = estado.respuestas
  const visibles = () => (paso ? preguntasVisibles(paso.preguntas, r.current) : [])
  const lista = visibles()
  const siguiente = lista.find((p) => !contestada(r.current[p.id]))
  /* Sin elegir ninguna, o si la elegida dejó de verse, arranca en la primera sin contestar. */
  const enCurso = actual === LISTO ? undefined : lista.find((p) => p.id === actual) ?? siguiente
  const foco = useRef(enCurso?.id)
  foco.current = enCurso?.id
  const ir = (p: Pregunta) => { foco.current = p.id; setActual(p.id) }

  useEffect(() => { setActual(null); deshacer.current = []; enBloque.current = null }, [paso?.id, wf.id])

  /* Con varias opciones, piezas o texto se queda en la pregunta hasta "Next", también si se contesta con el dedo. */
  const espera = enCurso && !['yesno', 'check', 'single'].includes(enCurso.tipo) ? enCurso.id : null
  useEffect(() => { if (activa && espera) setActual(espera) }, [activa, espera])

  /* La activa queda siempre a la vista: al centro o, si no entra, desde arriba. */
  const id = activa ? enCurso?.id : undefined
  useEffect(() => {
    const el = id && document.querySelector(\`[data-pregunta="\${id}"]\`)
    if (el) el.scrollIntoView({ block: el.clientHeight > window.innerHeight * 0.75 ? 'start' : 'center', behavior: sinMovimiento() ? 'auto' : 'smooth' })
  }, [id])

  const poner = (p: Pregunta, v: Valor) => {
    deshacer.current.push({ paso: paso!.id, id: p.id, antes: r.current[p.id] })
    r.current = { ...r.current, [p.id]: v }
    responder(p.id, v)
  }
  const faltan = () => visibles().filter((p) => !p.opcional && !contestada(r.current[p.id]))
  /* Contestada una, la próxima sin contestar hacia abajo; si no hay, la que haya quedado atrás. */
  const avanzar = (desde: string, dicho: string): Respuesta => {
    const l = visibles(), i = l.findIndex((p) => p.id === desde)
    const libre = (p: Pregunta) => !contestada(r.current[p.id])
    const prox = l.slice(i + 1).find(libre) ?? l.find((p) => libre(p) && !p.opcional)
    if (prox) { ir(prox); return hecho(dicho) }
    foco.current = LISTO
    setActual(LISTO)
    return hecho(\`\${dicho.split(' · ')[0]} · step ready, say “Save”\`)
  }

  function orden(f: string, aprox: boolean): Respuesta | null {
    const l = visibles(), p = l.find((x) => x.id === foco.current)
    const bloque = enBloque.current
    enBloque.current = null
    if (bloque) {
      if (f === 'confirm') {
        for (const x of bloque) { const q = visibles().find((y) => y.id === x); if (q) poner(q, 'No') }
        return avanzar(bloque.at(-1)!, \`\${bloque.length} answered No\`)
      }
      if (f === 'cancel' || f === 'no') return hecho('Nothing changed')
    }
    if (f === 'start encounter' || f === 'resume encounter') return null

    const wfDicho = f.match(/^(?:open|go to|start) (.+)$/)?.[1]
    if (wfDicho) {
      const nombre = aprox ? cual(wfDicho, [...WORKFLOWS.map((w) => limpiar(w.nombre)), ...wf.pasos.map((x) => limpiar(x.nombre))]) ?? wfDicho : wfDicho
      const otroPaso = wf.pasos.find((x) => limpiar(x.nombre) === nombre)
      if (otroPaso && otroPaso.id !== paso?.id) { abrirPaso(otroPaso.id); return hecho(otroPaso.nombre) }
      const w = WORKFLOWS.find((x) => limpiar(x.nombre) === nombre)
      if (w) { elegirWorkflow(w.id); return hecho(w.nombre) }
    }
    if (f === 'next workflow') {
      const i = WORKFLOWS.indexOf(wf), w = WORKFLOWS[(i + 1) % WORKFLOWS.length]!
      elegirWorkflow(w.id)
      return hecho(w.nombre)
    }
    if (f === 'create narrative' || f === 'review narrative') return narrativa() ? hecho('Clinical narrative') : aviso('Save at least one step first.')
    if (!paso || !l.length) return f === 'save' ? aviso('Open a step to save it.') : null

    if (f === 'save' || f === 'save step') {
      if (sinEncuentro) return aviso('Encounter required · say “Start encounter”')
      const f1 = faltan()
      if (f1.length) { ir(f1[0]!); return aviso(\`\${f1.length} required \${f1.length === 1 ? 'question' : 'questions'} left\`) }
      const quedan = wf.pasos.filter((x) => x.id !== paso.id && !estado.guardados.includes(x.id))
      guardar()
      return hecho(quedan.length ? \`\${paso.nombre} saved · \${quedan[0]!.nombre}\` : \`\${wf.nombre} completed · say “Next workflow”\`)
    }
    if (f === 'whats missing' || f === 'what is missing') {
      const f1 = faltan()
      if (!f1.length) return hecho('Nothing missing · say “Save”')
      ir(f1[0]!)
      return pide(\`\${f1.length} required \${f1.length === 1 ? 'question' : 'questions'} left\`)
    }
    if (f === 'undo' || f === 'scratch that') {
      const u = deshacer.current.pop()
      if (!u) return aviso('Nothing to undo.')
      r.current = { ...r.current, [u.id]: u.antes ?? '' }
      responder(u.id, u.antes ?? '')
      foco.current = u.id
      setActual(u.id)
      return hecho('Undone')
    }
    if (f === 'no to the rest' || f === 'no to all' || f === 'all no') {
      const b = l.filter((x) => x.tipo === 'yesno' && !contestada(r.current[x.id]))
      if (!b.length) return aviso('No Yes / No questions left in this step.')
      enBloque.current = b.map((x) => x.id)
      return pide(\`Answer No to \${b.length} \${b.length === 1 ? 'question' : 'questions'}? Say “Confirm”\`)
    }
    const num = f.match(/^(?:go to )?question (?:number )?(.+)$/)
    if (num) {
      const n = numero(num[1]!), x = l[(n ?? 0) - 1]
      if (!x) return aviso(\`This step has \${l.length} \${l.length === 1 ? 'question' : 'questions'}.\`)
      ir(x)
      return hecho(\`Question \${n}\`)
    }
    if (!p) {
      if (f === 'back' || f === 'previous question' || f === 'previous') { ir(l.at(-1)!); return hecho(\`Question \${l.length}\`) }
      return f === 'next' || f === 'done' ? hecho('Step ready · say “Save”') : null
    }
    const i = l.indexOf(p)
    if (f === 'next' || f === 'next question' || f === 'done' || f === 'skip') {
      if (!l[i + 1]) {
        if (faltan().length) return aviso(\`\${faltan().length} required left · say “What’s missing”\`)
        foco.current = LISTO
        setActual(LISTO)
        return hecho('Step ready · say “Save”')
      }
      ir(l[i + 1]!)
      return !p.opcional && !contestada(r.current[p.id]) ? pide('Left unanswered · it’s required') : hecho(f === 'skip' ? 'Skipped' : \`Question \${i + 2}\`)
    }
    if (f === 'back' || f === 'previous question' || f === 'previous') { if (!i) return aviso('This is the first question.'); ir(l[i - 1]!); return hecho(\`Question \${i}\`) }
    if (f === 'repeat question' || f === 'repeat') return pide(p.texto)
    if (f === 'clear answer' || f === 'clear') { poner(p, ''); return hecho('Answer cleared') }
    /* Sin nada que marcar en una de varias opciones: se deja vacía y sigue. */
    if (f === 'none' && p.tipo === 'multiple' && !p.opciones?.some((o) => /^none/i.test(o))) {
      poner(p, [])
      if (!p.opcional) return aviso('Pick at least one option.')
      if (l[i + 1]) ir(l[i + 1]!)
      return hecho('None')
    }
    const leida = leerRespuesta(p, f, r.current[p.id], aprox)
    if (leida) {
      if ('aviso' in leida) return aviso(leida.aviso)
      poner(p, leida.valor)
      const dicho = leida.dicho ?? respuestaCorta(leida.valor)
      /* Hablan el odontólogo y el paciente: se repite la respuesta con su pregunta, para ver a cuál fue. */
      return leida.sigue ? avanzar(p.id, \`\${dicho} · \${p.texto}\`) : hecho(dicho)
    }
    /* "Yes no no yes": varias Yes / No seguidas, de un tirón. */
    const seguidas = f.split(' ').filter((x) => x !== 'and')
    if (p.tipo === 'yesno' && seguidas.length > 1 && seguidas.every((x) => x === 'yes' || x === 'no')) {
      let ultima: Respuesta | null = null, n = 0
      for (const x of seguidas) {
        const q = visibles().find((y) => y.id === foco.current)
        if (q?.tipo !== 'yesno' || (n && contestada(r.current[q.id]))) break
        poner(q, x === 'yes' ? 'Yes' : 'No')
        ultima = avanzar(q.id, \`\${++n} answered\`)
      }
      return n < seguidas.length ? aviso(\`\${n} of \${seguidas.length} answered · check from here\`) : ultima
    }
    return null
  }

  const dictar = enCurso?.tipo === 'text' ? (texto: string): Respuesta => {
    const antes = typeof r.current[enCurso.id] === 'string' ? (r.current[enCurso.id] as string) : ''
    const t = texto.trim().replace(/\\.$/, '')
    /* El campo admite 500 caracteres (CON-2258). */
    const todo = \`\${antes ? \`\${antes} \` : ''}\${t.charAt(0).toUpperCase()}\${t.slice(1)}.\`
    if (todo.length > 500) return aviso('This answer is full: 500 characters.')
    poner(enCurso, todo)
    return hecho('Added · keep talking or say “Next”')
  } : null

  /* El avance es del workflow entero: los pasos sin abrir también cuentan. */
  const todas = wf.pasos.flatMap((x) => preguntasVisibles(x.preguntas, r.current))
  const hechas = todas.filter((p) => contestada(r.current[p.id])).length
  const paraLeer = enCurso && \`\${enCurso.texto} \${enCurso.tipo === 'single' || enCurso.tipo === 'multiple' ? (enCurso.opciones ?? []).join(', ') : ''}\`.trim()

  useManejadorVoz('treatment', 30, {
    orden, dictar,
    frases: () => [...ORDENES, ...(enCurso ? frasesDe(enCurso) : []), ...lista.map((_, i) => \`question \${enLetras(i + 1)}\`), ...WORKFLOWS.map((w) => \`open \${limpiar(w.nombre)}\`), ...wf.pasos.map((x) => \`open \${limpiar(x.nombre)}\`)],
    avance: \`\${hechas} of \${todas.length}\`,
    leer: paraLeer,
    opciones: enCurso ? (enCurso.tipo === 'check' ? ['Yes', 'No'] : opcionesDe(enCurso)) : paso && lista.length ? ['Save', 'Back'] : ['Next workflow'],
    numeradas: enCurso && seNumera(enCurso),
    elegidas: enCurso?.tipo === 'multiple' ? ([r.current[enCurso.id] ?? []].flat() as string[]) : undefined,
    pregunta: enCurso?.texto,
    pista: enCurso && pistaDe(enCurso),
    sugerencias: enCurso ? ['Next', 'Back', 'Clear answer', 'No to the rest', 'What’s missing', 'Save'] : ['Save', 'Back', 'Next workflow', 'Create narrative'],
    deshacer: deshacer.current.length > 0,
    ayuda: AYUDA,
  })

  return { voz, activa, pregunta: id ?? null, pista: enCurso ? pistaDe(enCurso) : '', elegir: setActual }
}
`})))()}export{r as n,n as r,i as t};