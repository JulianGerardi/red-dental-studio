import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { Pill } from '@/components/ui/pill'
import { CATEGORIAS_EXAMEN, MAX_DESCRIPCION, type ExamenCondiciones } from '@/data/examenesCondiciones'
import { SIN_ENCUENTRO_EXAMEN, conRespuestas, delaCondicion, respuestaGuardada, type Respuesta, type Resultado } from '../CondicionesExam'
import type { Finding } from '../dental/data'
import { limpiar } from './comandos'
import { aviso, hecho, mayuscula, type ModuloVoz } from './modulos'
import { ARRIBA, NOMBRADO, PANEL, SIN_GUARDAR } from './piezas'

/* ROS y Physical por voz: el mismo formulario (Negative / Positive, descripción, negativos por categoría y de todas, Save),
   con lo dicho pendiente hasta guardar. Ver design-reference/figma/modulos/clinical-mode.md (2026-12-13). */

export type EstadoCondiciones = { cambios: Record<string, Respuesta>; ultima: string | null }

const todasDe = (ex: ExamenCondiciones) => [...new Set(CATEGORIAS_EXAMEN[ex].flatMap((c) => c.condiciones))]
/* "H.E.E.N.T" se dice "heent"; "Genitourinary/Renal", entero o por su primera palabra. */
const dichoDe = (nombre: string) => limpiar(nombre.replace(/\\./g, ''))

/** Cada condición con lo guardado y lo dicho encima, y cuáles cambiaron. */
function leer(s: EstadoCondiciones, findings: Finding[], ex: ExamenCondiciones) {
  const todas = todasDe(ex)
  const guardadas = Object.fromEntries(todas.map((c) => [c, respuestaGuardada(delaCondicion(findings, ex, c))]))
  const respuesta = (c: string) => s.cambios[c] ?? guardadas[c]!
  const cambiadas = todas.filter((c) => s.cambios[c] && (s.cambios[c].resultado !== guardadas[c]!.resultado || s.cambios[c].nota.trim() !== guardadas[c]!.nota.trim()))
  return { todas, respuesta, cambiadas }
}

