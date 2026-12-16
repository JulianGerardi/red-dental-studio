import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, TriangleAlert, X } from 'lucide-react'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { OdontogramShell, clearSelection, setPerioRowVisibility, type OdontogramThemeConfig, type PerioRowId } from 'react-advanced-odontogram'
import { cn } from '@/lib/utils'
import { ConNombre } from '@/components/ui/tooltip'
import { OdontogramPanel } from '@/components/clinical/dental/OdontogramPanel'
import { ToothInfoTrigger } from '@/components/clinical/dental/ToothInfoTrigger'
import { ToothInfoPanel } from '@/components/clinical/dental/ToothInfoPanel'
import { CarasLinguales } from '@/components/clinical/dental/CarasLinguales'
import { PeriodontalTabs } from '@/components/clinical/dental/PeriodontalTabs'
import { PerioPdArrastre } from '@/components/clinical/dental/PerioPdArrastre'
import { sincronizarOdontograma } from '@/components/clinical/dental/estadoOdontograma'
import '@/styles/odontogram-scoped.css'
import '@/styles/odontogram-theme.css'

/* El odontograma de react-advanced-odontogram (MIT, (c) Zoltán Dul —
   github.com/ZoliQua/React-Odontogram-Modul), que es el que pidió Julián,
   embebido con la paleta de este sistema.

   Dos cosas que hay que saber:
   - Su CSS es el de una app entera (trae \`*\`, \`body\`, \`.btn\`, \`.card\`), así
     que no se importa el del paquete sino la copia acotada a \`.odonto-embed\`
     que genera \`scripts/scope-odontogram-css.mjs\`.
   - La librería resuelve sus controles con \`document.getElementById\`, así
     que no puede haber dos instancias montadas a la vez.

   Ver design-reference/figma/modulos/clinical-mode.md. */

const COLORES = {
  background: '#ffffff',
  panel: '#ffffff',
  card: '#ffffff',
  text: '#09090b',
  muted: '#71717a',
  line: '#e4e4e7',
  accent: '#1d56bc',
  accent2: '#1a804d',
}

export const TEMA: OdontogramThemeConfig = { colors: COLORES }

/* \`themeConfig\` sólo alcanza al nodo interno de la librería, pero el CSS
   acotado define \`--text: var(--odon-text, ...)\` en \`.odonto-embed\` -este
   wrapper-, que está más arriba: las variables no llegaban y quedaban los
   colores de fábrica. Se declaran también acá, que es donde se leen. */
export const VARIABLES = {
  '--odon-bg': COLORES.background,
  '--odon-panel': COLORES.panel,
  '--odon-card': COLORES.card,
  '--odon-text': COLORES.text,
  '--odon-muted': COLORES.muted,
  '--odon-line': COLORES.line,
  '--odon-accent': COLORES.accent,
  '--odon-accent2': COLORES.accent2,
} as React.CSSProperties

type Paso = { titulo: string; nodo: HTMLElement }

/* El \`.card-title\` trae adentro los botones de la card (el "−" de plegar,
   el "Reset" de Tooth details): sin sacarlos el paso se llama
   "Statuses−" o "Tooth detailsReset". */
function tituloDe(nodo: HTMLElement, porDefecto: string) {
  const cabecera = nodo.querySelector('.card-title')
  if (!cabecera) return porDefecto
  const texto = [...cabecera.childNodes]
    .filter((n) => !(n instanceof HTMLElement && n.tagName === 'BUTTON'))
    .map((n) => n.textContent ?? '')
    .join('')
    .trim()
  return texto || porDefecto
}

/* Mete el panel de "Tooth information" arriba de los tabs Maxillary/
   Mandibular (\`ancla\`, \`.perio-tabs-cabecera\`) en vez de flotarlo o
   ponerlo al costado: así queda a la vista de una, entre la barra de
   "Periodontal Status" y la grilla, sin superponerse a nada. Mismo
   patrón que \`ToothInfoTrigger\` -mover el nodo real con
   \`useLayoutEffect\`, devolverlo antes de que React lo desmonte- porque
   \`.perio-tabs-cabecera\` es de \`PeriodontalTabs.tsx\`, que la rearma con
   cada cambio de vista. */
