import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Volume2, VolumeX } from 'lucide-react'
import { SIN_MIC, useMicrofono, type EstadoMic } from '@/components/clinical/voz/useMicrofono'
import { cual, frases, limpiar, parecidas, sinRelleno } from '@/components/clinical/voz/comandos'
import { hecho, type Respuesta } from '@/components/clinical/voz/modulos'
import { Button } from '@/components/ui/button'
import { usePatients } from '@/data/patientsStore'
import { decirEnVoz, callarVoz, puedeLeer } from '@/lib/accesibilidad'
import { OlaInicio } from './OlaInicio'
import { cn } from '@/lib/utils'
import { PanelVoz, type Turno } from './PanelVoz'
import { BarraVoz } from './BarraVoz'
import { BarraCelular } from './BarraCelular'
import { quisoDecir, sugerir, type Frase } from './sugerencias'
import { coinciden } from './cuestionario'
import { ContextoVoz, IR, type ManejadorVoz } from './contexto'
import { useMedia } from '@/lib/media'
import { EXAMENES, REGISTROS } from '@/data/clinical-mode'

/* La voz de toda la app: se prende desde la pestaña del borde derecho y abre el panel de la conversación. No reemplaza la
   pantalla: la maneja y le hace lugar. Ver clinical-mode.md (2026-12-31, panel de vidrio). */