export const CONDICIONES_VOZ: ModuloVoz<EstadoCondiciones> = {
  inicial: () => ({ cambios: {}, ultima: null }),
  info: (s, c) => { const n = leer(s, c.findings, c.examen as ExamenCondiciones).cambiadas.length; return n ? \`\${n} unsaved \${n === 1 ? 'change' : 'changes'} · say “Save”\` : '' },
  tips(s, c) {
    const ex = c.examen as ExamenCondiciones
    const { todas, respuesta, cambiadas } = leer(s, c.findings, ex)
    const libre = todas.find((x) => !respuesta(x).resultado) ?? todas[0]!
    return [...(cambiadas.length ? ['Save'] : []), ...(s.ultima ? ['Note …'] : []), \`\${libre} positive\`, \`\${CATEGORIAS_EXAMEN[ex][0]!.nombre} negative\`, 'All negative']
  },
  orden(s, f, c) {
    const ex = c.examen as ExamenCondiciones
    const { todas, respuesta, cambiadas } = leer(s, c.findings, ex)
    const con = (cambios: EstadoCondiciones['cambios'], ultima: string | null, texto: string) => {
      c.anotar('The exam is as before', () => s)
      return { ...hecho(texto), s: { cambios, ultima } }
    }
    if (f === 'save') {
      /* Las reglas del Save del examen: encuentro en curso y algo cambiado. */
      if (!c.conEncuentro) return aviso(SIN_ENCUENTRO_EXAMEN)
      if (!cambiadas.length) return aviso('No changes to save.')
      const antes = c.findings
      c.setFindings((lista) => conRespuestas(lista, ex, cambiadas.map((x) => [x, s.cambios[x]!])))
      c.anotar(\`\${cambiadas.length} \${cambiadas.length === 1 ? 'condition is' : 'conditions are'} unsaved again\`, () => { c.setFindings(antes); return s })
      return { ...hecho('The condition has been successfully saved to the exam.'), s: { cambios: {}, ultima: null } }
    }
    if (f === 'clear' || f === 'discard changes') return con({}, null, 'Unsaved changes discarded')
    const nota = f.match(/^(?:note|description) (.+)$/)
    if (nota) {
      if (!s.ultima) return aviso('Say a condition first, like “Chest pain positive”.')
      /* Una descripción sin resultado marca la condición como Positive (red.dev). */
      return con({ ...s.cambios, [s.ultima]: { resultado: respuesta(s.ultima).resultado ?? 'Positive', nota: mayuscula(nota[1]!).slice(0, MAX_DESCRIPCION) } }, s.ultima, \`\${s.ultima} · description added\`)
    }
    const derecho = f.match(/^(?:mark )?(.+?)(?: as| is)? (negative|positive)$/)
    const alReves = f.match(/^(negative|positive) (.+)$/)
    const niega = f.match(/^(?:no|denies) (.+)$/)
    const [que, como] = derecho ? [derecho[1]!, derecho[2]!] : alReves ? [alReves[2]!, alReves[1]!] : niega ? [niega[1]!, 'negative'] : []
    if (!que) return null
    const resultado: Resultado = como === 'positive' ? 'Positive' : 'Negative'
    const marcar = (cs: string[]) => ({ ...s.cambios, ...Object.fromEntries(cs.map((x) => [x, { ...respuesta(x), resultado }])) })
    const condicion = todas.find((x) => limpiar(x) === que) ?? (todas.filter((x) => limpiar(x).includes(que)).length === 1 ? todas.find((x) => limpiar(x).includes(que)) : undefined)
    if (condicion) return con(marcar([condicion]), condicion, \`\${condicion} · \${resultado}\`)
    const todo = /^(all|everything|all categories)$/.test(que)
    const categoria = CATEGORIAS_EXAMEN[ex].find((x) => dichoDe(x.nombre) === que || dichoDe(x.nombre).split(' ')[0] === que)
    if (!todo && !categoria) return null
    /* Como los dos checks del examen: una categoría o todas, sólo en Negative (CON-2305). */
    if (resultado === 'Positive') return aviso('Only Negative can be set for a whole category.')
    const cs = todo ? todas : categoria!.condiciones
    return con(marcar(cs), null, \`\${todo ? 'All categories' : categoria!.nombre} · \${cs.length} Negative\`)
  },
}

export function EscenaCondiciones({ s, examen, findings }: { s: EstadoCondiciones; examen: ExamenCondiciones; findings: Finding[] }) {
  const { respuesta, cambiadas } = leer(s, findings, examen)
  return (
    <div className="absolute inset-x-12 columns-4 gap-5" style={{ top: ARRIBA }}>
      {CATEGORIAS_EXAMEN[examen].map((cat) => (
        <section key={cat.nombre} aria-label={cat.nombre} className={cn(PANEL, 'mb-5 flex break-inside-avoid flex-col gap-1 p-3')}>
          <h2 className="px-2 pt-1 pb-1 text-[16px] font-semibold text-ink-medium">{cat.nombre}</h2>
          <ul className="flex flex-col gap-1">
            {[...cat.condiciones].sort((a, b) => a.localeCompare(b)).map((c) => {
              const r = respuesta(c)
              return (
                <li key={c} aria-current={c === s.ultima || undefined} className={cn('flex min-h-11 items-center gap-3 rounded-[10px] px-2 py-1.5', cambiadas.includes(c) && SIN_GUARDAR, c === s.ultima && NOMBRADO)}>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[19px] leading-tight font-semibold">{c}</span>
                    {r.nota && <span className="truncate text-[15px] text-ink-medium">{r.nota}</span>}
                  </span>
                  {r.resultado
                    ? <Pill tone={r.resultado === 'Positive' ? 'info' : 'neutral'} className="shrink-0 px-3 py-0.5 text-[15px]">{r.resultado}</Pill>
                    : <span className="shrink-0 px-2 text-[18px] text-ink-faint">—</span>}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};