export function PanelArribaDeTabs({ ancla, children }: { ancla: HTMLElement; children: React.ReactNode }) {
  const envoltorio = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = envoltorio.current
    const padre = ancla.parentElement
    if (!el || !padre) return
    const origen = el.parentElement
    padre.insertBefore(el, ancla)
    return () => {
      if (origen && el.parentElement !== origen) origen.appendChild(el)
    }
  }, [ancla])

  return <div ref={envoltorio}>{children}</div>
}

/* Lo que el examen quiere en la barra de la librería (la de Odontogram / Periodontal Status), a la izquierda. Mismo
   truco que ToothInfoTrigger: React lo dibuja en su árbol y un efecto de layout lo mueve a la barra y lo devuelve al
   desmontar (ver ese archivo para el porqué). */
function EnBarra({ contenedor, children }: { contenedor: HTMLElement; children: React.ReactNode }) {
  const envoltorio = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = envoltorio.current
    if (!el) return
    const origen = el.parentElement
    contenedor.prepend(el)
    return () => {
      if (origen && el.parentElement !== origen) origen.appendChild(el)
    }
  }, [contenedor])
  return <span ref={envoltorio} className="flex min-w-0 flex-1 items-center gap-1">{children}</span>
}

/* Las filas del chart periodontal de red.dev: sin Miller, PI, GI, mPI, mBI, CEJ ni concavidad; con KG y GT (clinical-mode.md, 2026-11-28). */
const FILAS_PERIO: Record<PerioRowId, boolean> = {
  plaque: true, bop: true, cal: true, gm: true, pd: true, furcation: true, mobility: true, kg: true, gt: true,
  miller: false, pi: false, gi: false, mpi: false, mbi: false, cej: false, rootConcavity: false,
}

