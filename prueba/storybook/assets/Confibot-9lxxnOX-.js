import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Bot, X, ArrowUp, Sparkles, ChevronRight, PanelRightClose, ChevronLeft } from 'lucide-react'
import { TOPICS, MODULES, puntuarTema } from './topics'
import { cn } from '@/lib/utils'
import { PESTANA_TABLET } from '@/lib/estilos'
import { altoSinPisar, useArrastrable, type Posicion, type RectFlotante } from '@/lib/useArrastrable'
import { ConNombre, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PanelDock } from '@/components/layout/DockFlotantes'
import { Button } from '@/components/ui/button'
import { sinMovimiento } from '@/lib/accesibilidad'

/* Tamaño del botón cerrado (círculo): con esto alcanza para clampear el arrastre. */
const ANCHO_CERRADO = 44
const ALTO_CERRADO = 44

/* Sin IA real: sólo búsqueda por palabras clave sobre TOPICS -decisión de
   Julián, para no pedirle consentimiento ni cobrarle a quien abra el
   artifact. Ver design-reference/figma/modulos/help.md. */
export type Mensaje = { de: 'bot'; texto: string; temas?: string[] } | { de: 'user'; texto: string }

const SALUDO = 'Hi — I\\'m Confibot. Ask me how something works and I\\'ll take you to the screen it lives on and explain it there.'

const SUGERENCIAS = [
  'How do I add a patient?',
  'How do I book an appointment?',
  'Where do I see a patient\\'s balance?',
  'How do I add another location?',
  'What does Clinical Mode do?',
  'Where do I manage my team?',
]

const CLAVE_HISTORIAL = 'confidentally.confibot-history'
const CLAVE_RECOGIDO = 'confidentally.confibot-tucked'