const DESTINOS: Record<string, string> = {
  dashboard: '/', home: '/', patients: '/patients', scheduling: '/scheduling', schedule: '/scheduling', calendar: '/scheduling',
  billing: '/billing', claims: '/billing/claims', messages: '/message', contacts: '/contacts', documents: '/documents',
  reports: '/reports', help: '/help', notifications: '/notifications', settings: '/settings',
}
/* Las secciones, una vez cada una y con todos sus nombres. */
const SECCIONES: Frase[] = Object.values(Object.entries(DESTINOS).reduce<Record<string, Frase>>((a, [k, ruta]) => ({ ...a, [ruta]: a[ruta] ? { ...a[ruta], claves: \`\${a[ruta].claves} \${k}\` } : { dice: \`Go to \${k[0]!.toUpperCase()}\${k.slice(1)}\`, claves: k } }), {}))
const PROPIAS = ['stop listening', 'start listening', 'turn off voice', 'read aloud', 'stop reading', 'what can i say']
const AYUDA: [string, string][] = [
  ['Go to Scheduling', 'Any section of the app'], ['Open patient and the name', 'The patient’s record'],
  ['Go back', 'The previous screen'], ['Stop listening', 'Pause · “Start listening” to resume'],
]

/* Lo que se dice al pasar y no es un intento de contestar. */
const MULETILLAS = ['ok', 'okay', 'right', 'so', 'well', 'um', 'uh', 'hmm', 'mm', 'mhm', 'oh', 'and', 'please', 'thanks', 'thank you', 'alright', 'sure']
const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

/* Cuántas veces seguidas no se entendió, lo último que se oyó y a qué se parece. */
type Fallo = { veces: number; quiso: string[]; elige?: boolean; oido: string }
const SIN_FALLO: Fallo = { veces: 0, quiso: [], oido: '' }

type Estado = Respuesta & { dicho: string; vivo: boolean }
const CALLADA: Estado = { tono: 'idle', respuesta: '', dicho: '', vivo: false }

export function AsistenteVozProvider({ children }: { children: ReactNode }) {
  const [busqueda] = useSearchParams()
  /* Sólo para las pruebas y la demo: ?typed escribe lo que se diría y ?listen entra con la voz prendida. */
  const escrito = useRef(busqueda.has('typed')).current
  const [prendida, setPrendida] = useState(busqueda.has('listen'))
  const [pausada, setPausada] = useState(false)
  const [cedida, ceder] = useState(false)
  const [lee, setLee] = useState(false)
  const [ayuda, setAyuda] = useState(false)
  const [e, setE] = useState<Estado>(CALLADA)
  const [fallo, setFallo] = useState<Fallo>(SIN_FALLO)
  const [ola, setOla] = useState(false)
  /* La conversación o la barra, si se eligió; si no, según la pantalla. */
  const [conversacion, setConversacion] = useState<boolean | null>(null)
  const [quieta, setQuieta] = useState(false)
  /* Dónde estaba el botón que la prendió: de ahí salen la ola y el panel. */
  const [desde, setDesde] = useState<DOMRect>()
  const terminarOla = useCallback(() => setOla(false), [])
  const [turnos, setTurnos] = useState<Turno[]>([])
  const capas = useRef(new Map<string, { capa: number; m: { current: ManejadorVoz } }>())
  const [, redibujar] = useState(0)
  const actualizar = useCallback(() => redibujar((n) => n + 1), [])
  const registrar = useCallback((id: string, capa: number, m: { current: ManejadorVoz }) => {
    capas.current.set(id, { capa, m })
    actualizar()
    return () => { if (capas.current.get(id)?.m === m) capas.current.delete(id); actualizar() }
  }, [actualizar])
  const apagar = useCallback(() => { setPrendida(false); setAyuda(false); setFallo(SIN_FALLO); setE(CALLADA); setTurnos([]) }, [])
  const prender = useCallback((boton?: Element) => { setDesde(boton?.getBoundingClientRect()); setPausada(false); setConversacion(null); setE(CALLADA); setPrendida(true); setOla(true) }, [])
  const activa = prendida && !pausada && !cedida
  const valor = useMemo(() => ({ prendida, activa, prender, apagar, registrar, actualizar, ceder }), [prendida, activa, prender, apagar, registrar, actualizar])

  const manejadores = () => [...capas.current.values()].sort((a, b) => b.capa - a.capa).map((x) => x.m.current)
  const arriba = manejadores()[0]

  const { pathname } = useLocation()
  const irARuta = useNavigate()
  /* Lo pedido se ve desde arriba, no donde había quedado la pantalla anterior. */
  const navegar = (a: string | number) => { if (typeof a === 'number') irARuta(a); else { irARuta(a); window.scrollTo(0, 0) } }
  const { patients } = usePatients()
  const nombreDe = (p: { name: string }) => p.name.toLowerCase()

  /* La conversación es de un paciente: al cambiar de paciente arranca de nuevo. */
  const paciente = pathname.match(/^\\/patients\\/([^/]+)/)?.[1]
  const anterior = useRef(paciente)
  useEffect(() => {
    if (paciente && anterior.current && paciente !== anterior.current) setTurnos((t) => t.slice(-1))
    if (paciente) anterior.current = paciente
  }, [paciente])

  /* Lo que vale en toda la app; lo de cada pantalla se prueba antes. */
  function general(f: string, aprox: boolean): Respuesta | null {
    if (f === 'stop listening') { setPausada(true); return { tono: 'idle', respuesta: '' } }
    if (f === 'turn off voice') { apagar(); return { tono: 'idle', respuesta: '' } }
    if (f === 'what can i say' || f === 'help') { setAyuda((v) => !v); return { tono: 'listen', respuesta: '' } }
    if (f === 'read aloud') { if (!puedeLeer()) return { tono: 'warn', respuesta: 'This browser can’t read aloud.' }; setLee(true); return hecho('Reading questions aloud') }
    if (f === 'stop reading') { setLee(false); callarVoz(); return hecho('Reading off') }
    if (f === 'go back') { navegar(-1); return hecho('Back') }
    const a = f.match(IR)?.[1]
    if (!a) return null
    const quien = a.match(/^patient (.+)$/)?.[1]
    if (quien) {
      const nombre = aprox ? cual(quien, [...new Set(patients.map(nombreDe))]) ?? quien : quien
      const hallados = patients.filter((p) => nombreDe(p) === nombre || nombreDe(p).endsWith(\` \${nombre}\`))
      /* Dos pacientes con el mismo nombre: no se elige uno por él. */
      if (hallados.length > 1) return { tono: 'warn', respuesta: \`\${hallados.length} patients match “\${quien}” · open the right one from Patients\` }
      if (!hallados.length) return aprox ? { tono: 'warn', respuesta: \`No patient named “\${quien}”\` } : null
      navegar(\`/patients/\${hallados[0]!.id}\`)
      return hecho(hallados[0]!.name)
    }
    if (a === 'clinical mode') {
      if (!paciente) return { tono: 'warn', respuesta: 'Open a patient first.' }
      navegar(\`/patients/\${paciente}/clinical-mode\`)
      return hecho('Clinical Mode')
    }
    /* Las pestañas de Clinical Mode, desde la ficha del paciente. */
    const tabs = [...EXAMENES, ...REGISTROS]
    const tab = tabs.find((t) => limpiar(t) === a) ?? (aprox && paciente && !DESTINOS[a] ? cual(a, tabs) : undefined)
    if (tab) {
      if (!paciente) return { tono: 'warn', respuesta: \`Open a patient first to see \${tab}.\` }
      navegar(\`/patients/\${paciente}/clinical-mode?tab=\${encodeURIComponent(tab)}\`)
      return hecho(tab)
    }
    const destino = DESTINOS[a] ? a : aprox ? cual(a, Object.keys(DESTINOS)) : undefined
    if (!destino) return null
    navegar(DESTINOS[destino]!)
    return hecho(destino.charAt(0).toUpperCase() + destino.slice(1))
  }

  /** Lo dicho, entero. Devuelve si era una orden: la charla con el paciente no hace nada ni queda escrita. */
  function decir(texto: string, otras: string[] = [], directo = true, comoSeVe = texto): boolean {
    /* En pausa sólo se deja de oír: lo tocado o escrito sigue valiendo. */
    if (pausada && !directo) {
      if (['start listening', 'resume'].includes(sinRelleno(limpiar(texto)))) { setPausada(false); setE({ ...CALLADA, tono: 'listen' }); return true }
      return false
    }
    /* Con una ventana encima (un drawer, la narrativa) no se toca lo de atrás: sólo se la cierra. */
    const encima = document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]')
    if (encima) {
      const f = sinRelleno(limpiar(texto))
      if (f === 'stop listening') { setPausada(true); setE(CALLADA); return true }
      const cierra = ['close', 'cancel', 'go back'].includes(f)
      if (cierra) (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
      setE({ ...CALLADA, ...(cierra ? hecho('Closed') : { tono: 'listen', respuesta: 'Say “Close” to go back' }) })
      return cierra
    }
    const ms = manejadores()
    const preguntada = ms[0]?.pregunta
    const probar = (f: string, aprox: boolean): Respuesta | null => {
      for (const m of ms) {
        const r = m.orden(aprox ? cual(f, m.frases()) ?? f : f, aprox)
        if (r) return r
      }
      return general(aprox ? cual(f, PROPIAS) ?? f : f, aprox)
    }
    const dictar = ms[0]?.dictar
    const correr = (t: string, aprox: boolean) => {
      let ultima: Respuesta | null = null
      /* Entera primero ("three, five and nineteen" es una sola respuesta) y, si no, orden por orden. */
      const entera = probar(sinRelleno(limpiar(t.replace(/,/g, ' and ').replace(/ and\\s+and /g, ' and ').replace(/\\.$/, ''))), aprox)
      if (entera) return entera
      const lista = frases(t)
      if (lista.length < 2) return null
      for (const f of lista) { const r = probar(sinRelleno(f), aprox); if (r) ultima = r }
      return ultima
    }
    let r: Respuesta | null = null
    /* Dictando, sólo es orden lo que se oyó tal cual: lo demás es la respuesta. */
    if (dictar) r = probar(sinRelleno(limpiar(texto).replace(/\\.$/, '')), false) ?? dictar(texto)
    else buscar: for (const aprox of [false, true]) for (const t of [texto, ...otras]) { r = correr(t, aprox); if (r) break buscar }
    if (!r) {
      const t = sinRelleno(limpiar(texto))
      /* Más de cuatro palabras es charla, salvo que se haya escrito: eso siempre se contesta. */
      if ((t.split(' ').length > 4 && (!directo || escrito)) || MULETILLAS.includes(t)) { setE((s) => ({ ...s, dicho: '', vivo: false })); return false }
      const varias = coinciden(t, ms[0]?.pregunta ? ms[0].opciones ?? [] : [])
      if (varias.length) {
        setFallo((x) => ({ veces: x.veces + 1, quiso: varias, elige: true, oido: texto }))
        setE({ ...CALLADA, tono: 'warn', respuesta: \`\${varias.length} options match “\${texto}”\` })
        return false
      }
      const quiso = parecidas(t, [...(ms[0]?.opciones ?? []), ...(ms[0]?.frases() ?? []), ...PROPIAS].map((x) => mayuscula(x)))
      setFallo((x) => ({ veces: x.veces + 1, quiso: [...new Map(quiso.map((q) => [limpiar(q), q])).values()], oido: texto }))
      setE({ ...CALLADA, tono: 'warn', respuesta: \`Didn’t catch “\${texto}”\` })
      return false
    }
    setFallo(SIN_FALLO)
    if (!['what can i say', 'help'].includes(sinRelleno(limpiar(texto)))) setAyuda(false)
    setE({ ...r, dicho: '', vivo: false })
    if (r.respuesta) {
      const { respuesta, tono } = r
      const contesta = !!preguntada && respuesta.endsWith(\` · \${preguntada}\`)
      setTurnos((t) => [...t.slice(-59), { id: (t.at(-1)?.id ?? 0) + 1, dicho: mayuscula(comoSeVe), tono, respuesta: contesta ? respuesta.slice(0, -preguntada.length - 3) : respuesta, ...(contesta && { pregunta: preguntada }) }])
    }
    return true
  }

  /** Una opción tocada: va por su número, que no se confunde con otra. Tocar una marcada la saca. */
  const elegirOpcion = (o: string) => {
    const i = arriba?.numeradas ? arriba.opciones?.indexOf(o) ?? -1 : -1
    if (i < 0) return decir(o)
    const saca = arriba?.elegidas?.includes(o)
    return decir(\`\${saca ? 'remove ' : ''}option \${i + 1}\`, [], true, saca ? \`Remove \${o}\` : o)
  }

  const hablando = useRef(false)
  /* Se tocó una palabra mientras se hablaba: lo que termina de llegar es eso mismo y no se hace dos veces. */
  const saltear = useRef(0)
  const alOir = (texto: string, entera: boolean, otras: string[] = []) => {
    /* Mientras la app lee la pregunta no se escucha a sí misma. */
    if (hablando.current || Date.now() < saltear.current) return false
    if (!entera) { if (!pausada) setE((s) => ({ ...s, dicho: texto, vivo: true })); return false }
    return decir(texto, otras, false)
  }
  const { estado: mic, prender: prenderMic } = useMicrofono(prendida && !cedida && !escrito, alOir)

  /* La pregunta nueva, en voz alta. */
  const leer = lee && activa ? arriba?.leer : undefined
  useEffect(() => {
    if (!leer) return
    hablando.current = true
    /* El eco de lo último que se leyó tarda un momento en apagarse. */
    const fin = decirEnVoz(leer, () => { setTimeout(() => { hablando.current = false }, 300) })
    return () => { fin(); hablando.current = false }
  }, [leer])

  const [tipeado, setTipeado] = useState('')
  const enviar = (ev: FormEvent) => { ev.preventDefault(); if (tipeado.trim()) decir(tipeado.trim()); setTipeado('') }

  const sinMic = !escrito && mic !== 'oyendo'
  const tocarMic = () => { if (sinMic) prenderMic(); else setPausada((p) => !p); setE(CALLADA) }
  /* La ayuda se va sola: si después de un rato nadie insistió, no era para la app. */
  useEffect(() => {
    if (!fallo.veces) return
    const t = setTimeout(() => { setFallo(SIN_FALLO); setE((x) => (x.tono === 'warn' ? CALLADA : x)) }, 12000)
    return () => clearTimeout(t)
  }, [fallo])
  /* El panel corre la pantalla: a la derecha desde 1280 y abajo en lo más chico. Lo que flota al borde usa la misma medida,
     y \`data-voz-lado\` avisa a las páginas que tienen menos lugar que la ventana (variante voz-angosta, index.css). */
  const movil = useMedia('(max-width: 767px)')
  const ancha = useMedia('(min-width: 1280px)'), mouse = useMedia('(pointer: fine)'), amplia = useMedia('(min-width: 1440px)')
  const abierto = prendida && !cedida
  /* Con el dedo o menos de 1280: una barra, y el panel sólo si se lo pide (clinical-mode.md, 2026-12-31, menú de tablet). */
  const enBarra = !(conversacion ?? (ancha && mouse)) && !ayuda
  const lado = ancha && !enBarra ? (amplia ? 372 : 340) : 0
  useLayoutEffect(() => {
    if (!abierto) return
    const raiz = document.documentElement
    raiz.style.setProperty('--voz-alto', '52svh')
    if (lado) { raiz.style.setProperty('--voz-lado', \`\${lado}px\`); raiz.dataset.vozLado = '' } else raiz.style.setProperty('--voz-abajo', enBarra ? (movil ? '8.75rem' : '5.5rem') : 'calc(52svh + 1rem)')
    return () => { ['--voz-lado', '--voz-abajo', '--voz-alto'].forEach((v) => raiz.style.removeProperty(v)); delete raiz.dataset.vozLado }
  }, [abierto, lado, enBarra, movil])

  const aviso = pausada ? 'Paused · say “Start listening”' : sinMic ? SIN_MIC[mic as Exclude<EstadoMic, 'oyendo'>] : fallo.veces ? \`\${e.respuesta} · \${fallo.elige ? 'say which one or tap it' : 'say it again, tap or type it'}\` : undefined
  const ultimo = turnos.at(-1)
  /* A los 4 s sin novedades la barra se achica, salvo contestando Treatment. */
  useEffect(() => {
    setQuieta(false)
    const t = setTimeout(() => setQuieta(true), 4000)
    return () => clearTimeout(t)
  }, [prendida, e, conversacion])

  /* Celular: qué se puede decir ahora. Hablando o escribiendo, lo que coincide; si no se entendió, lo que se parece. */
  const dePantalla = arriba?.sugerencias ?? (paciente ? ['Go to Clinical Mode', 'Go to Treatment', 'Go to Scheduling', 'Go back'] : ['Go to Patients', 'Go to Scheduling', 'Go to Billing', 'Go back'])
  const buscado = tipeado.trim() || (e.vivo ? e.dicho : '')
  const palabras = (): { chips: string[]; propone: boolean } => {
    const todas: Frase[] = [...dePantalla, ...(arriba?.opciones ?? []), ...manejadores().flatMap((m) => m.frases()).map(mayuscula)].map((dice) => ({ dice }))
      .concat(SECCIONES, paciente ? ['Clinical Mode', ...EXAMENES, ...REGISTROS].map((x) => ({ dice: \`Go to \${x}\` })) : [], patients.map((p) => ({ dice: \`Open patient \${p.name}\` })), PROPIAS.map((x) => ({ dice: mayuscula(x) })))
    const van = buscado ? sugerir(buscado, todas) : []
    if (buscado || !fallo.veces) return { chips: van.length ? van : dePantalla, propone: false }
    const quiso = fallo.quiso.length ? fallo.quiso : quisoDecir(fallo.oido, todas)
    return { chips: quiso.length ? quiso : dePantalla, propone: quiso.length > 0 }
  }
  const { chips, propone } = abierto && enBarra && movil ? palabras() : { chips: [], propone: false }
  const tocarChip = (o: string) => { if (e.vivo) saltear.current = Date.now() + 1500; setTipeado(''); elegirOpcion(o) }
  const reposa = quieta && !arriba?.avance
  const celular = (): { titulo?: string; texto: string } => {
    if (e.vivo) return { titulo: 'Listening', texto: e.dicho }
    if (pausada) return { titulo: 'Paused', texto: 'Tap the mic or type here' }
    if (sinMic) return { texto: SIN_MIC[mic as Exclude<EstadoMic, 'oyendo'>] }
    if (fallo.veces) return { titulo: \`You said “\${fallo.oido}”\`, texto: fallo.elige ? 'Which one?' : propone ? 'Did you mean this?' : 'Not sure what that is · try these' }
    if (ultimo && !reposa) return { titulo: ultimo.pregunta ?? \`You said “\${ultimo.dicho}”\`, texto: ultimo.respuesta }
    return { titulo: arriba?.pregunta, texto: arriba?.pista ?? 'Say it or type it here' }
  }
  const deshace = !!arriba?.deshacer && e.tono === 'ok' && e.respuesta !== 'Undone'

  return (
    <ContextoVoz.Provider value={valor}>
      <div className={cn('transition-[padding] duration-(--duracion-lenta) ease-fluido motion-reduce:transition-none', abierto && !lado && 'bg-page-background')} style={{ paddingRight: 'var(--voz-lado, 0px)', paddingBottom: 'var(--voz-abajo, 0px)' }}>{children}</div>
      {ola && <OlaInicio desde={desde} onFin={terminarOla} />}
      {abierto && enBarra && movil && (
        <BarraCelular
          {...celular()} alerta={!e.vivo && !pausada && !!fallo.veces} chips={chips} propone={propone} onChip={tocarChip}
          viva={e.vivo} pausada={pausada || sinMic} escucha={activa && !sinMic} tipeado={tipeado} onTipeado={setTipeado} onEnviar={enviar}
          onMic={tocarMic} onDeshacer={deshace ? () => decir('undo') : undefined} onConversacion={turnos.length ? () => setConversacion(true) : undefined} onCerrar={apagar}
        />
      )}
      {abierto && enBarra && !movil && (
        <BarraVoz
          quieta={quieta && !e.vivo && !aviso && !arriba?.avance}
          titulo={e.vivo ? 'Listening' : ultimo ? ultimo.pregunta ?? (arriba?.elegidas?.length ? arriba.pregunta : ultimo.dicho) : arriba?.pregunta} alerta={!!aviso}
          texto={aviso ? (fallo.veces && !pausada && !sinMic ? e.respuesta : aviso) : e.vivo ? e.dicho : ultimo?.respuesta ?? arriba?.pista ?? 'Tell me what you need'}
          opciones={fallo.quiso} onOpcion={elegirOpcion} tono={sinMic || fallo.veces ? 'warn' : pausada ? 'idle' : 'listen'} pausada={pausada} escucha={activa && !sinMic}
          tipeado={tipeado} onTipeado={setTipeado} onEnviar={enviar}
          onMic={tocarMic} onDeshacer={deshace ? () => decir('undo') : undefined} onConversacion={() => setConversacion(true)} onCerrar={apagar}
        />
      )}
      {abierto && !enBarra && (
        <PanelVoz
          numeradas={arriba?.numeradas} elegidas={arriba?.elegidas} onOpcion={elegirOpcion}
          onAchicar={() => { setAyuda(false); setConversacion(false) }}
          desde={desde} ancho={lado ? lado - 12 : undefined} turnos={turnos} pregunta={arriba?.pregunta} pista={arriba?.pista}
          opciones={fallo.quiso.length ? fallo.quiso : arriba?.pregunta ? arriba.opciones ?? [] : []} tituloOpciones={fallo.quiso.length ? 'Did you mean' : undefined}
          sugerencias={arriba?.sugerencias ?? ['Go to Patients', 'Go to Scheduling', 'Go to Billing', 'Go back']} avance={arriba?.avance}
          vivo={e.vivo ? e.dicho : ''} aviso={aviso} tono={sinMic || fallo.veces ? 'warn' : pausada ? 'idle' : 'listen'} pausada={pausada} escucha={activa && !sinMic}
          ayuda={ayuda ? [...(arriba?.ayuda ?? []), ...AYUDA] : undefined}
          leer={arriba?.leer && puedeLeer() && (
            <Button variant="ghost" size="sm" iconOnly className="shrink-0 rounded-full pointer-coarse:size-9" aria-label={lee ? 'Stop reading questions' : 'Read questions aloud'} aria-pressed={lee} onClick={() => { if (lee) callarVoz(); setLee(!lee) }}>
              {lee ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
            </Button>
          )}
          tipeado={tipeado} onTipeado={setTipeado} onEnviar={enviar} onDecir={(t) => decir(t)}
          onMic={tocarMic}
          onReintentar={!pausada && sinMic && mic !== 'sinSoporte' ? prenderMic : undefined}
          onCerrar={apagar} puedeDeshacer={deshace}
        />
      )}
    </ContextoVoz.Provider>
  )
}
`})))()}export{n,i as r,r as t};