export function OdontogramEmbed({
  controlesAbiertos, onCerrarControles, accionesBarra, vista, arcadaPerio,
}: {
  /** Controls, Statuses, Tooth details, Orthodontics, Caries y Diagnoses
      viven en un panel flotante que abre el FAB del examen, y se recorren
      de a uno: así el gráfico queda entero a la vista y el panel no empuja
      nada. "Tooth information" va aparte, en \`ToothInfoTrigger\`. */
  controlesAbiertos: boolean
  onCerrarControles: () => void
  /** Lo que va a la izquierda de la barra de Odontogram / Periodontal Status (la botonera de selección de DentAssmt). */
  accionesBarra?: React.ReactNode
  /** Cada examen muestra una sola vista, sin el switch Odontogram / Periodontal Status: Dental assessment el odontograma
      y Periodontal el sondaje (como red.dev). Sin \`vista\`, el switch queda. */
  vista?: 'odontogram' | 'perio'
  /** En Periodontal la arcada (0 Maxillary, 1 Mandibular) la elige el examen, arriba a la derecha. */
  arcadaPerio?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  /* La vista fija del examen: la librería recuerda la última, así que se corrige cada vez que se rearma. */
  useEffect(() => {
    const raiz = ref.current
    if (!raiz || !vista) return
    if (vista === 'perio') (Object.keys(FILAS_PERIO) as PerioRowId[]).forEach((id) => setPerioRowVisibility(id, FILAS_PERIO[id]))
    const id = vista === 'perio' ? 'appViewDentalChart' : 'appViewOdontogram'
    const corregir = () => {
      /* El <main> de la librería no es el de la pantalla (accesibilidad.md, 11). */
      raiz.querySelectorAll('main:not([role])').forEach((m) => m.setAttribute('role', 'presentation'))
      const boton = raiz.querySelector<HTMLButtonElement>(\`#\${id}\`)
      if (boton && !boton.classList.contains('is-active')) boton.click()
    }
    corregir()
    const observer = new MutationObserver(corregir)
    observer.observe(raiz, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [vista])
  const [pasos, setPasos] = useState<Paso[]>([])
  const [infoNodo, setInfoNodo] = useState<HTMLElement | null>(null)
  const [barraNodo, setBarraNodo] = useState<HTMLElement | null>(null)
  const [perioNodo, setPerioNodo] = useState<HTMLElement | null>(null)
  const [tabsPerioNodo, setTabsPerioNodo] = useState<HTMLElement | null>(null)
  const [infoAbierto, setInfoAbierto] = useState(false)
  const [paso, setPaso] = useState(0)
  /* Minimizado deja sólo la barra: el gráfico se ve entero sin cerrar nada. */
  const [minimizado, setMinimizado] = useState(false)
  const [confirmandoCierre, setConfirmandoCierre] = useState(false)
  const [reinicio, setReinicio] = useState(0)
  /* Pasos en los que se cambió algo: el resto queda como pendiente. */
  const [tocados, setTocados] = useState<string[]>([])

  /* Lo cargado sigue al volver al examen y se ve en el Overview (estadoOdontograma). */
  useEffect(() => sincronizarOdontograma({ editable: true }), [])

  /* La cruz descarta: vuelve el odontograma al default. Para guardar lo
     hecho y sacar los controles de en medio está el minimizar. Se apoya en
     el "Reset mouth" de la librería, que es quien sabe cuál es el default,
     y en su \`clearSelection()\`, porque si no las piezas quedan elegidas. */
  const descartarYCerrar = () => {
    ref.current?.querySelector<HTMLButtonElement>('#btnResetAll')?.click()
    clearSelection()
    setPaso(0)
    setTocados([])
    /* Remonta el panel: así se olvida qué botón estaba marcado. */
    setReinicio((n) => n + 1)
    onCerrarControles()
  }

  /* Las secciones son las cards que dibuja la librería. "Tooth information"
     ya no es una más: se lee aparte (\`infoNodo\`) para el ícono propio
     (\`ToothInfoTrigger\`), que se porta adentro de \`.perio-launch-bar\` -la
     barra donde viven los tabs Odontogram/Periodontal Status-, en el lugar
     que dejó libre el botón "Diagnoses" (se saca por CSS, ver
     odontogram-theme.css). \`perioNodo\` (\`.perio-summary-card\`, con el
     Avg PD/CAL/BOP%/etc. de lo cargado en Periodontal Status) se agrega
     al mismo panel: es lo que Julián pidió mostrar ahí. Se releen porque
     la librería monta y desmonta cards según la pieza activa -Orthodontics,
     por ejemplo, sólo aparece en piezas elegibles- y porque esa barra (y
     el summary) se vuelven a armar al cambiar de vista. */
  const releer = useCallback(() => {
    const raiz = ref.current
    if (!raiz) return
    const cabecera = raiz.querySelector<HTMLElement>('.panel-header')
    const cards = [...raiz.querySelectorAll<HTMLElement>('.panel-body > .card, .panel-body > div > .card')]
    /* La cabecera -selección de piezas- es un paso más: dejarla siempre
       visible hacía el flotante el doble de alto. */
    const lista: Paso[] = cabecera ? [{ titulo: 'Controls', nodo: cabecera }] : []
    cards.forEach((nodo) => lista.push({ titulo: tituloDe(nodo, 'Details'), nodo }))
    setPasos((previos) =>
      previos.length === lista.length && previos.every((p, i) => p.nodo === lista[i].nodo) ? previos : lista,
    )
    const info = raiz.querySelector<HTMLElement>('.tooth-info')
    setInfoNodo((previo) => (previo === info ? previo : info))
    const barra = raiz.querySelector<HTMLElement>('.perio-launch-bar')
    setBarraNodo((previo) => (previo === barra ? previo : barra))
    /* Sólo existe mientras se ve Periodontal Status -la librería la saca
       del DOM por completo al volver a Odontogram-. */
    const perio = raiz.querySelector<HTMLElement>('.perio-summary-card')
    setPerioNodo((previo) => (previo === perio ? previo : perio))
    /* \`.perio-tabs-cabecera\` (Maxillary/Mandibular) es de \`PeriodontalTabs\`,
       no de la librería: ancla de \`PanelArribaDeTabs\`. */
    const tabs = raiz.querySelector<HTMLElement>('.perio-tabs-cabecera')
    setTabsPerioNodo((previo) => (previo === tabs ? previo : tabs))
  }, [])

  /* Varias filas de la librería quedan sin contenido según la pieza
     activa: siguen ocupando su celda de la grilla y dejaban la card llena
     de huecos. Se miden y se colapsan; primero se limpia la marca para que
     una fila que vuelve a tener contenido reaparezca. */
  const colapsarVacias = useCallback((nodo: HTMLElement) => {
    const hijos = [...nodo.children] as HTMLElement[]
    hijos.forEach((h) => h.classList.remove('odonto-vacio'))
    requestAnimationFrame(() => {
      hijos.forEach((h) => {
        if (h.clientHeight === 0 && getComputedStyle(h).display !== 'none') h.classList.add('odonto-vacio')
      })
    })
  }, [])

  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    releer()
    const observer = new MutationObserver(() => {
      releer()
      const visible = [...raiz.querySelectorAll<HTMLElement>('.panel-body > .card, .panel-body > div > .card')]
        .find((c) => c.style.display !== 'none')
      if (visible) colapsarVacias(visible)
    })
    observer.observe(raiz, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [releer, colapsarVacias])

  /* Un solo paso a la vez: es lo que mantiene el panel chico. */
  useEffect(() => {
    pasos.forEach(({ nodo }, i) => {
      /* El activo se deja sin \`display\` inline: si no, el \`block\` pisa el
         \`grid\` con el que la card acomoda sus filas en varias columnas. */
      if (controlesAbiertos && !minimizado && i === paso) {
        nodo.style.removeProperty('display')
        colapsarVacias(nodo)
      } else {
        nodo.style.display = 'none'
      }
    })
  }, [pasos, paso, controlesAbiertos, minimizado, colapsarVacias])

  useEffect(() => {
    if (pasos.length > 0 && paso > pasos.length - 1) setPaso(0)
  }, [pasos, paso])

  const actual = pasos[paso]
  /* Lo que quedó sin tocar; el resumen se muestra al minimizar. */
  const pendientes = pasos.filter((pa) => !tocados.includes(pa.titulo)).map((pa) => pa.titulo)

  /* En Periodontal Status va arriba de los tabs Maxillary/Mandibular
     (\`PanelArribaDeTabs\`, ver más arriba): a la vista de una entre la
     barra de "Periodontal Status" y la grilla, sin taparla ni flotar
     encima. En Odontogram no hay esos tabs -\`tabsPerioNodo\` da \`null\`-,
     así que va inline debajo del "Dental chart", como antes. */
  const panelInfo = infoAbierto && (infoNodo || perioNodo) && (
    <div className="mb-3 w-full rounded-xl border border-line bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-ink">Tooth information</span>
        <button
          type="button"
          aria-label="Close tooth information"
          onClick={() => setInfoAbierto(false)}
          className="flex size-7 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted hover:bg-surface-muted"
        >
          <X className="size-3.5" />
        </button>
      </div>
      <ToothInfoPanel nodo={infoNodo} perioNodo={perioNodo} />
    </div>
  )

  return (
    <div
      ref={ref}
      className={cn(
        'odonto-embed w-full',
        controlesAbiertos && !minimizado && 'controles-abiertos',
      )}
      style={VARIABLES}
      data-vista={vista}
    >
      <OdontogramShell themeConfig={TEMA} language="en" numberingSystem="UNIVERSAL" />
      <CarasLinguales raiz={ref.current} />
      <PeriodontalTabs raiz={ref.current} arcada={arcadaPerio} />
      <PerioPdArrastre raiz={ref.current} />
      {barraNodo && accionesBarra && <EnBarra contenedor={barraNodo}>{accionesBarra}</EnBarra>}
      {barraNodo && vista !== 'perio' && (infoNodo || perioNodo) && (
        <ToothInfoTrigger
          nodo={infoNodo}
          perioNodo={perioNodo}
          contenedor={barraNodo}
          abierto={infoAbierto}
          onToggle={() => setInfoAbierto((v) => !v)}
        />
      )}
      {panelInfo && (tabsPerioNodo
        ? <PanelArribaDeTabs ancla={tabsPerioNodo}>{panelInfo}</PanelArribaDeTabs>
        : panelInfo
      )}

      {confirmandoCierre && (
        <ConfirmDialog
          title="Discard and close?"
          tone="danger"
          confirmLabel="Discard and close"
          onCancel={() => setConfirmandoCierre(false)}
          onConfirm={() => { setConfirmandoCierre(false); descartarYCerrar() }}
        >
          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-dash-bad-fg" />
            <span>
              This returns the whole chart to its default: every surface, condition
              and restoration you set is removed. It cannot be undone.
              <br />
              To put the controls away without losing anything, use the{' '}
              <strong className="font-semibold text-ink">minimize</strong> arrow instead.
            </span>
          </p>
        </ConfirmDialog>
      )}

      {controlesAbiertos && !minimizado && actual && (
        <div className="mt-3 w-full rounded-t-xl border border-b-0 border-line bg-surface p-4">
          <OdontogramPanel
            key={reinicio}
            card={actual.nodo}
            onTocar={() => setTocados((t) => (t.includes(actual.titulo) ? t : [...t, actual.titulo]))}
          />
        </div>
      )}

      {controlesAbiertos && pasos.length > 0 && (
        <div className={cn(
          'flex h-10 w-full items-center gap-2 border border-line bg-surface px-2',
          minimizado ? 'mt-3 rounded-xl' : 'rounded-b-xl border-t-0',
        )}>
          {/* Los dos chevrones van juntos, como un paginador: separados a los
              extremos de la barra costaba saltar de paso. */}
          <span className="flex shrink-0 items-center">
            <button
              type="button"
              aria-label="Previous section"
              disabled={paso === 0}
              onClick={() => setPaso((p) => Math.max(0, p - 1))}
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next section"
              disabled={paso === pasos.length - 1}
              onClick={() => setPaso((p) => Math.min(pasos.length - 1, p + 1))}
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </span>

          <span className="min-w-0 flex-1 text-center">
            <span className="block truncate text-[12px] font-semibold text-ink" title={minimizado ? tocados.join(' · ') : undefined}>
              {minimizado
                ? (tocados.length > 0 ? \`Set: \${tocados.slice(0, 3).join(' · ')}\${tocados.length > 3 ? \` +\${tocados.length - 3}\` : ''}\` : 'Nothing set yet')
                : actual?.titulo}
            </span>
            <span className="block truncate text-[11px] text-ink-muted" title={minimizado ? pendientes.join(' · ') : undefined}>
              {minimizado
                ? (pendientes.length > 0 ? \`\${pendientes.length} left: \${pendientes.slice(0, 2).join(' · ')}\${pendientes.length > 2 ? '…' : ''}\` : 'All sections visited')
                : \`\${paso + 1} of \${pasos.length}\`}
            </span>
          </span>

          <button
            type="button"
            aria-label={minimizado ? 'Expand controls' : 'Minimize controls'}
            aria-pressed={minimizado}
            onClick={() => setMinimizado((v) => !v)}
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted"
          >
            {minimizado ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>

          <ConNombre nombre="Close">
            <button
              type="button"
              aria-label="Close controls"
              onClick={() => setConfirmandoCierre(true)}
              className="flex size-7 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted hover:bg-surface-muted"
            >
              <X className="size-3.5" />
            </button>
          </ConNombre>
        </div>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};