function cargarHistorial(): Mensaje[] {
  try {
    const raw = localStorage.getItem(CLAVE_HISTORIAL)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function buscarRespuesta(consulta: string): Mensaje {
  const hits = TOPICS.map((t) => ({ t, puntaje: puntuarTema(t, consulta) }))
    .filter((r) => r.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, 3)
  return hits.length
    ? {
        de: 'bot',
        texto: hits.length === 1 ? 'This is the one — open it and I\\'ll point it out on screen.' : 'Here\\'s what I found. Pick one and I\\'ll show you where it is.',
        temas: hits.map((h) => h.t.id),
      }
    : { de: 'bot', texto: 'I couldn\\'t find that one. I know about the dashboard, scheduling, patients, clinical mode and settings — try naming one of those.' }
}

/* Recogido o no se recuerda entre visitas: quien lo esconde porque le
   estorba no tiene que volver a hacerlo cada vez que abre la app. */
export function useConfibotRecogido() {
  const [recogido, setRecogido] = useState(() => {
    try { return localStorage.getItem(CLAVE_RECOGIDO) !== '0' } catch { return true }
  })
  useEffect(() => {
    try { localStorage.setItem(CLAVE_RECOGIDO, recogido ? '1' : '0') } catch { /* sin storage: sólo dura la visita */ }
  }, [recogido])
  return [recogido, setRecogido] as const
}

const DEGRADE = 'bg-[linear-gradient(110deg,var(--color-dash-blue),var(--color-dash-blue-glow),var(--color-dash-ring),var(--color-dash-blue))] bg-[length:200%_100%]'

/* El disparador flotante, en reposo la misma pestaña blanca que PatientInSessionPopup -mismo lado, misma estética,
   las dos un poco más chicas (Julián, 2026-10-26)-. Círculo entero (\`rounded-full\`), como el botón original (antes
   degradé azul) y como el video de referencia que mandó Julián de otra app -un paso intermedio había probado
   \`rounded-xl\` (cuadrado con esquinas redondeadas), que resultó ser para el estado recogido, no para el de reposo-.

   Arrastrable a cualquier parte (Julián, 2026-10-26, junto con PatientInSessionPopup: mismo hook,
   \`useArrastrable\`, misma razón -ver el punto 6 de PatientInSessionPopup.tsx-). Por default arranca abajo a la
   derecha (donde ya estaba, corrido si hay un FAB de página), pero eso es sólo el arranque: una vez que se
   arrastra, la posición se guarda y no vuelve sola.

   Sin el texto "Confibot" que aparecía al hover (Julián, 2026-10-26, mismo video de referencia: ahí el círculo es
   sólo el ícono, siempre). Con eso se cae la lógica de "hacia qué lado crece": el botón ya no cambia de ancho, un
   círculo de 44px siempre, así que ancla directo con \`left\`/\`top\` -ya no hace falta elegir \`right\` cerca del borde
   derecho real como si tuviera algo que desbordar-. La hoja de chat (\`Confibot\`, más abajo) sigue abriendo siempre
   en su lugar de siempre -abajo a la derecha-, no seguís el botón: moverlo no corre a dónde abre el chat.

   La pestaña recogida (\`recogido\`) pasa de pegarse al **borde de abajo** a pegarse al **costado derecho** (Julián,
   2026-10-26): no es arrastrable -es un estado ya escondido a propósito, no hace falta moverla-, pero sí toma el
   mismo \`pos.y\` de dónde estaba el botón antes de esconderse, para que quede ahí mismo, sólo contra el borde. Sigue
   con el degradé, a propósito -es la señal para volver a traerlo, no un estado de reposo-.

   La pestaña recogida ya no lleva el nombre siempre visible (Julián, 2026-10-26): el ícono del bot queda al lado del
   chevron -mismo cambio en PatientInSessionPopup, con su propio ícono-, y el nombre aparece recién al pasar el mouse
   (\`group-hover\`, ancho de 0 a 70px). Al traerlo de vuelta (clic en la pestaña), el botón de reposo entra con
   \`panel-in\` -la misma animación de deslizarse desde el borde derecho que usa el drawer (\`ui/drawer.tsx\`)-, no
   crece desde un círculo.

   Ese mismo clic ya abre el chat directo (Julián, 2026-10-26, igual que PatientInSessionPopup). Desde 2026-10-27
   (mockup de Julián) la pestaña no se va al abrir: \`onTraer\` en AppShell.tsx sólo abre el chat, \`recogido\` queda como
   está, y la pestaña pasa a mostrar › y el nombre mientras el chat está abierto (\`oculto\` es true); otro clic la
   cierra (\`onCerrar\`). La hoja sale acoplada al borde derecho, arriba de la pestaña (\`acoplada\` en \`Confibot\`).
   Consecuencia a validar: desde la pestaña ya no hay un clic para volver al círculo arrastrable.

   \`oculto\` reemplaza al \`{!confibotAbierto && ...}\` que antes decidía si \`AppShell\` montaba este componente
   (Julián, 2026-10-27: al cerrar el chat, el círculo volvía a aparecer con la animación de "entra deslizándose
   desde el borde" -\`panel-in\`-, de más: ese remount era indistinguible de traerlo de vuelta desde recogido. En
   \`PatientInSessionPopup\` cerrar el popup no remonta nada -es la misma caja que cambia de ancho-, así que no tiene
   ese problema). Ahora \`AppShell\` siempre monta \`ConfibotLanzador\` (salvo \`explicando\`) y le pasa \`oculto\`; acá
   adentro, después de los hooks -para no perder la posición ya calculada-, devuelve \`null\` en vez de desmontarse,
   así que al cerrar el chat el círculo reaparece quieto, como la pestaña de \`PatientInSessionPopup\`.

   El botón de esconder cambia de \`ChevronDown\` a \`PanelRightClose\` -mismo ícono que ya usa la app para "colapsar
   un panel lateral" (Topbar, PatientSidePanel)-, con un tooltip ("Tuck away") porque una flecha sola no decía
   claramente que esto manda el widget a un costado, no lo cierra. Mismo cambio en \`PatientInSessionPopup\`.

   \`onPosicion\` avisa a \`AppShell\` dónde está el botón ahora (Julián, 2026-10-27: la hoja de chat abría siempre
   abajo a la derecha, sin importar a dónde se hubiera arrastrado el botón -"debería abrir en el mismo lugar donde
   está", como ya hace la card de \`PatientInSessionPopup\`-). Se llama en un efecto, antes de cualquier return, para
   que corra también mientras \`oculto\` o \`recogido\` -la posición hay que conocerla siempre, no sólo en reposo-.
   \`AppShell\` guarda esa posición y se la pasa a \`Confibot\` (más abajo) para anclar la hoja ahí. Ver
   design-reference/figma/modulos/help.md. */
export function ConfibotLanzador({
  recogido, oculto = false, sobreFab = false, onAbrir, onRecoger, onTraer, onCerrar, onPosicion,
}: {
  recogido: boolean
  /** Montado pero sin dibujarse -no lo reemplaza \`AppShell\` desmontándolo-, para no perder \`pos\` ni reanimar la
      entrada cuando vuelve a mostrarse (p. ej. al cerrar el chat). */
  oculto?: boolean
  sobreFab?: boolean
  onAbrir: () => void
  onRecoger: () => void
  /** Clic en la pestaña recogida: abre el chat (la pestaña no se va, ver arriba). */
  onTraer: () => void
  /** Clic en la pestaña recogida con el chat abierto: lo cierra. */
  onCerrar?: () => void
  /** Dónde está el botón ahora, para que \`Confibot\` abra la hoja ahí en vez de siempre abajo a la derecha. */
  onPosicion?: (pos: Posicion) => void
}) {
  /* El FAB de la página (Appointment requests, Scheduling): \`right-8\` + 60px, centro a 32+30=62px del borde
     derecho. Sobre ese FAB, Confibot se centra arriba (mismo eje x) en vez de pegarse al borde. */
  const CENTRO_FAB_DESDE_BORDE = 62
  const defecto = useCallback((): Posicion => ({
    x: sobreFab ? window.innerWidth - CENTRO_FAB_DESDE_BORDE - ANCHO_CERRADO / 2 : window.innerWidth - ANCHO_CERRADO,
    /* \`sobreFab\` deja 8px libres entre el FAB y el botón real -no el wrapper-: 128 = 100 (el viejo colchón, de
       cuando el círculo era todo el flotante) + 28 (la flechita de recoger, arriba del círculo, que ahora también
       entra en el wrapper -ver \`pos.y\` más abajo-). */
    y: window.innerHeight - (sobreFab ? 128 : window.innerWidth >= 640 ? 24 : 16) - ALTO_CERRADO,
  }), [sobreFab])
  const { pos, handlers } = useArrastrable({
    clave: 'confidentally.confibot-pos',
    ancho: ANCHO_CERRADO, alto: ALTO_CERRADO,
    defecto,
    onTap: onAbrir,
  })

  useEffect(() => { onPosicion?.(pos) }, [pos, onPosicion])

  if (oculto && !recogido) return null

  if (recogido) {
    /* Con el chat abierto la pestaña se queda (Julián, 2026-10-27, mockup): chevron para el otro lado (›), el nombre
       a la vista, y la hoja sale pegada al borde arriba de ella. Otro clic en la pestaña la cierra. \`data-confibot-toggle\`:
       el clic afuera de la hoja no tiene que cerrarla antes de que este clic la cierre -si no, el clic la reabriría-. */
    const abierta = oculto
    return (
      <button
        type="button" data-confibot-toggle
        onClick={abierta ? onCerrar : onTraer}
        aria-label={abierta ? 'Hide Confibot chat' : 'Open Confibot'}
        aria-expanded={abierta}
        className={cn(
          DEGRADE,
          'pointer-events-auto group flex h-8 shrink-0 items-center gap-1.5 rounded-l-xl py-0 pr-3 pl-2.5 text-white shadow-lg hover:motion-safe:[animation:confibot-sheen_2.4s_linear_infinite] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue',
          !abierta && PESTANA_TABLET,
        )}
      >
        <ChevronLeft className={cn('size-4 shrink-0 transition-transform duration-200', abierta && 'rotate-180')} />
        <Bot className="size-3.5 shrink-0 md:max-xl:size-4" />
        <span className={cn(
          'overflow-hidden text-[13px] font-semibold whitespace-nowrap transition-[max-width] duration-200',
          abierta ? 'max-w-[70px]' : 'max-w-0 group-hover:max-w-[70px]',
        )}>
          Confibot
        </span>
      </button>
    )
  }

  return (
    <div
      className="fixed z-40 flex flex-col items-end gap-1 motion-safe:animate-[panel-in_var(--duracion-lenta)_var(--ease-fluido)]"
      style={{ top: pos.y, left: pos.x }}
    >
      {/* 24px a la vista, 40px de área de toque. */}
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button" onClick={onRecoger} aria-label="Tuck Confibot away"
              className="relative flex size-6 items-center justify-center rounded-full border border-line bg-surface text-ink-muted shadow-sm before:absolute before:-inset-2 before:content-[''] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue"
            >
              <PanelRightClose className="size-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="bg-tooltip text-white">Tuck away</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      {/* Sólo el ícono, sin el texto "Confibot" que aparecía al hover (Julián, 2026-10-26: así es en el video de
          referencia). Ancho fijo -ya no hay nada que crezca-, así que no hace falta elegir de qué lado anclar. */}
      <button
        type="button" {...handlers} aria-label="Open Confibot. Drag to move."
        className="flex size-11 shrink-0 cursor-grab items-center justify-center rounded-full border border-line bg-surface text-ink shadow-floating outline-none active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue"
      >
        <span className="bg-dash-count-bg text-dash-blue flex size-7 shrink-0 items-center justify-center rounded-full">
          <Bot className="size-3.5" />
        </span>
      </button>
    </div>
  )
}

export function Confibot({
  abierto, pos, acoplada = false, evitar, onClose, onShowOnScreen, historialInicial,
}: {
  abierto: boolean
  /** Dónde está el botón flotante ahora mismo (\`ConfibotLanzador\`, vía \`onPosicion\`): la hoja ancla ahí en vez de
      siempre abajo a la derecha. Sin esto (p. ej. en Storybook, que no pasa esta prop) cae al rincón de siempre. */
  pos?: Posicion
  /** El botón está recogido en la pestaña del borde: la hoja sale pegada al borde derecho, arriba (o abajo) de la
      pestaña, en vez de anclada a un círculo. */
  acoplada?: boolean
  /** Lo que no hay que tapar: el otro flotante ("currently being seen"), a la vista aunque la hoja esté abierta. */
  evitar?: RectFlotante | null
  onClose: () => void
  onShowOnScreen: (topicId: string) => void
  /** Sólo para mostrar estados en Storybook: arranca con esta conversación en vez de la guardada. */
  historialInicial?: Mensaje[]
}) {
  const [borrador, setBorrador] = useState('')
  const [historial, setHistorial] = useState<Mensaje[]>(() => historialInicial ?? cargarHistorial())
  /* Lo que ya estaba al abrir no se anima; lo nuevo entra, y la respuesta llega después de "pensar" un momento. */
  const [yaEstaban] = useState(historial.length)
  const [pensando, setPensando] = useState(false)
  const espera = useRef(0)
  const pendiente = useRef<Mensaje | null>(null)
  /* Si la hoja se cierra mientras piensa, la respuesta igual queda guardada para la próxima vez que se abra. */
  useEffect(() => () => {
    clearTimeout(espera.current)
    if (pendiente.current && !historialInicial) localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify([...cargarHistorial(), pendiente.current]))
  }, [historialInicial])
  const listaRef = useRef<HTMLDivElement>(null)
  const ultimaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!historialInicial) localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial))
  }, [historial, historialInicial])

  useEffect(() => {
    if (!abierto) return
    ultimaRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [historial, abierto, pensando])

  function preguntar(pregunta: string) {
    const q = pregunta.trim()
    if (!q) return
    setBorrador('')
    clearTimeout(espera.current)
    if (pendiente.current) setHistorial((h) => [...h, pendiente.current!])
    const respuesta = buscarRespuesta(q)
    if (sinMovimiento()) {
      setHistorial((h) => [...h, { de: 'user', texto: q }, respuesta])
      return
    }
    setHistorial((h) => [...h, { de: 'user', texto: q }])
    setPensando(true)
    pendiente.current = respuesta
    espera.current = window.setTimeout(() => {
      pendiente.current = null
      setPensando(false)
      setHistorial((h) => [...h, respuesta])
    }, 650)
  }

  /* Cierra con Escape o con un clic afuera, como la card de PatientInSessionPopup (Julián, 2026-10-27: la
     experiencia tiene que ser la de "currently being seen"). El ítem Confibot del menú lateral se excluye: su clic
     ya hace toggle, y si el mousedown cerrara primero el clic lo volvería a abrir. */
  const hojaRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!abierto) return
    const fuera = (e: MouseEvent) => {
      const t = e.target as Element
      if (hojaRef.current && !hojaRef.current.contains(t) && !t.closest('[data-confibot-toggle]')) onClose()
    }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('mousedown', fuera)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', fuera)
      document.removeEventListener('keydown', esc)
    }
  }, [abierto, onClose])

  /* Con la pestaña recogida y pantalla de escritorio la hoja vive en la columna del borde derecho (DockFlotantes), entre
     las dos pestañas; si no, la hoja ocupa el lugar del botón flotante, montada nada más mientras está abierta. */
  const enDock = acoplada && window.innerWidth >= 640
  if (!abierto && !enDock) return null

  const preguntas = historial.filter((m) => m.de === 'user').length

  /* Desde 640px, si hay \`pos\` (el botón real, no Storybook), la hoja ancla ahí en vez de siempre abajo a la
     derecha: mismo criterio de "hacia dónde hay más lugar" que usa PatientInSessionPopup (la mitad de pantalla en
     la que quedó el botón), así nunca se abre hacia el borde más cerca. En celular sigue siendo la hoja de abajo
     a todo el ancho, sin importar \`pos\` -dónde se arrastró el botón importa menos en una pantalla angosta-.

     \`pos\` es la esquina del wrapper de \`ConfibotLanzador\`, no la del círculo: arriba del círculo va la flechita
     de esconder (24px) + el gap (4px, \`gap-1\`) -el mismo offset que tiene PatientInSessionPopup, por eso su card
     abierta tampoco arranca pegada a \`pos.y\`-. Sin este offset la hoja quedaba 28px más arriba que el círculo que
     la abrió. */
  const ALTO_FLECHA_GAP = 28
  const esDesktop = window.innerWidth >= 640
  const haciaIzquierda = pos ? pos.x + ANCHO_CERRADO / 2 > window.innerWidth / 2 : false
  const haciaArriba = pos ? pos.y + ALTO_FLECHA_GAP + ALTO_CERRADO / 2 > window.innerHeight / 2 : false
  /* Margen de 8px contra el borde, y el alto se achica al lugar que queda del lado elegido: sin esto, con el botón
     cerca de la mitad de la pantalla la hoja de 560px se salía por arriba y el encabezado (con el botón de cerrar)
     quedaba afuera (Julián, 2026-10-27). La lista de mensajes ya scrollea por dentro, achicar no pierde nada. */
  const MARGEN = 8
  const bottom = Math.max(MARGEN, window.innerHeight - (pos?.y ?? 0) - ALTO_FLECHA_GAP - ALTO_CERRADO)
  const top = (pos?.y ?? 0) + ALTO_FLECHA_GAP
  const altoLibre = haciaArriba ? window.innerHeight - bottom - MARGEN : window.innerHeight - top - MARGEN
  const anclaPos: CSSProperties | undefined = pos && esDesktop ? {
    ...(haciaIzquierda ? { right: window.innerWidth - pos.x - ANCHO_CERRADO } : { left: pos.x }),
    ...(haciaArriba ? { bottom } : { top }),
  } : undefined
  /* La hoja ocupa [x1, x1+400] en horizontal: pegada al borde si está acoplada, si no, desde \`pos.x\` o hasta su \`right\`. */
  const x1Hoja = haciaIzquierda ? (pos?.x ?? 0) + ANCHO_CERRADO - 400 : (pos?.x ?? 0)
  const anclaY = haciaArriba ? window.innerHeight - bottom : top
  /* En la columna del borde (DockFlotantes) la hoja entra con el alto que deja la ventana descontando las dos pestañas
     (32px cada una), y las esquinas de la derecha quedan rectas contra el borde. */
  const altoHoja: CSSProperties | undefined = enDock
    ? { height: Math.min(560, window.innerHeight - 16 - 70) }
    : pos && esDesktop
      ? { height: altoSinPisar({ x1: x1Hoja, ancho: 400, y: anclaY, haciaArriba, alto: Math.min(560, altoLibre), otro: evitar }) }
      : undefined
  const esquinas = enDock ? 'rounded-l-2xl rounded-r-none border-r-0' : 'sm:rounded-2xl'

  const hoja = (
    <div style={altoHoja} className={cn('flex h-[min(560px,82svh)] w-full flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-floating sm:max-w-[400px]', enDock ? 'w-[400px] max-w-full' : 'motion-safe:[animation:sheet-in_var(--duracion-lenta)_var(--ease-fluido)]', esquinas)}>
      <span aria-hidden className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-line sm:hidden" />

      <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
        <span className="bg-dash-count-bg text-dash-blue flex size-9 shrink-0 items-center justify-center rounded-full">
          <Bot className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[18px] leading-tight font-bold text-ink">Confibot</span>
          <span className="mt-0.5 block text-[12px] text-ink-muted">Here to explain the app</span>
        </span>
        {/* La cruz sólo en celular: desde md el botón de Confibot del sidebar (y la pestaña) abre y cierra, y la cruz
            quedaba repetida (help.md, 2026-10-27). */}
        <ConNombre nombre="Close">
          <button
            type="button" aria-label="Close Confibot" onClick={onClose}
            className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted md:hidden"
          >
            <X className="size-4" />
          </button>
        </ConNombre>
      </div>

      <div ref={listaRef} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-surface-slate px-3 py-2 text-[13px] leading-relaxed text-ink">
          {SALUDO}
        </div>

        {preguntas > 0 && (
          <span className="flex items-center gap-2 pt-1 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
            <span className="h-px flex-1 bg-line" /> Your questions <span className="h-px flex-1 bg-line" />
          </span>
        )}

        {historial.map((m, i) =>
          m.de === 'bot' ? (
            <div
              key={i} ref={i === historial.length - 1 ? ultimaRef : undefined}
              className={cn('flex flex-col gap-2', i >= yaEstaban && 'origin-top-left motion-safe:animate-[mensaje-in_var(--duracion-lenta)_var(--ease-fluido)]')}
            >
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-surface-slate px-3 py-2 text-[13px] leading-relaxed text-ink">
                {m.texto}
              </div>
              {m.temas?.map((id) => {
                const t = TOPICS.find((x) => x.id === id)
                if (!t) return null
                const mod = MODULES.find((x) => x.id === t.module)
                return (
                  <button
                    key={id} type="button"
                    onClick={() => { onShowOnScreen(t.id); onClose() }}
                    className="group flex w-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-left hover:border-dash-blue"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="text-dash-blue block text-[11px] font-semibold tracking-wide uppercase">{mod?.label}</span>
                      <span className="block truncate text-[13px] font-semibold text-ink">{t.title}</span>
                    </span>
                    <ChevronRight className="group-hover:text-dash-blue size-3.5 shrink-0 text-ink-faint" />
                  </button>
                )
              })}
            </div>
          ) : (
            <div
              key={i} ref={i === historial.length - 1 ? ultimaRef : undefined}
              className={cn(
                'bg-dash-blue ml-auto max-w-[90%] rounded-2xl rounded-tr-sm px-3 py-2 text-[13px] leading-relaxed text-white',
                i >= yaEstaban && 'origin-bottom-right motion-safe:animate-[mensaje-in_var(--duracion-media)_var(--ease-fluido)]',
              )}
            >
              {m.texto}
            </div>
          ),
        )}

        {pensando && (
          <div
            ref={ultimaRef} role="status" aria-label="Confibot is typing"
            className="flex w-fit origin-top-left items-center gap-1 rounded-2xl rounded-tl-sm bg-surface-slate px-3 py-3 motion-safe:animate-[mensaje-in_var(--duracion-media)_var(--ease-fluido)]"
          >
            {[0, 1, 2].map((n) => (
              <span key={n} className="size-1.5 rounded-full bg-ink-muted animate-[punto_900ms_ease-in-out_infinite]" style={{ animationDelay: \`\${n * 120}ms\` }} />
            ))}
          </div>
        )}

        <div className="flex flex-col gap-1.5 pt-1">
          <span className="text-dash-blue flex items-center gap-1.5 text-[12px] font-semibold">
            <Sparkles className="size-3" /> {preguntas === 0 ? 'Try one of these' : 'Or pick another'}
          </span>
          {SUGERENCIAS.map((s) => (
            <button
              key={s} type="button" onClick={() => preguntar(s)}
              className="hover:border-dash-blue w-full rounded-lg border border-line bg-surface px-3 py-2 text-left text-[13px] text-ink-muted hover:text-ink"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); preguntar(borrador) }}
        className="flex items-center gap-2 border-t border-line p-3"
      >
        <input
          value={borrador} onChange={(e) => setBorrador(e.target.value)}
          placeholder="Ask me anything about the app" aria-label="Ask Confibot"
          className="focus:border-dash-blue h-9 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 text-[13px] text-ink placeholder:text-ink-muted focus:outline-none"
        />
        <Button type="submit" iconOnly aria-label="Send" disabled={!borrador.trim()}>
          <ArrowUp />
        </Button>
      </form>
    </div>
  )

  if (enDock) {
    return (
      <div ref={hojaRef} className="contents">
        <PanelDock abierto={abierto}>{hoja}</PanelDock>
      </div>
    )
  }

  return (
    <div
      ref={hojaRef}
      className={cn(
        /* Con barra al pie (celular) la hoja se apoya arriba de ella. */
        'fixed inset-x-0 bottom-[var(--barra-inferior,0px)] z-40 flex justify-center',
        pos ? 'sm:inset-x-auto sm:bottom-auto' : 'sm:inset-x-auto sm:right-6 sm:bottom-[calc(var(--barra-inferior,0px)+1.5rem)]',
      )}
      style={anclaPos}
    >
      {hoja}
    </div>
  )
}
`})))()}export{n,i as r,r as t};