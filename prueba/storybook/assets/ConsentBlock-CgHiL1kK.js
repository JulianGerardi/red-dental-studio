import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CONSENT, Firmado, FirmaPaciente, FirmaProveedor } from '@/components/clinical/ConsentDetail'
import { hojaConsentimientoCaso, rechazaCaso, tituloConsentimientoCaso } from '@/components/clinical/hojasConsentimiento'
import { Button } from '@/components/ui/button'
import { DocumentHtml } from '@/components/ui/document-html'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useState } from 'react'
import { Archive, CircleCheck, CircleAlert, History, MoreVertical, PenLine } from 'lucide-react'
import { Drawer } from '@/components/ui/drawer'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { CONSENTIMIENTO, type Caso, type Firma, type Procedimiento } from '@/data/treatment-plan'
import { ICONO_SUELTO, TABLA_ENCABEZADO, TABLA_FILA, TABLA_LINK, TABLA_MARCO, TARJETA_CON_BARRA } from '@/lib/estilos'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Pill } from '@/components/ui/pill'

/* Figma 4122:250449, rediseñado: una sola fila con el documento, su estado y las dos firmas. Ver clinical-mode.md. */

/* Los estados del consentimiento del caso (Requested, Accepted, Discarded, como red.dev) con las piezas del de cada
   procedimiento: el ícono y el tono de CONSENT (ConsentDetail). La barra toma el color del estado (2026-11-29). */
const BARRA: Record<string, string> = {
  Requested: 'var(--color-warn-fg)', Accepted: 'var(--color-dash-ok-fg)', Expired: 'var(--color-dash-bad-fg)', Discarded: 'var(--color-ink-faint)',
}
const estadoConsent = (e: string) => (e === 'Expired' ? 'Rejected' : e) as keyof typeof CONSENT

export function FilaFirma({ f }: { f: Firma }) {
  const ok = f.estado === 'Signed'
  return (
    <span className="flex min-w-0 items-center gap-1.5 text-[13px] whitespace-nowrap">
      {ok
        ? <CircleCheck className="size-4 shrink-0 text-dash-ok-fg" aria-hidden />
        : <CircleAlert className="size-4 shrink-0 text-warn-fg" aria-hidden />}
      <span className="font-semibold text-ink">{f.rol}</span>
      <span className="text-ink-muted">{f.nombre}</span>
      <span className={cn('font-medium', ok ? 'text-dash-ok-fg' : 'text-warn-fg')}>
        · {ok ? \`Signed \${f.fecha}\` : 'Pending'}
      </span>
    </span>
  )
}

/* Consent history: las versiones de red.dev (estado, "Version N", fecha) en un drawer con la tabla del sistema, como View
   execution history (EndEncounterDrawer). La versión vigente abre el documento (2026-11-29). */
const COLUMNAS_HISTORIAL = 'grid grid-cols-[minmax(84px,1fr)_minmax(96px,1fr)_minmax(96px,1fr)_minmax(110px,1fr)] gap-3'
export function PanelHistorial({ estadoActual = 'Requested', onClose, onAbrir }: { estadoActual?: string; onClose: () => void; onAbrir?: () => void }) {
  const versiones = [...new Set(CONSENTIMIENTO.historial.map((h) => h.version))]
  const tono = CONSENT[estadoConsent(estadoActual)].tono
  return (
    <Drawer open onClose={onClose} title="Consent history">
      <div className="flex flex-col gap-3">
        <div role="table" aria-label="Consent versions" className={TABLA_MARCO}>
          <div role="row" className={cn(COLUMNAS_HISTORIAL, TABLA_ENCABEZADO)}>
            <span role="columnheader">Version</span>
            <span role="columnheader">Date</span>
            <span role="columnheader">Status</span>
            <span role="columnheader">Document</span>
          </div>
          {versiones.map((v, i) => (
            <div key={v} role="row" className={cn(COLUMNAS_HISTORIAL, 'py-2.5', TABLA_FILA)}>
              <span role="cell" className="font-semibold text-ink">Version {v.replace(/^v/, '')}</span>
              <span role="cell" className="whitespace-nowrap">{CONSENTIMIENTO.historial.filter((h) => h.version === v).at(-1)!.fecha}</span>
              <span role="cell"><Pill tone={i === 0 ? tono : 'neutral'} size="sm">{i === 0 ? estadoActual : 'Replaced'}</Pill></span>
              <span role="cell">
                {i === 0 && onAbrir
                  ? <button type="button" onClick={onAbrir} className={cn(TABLA_LINK, 'rounded focus-visible:outline-2 focus-visible:outline-dash-blue')}>View consent</button>
                  : <span className="text-ink-muted">—</span>}
              </span>
            </div>
          ))}
        </div>
        <p className="text-[12px] leading-relaxed text-ink-muted">Each row is a version of the case consent. A new version replaces the previous one.</p>
      </div>
    </Drawer>
  )
}

/* El consentimiento del caso, no el de cada procedimiento. \`firmado\`: el caso ya pasó Waiting for consent, las dos
   firmas están. Al juntar las dos avisa (\`onFirmado\`): el caso que esperaba el consentimiento pasa a Accepted (CON-2980). */
export function ConsentBlock({ caso, firmado = false, onFirmado, historial: historialPedido, onHistorial }: {
  /** El caso: da el título, aceptación o rechazo (descartado) y la hoja (clinical-mode.md, 2026-11-29). */
  caso?: Caso
  firmado?: boolean
  onFirmado?: () => void
  /** Los procedimientos del caso: sus consentimientos van en el historial. */
  procedimientos?: Procedimiento[]
  onAbrirProcedimiento?: (id: string) => void
  /** El historial abierto, controlado desde afuera: al volver de un consentimiento que se abrió desde él, sigue abierto. */
  historial?: boolean
  onHistorial?: (abierto: boolean) => void
} = {}) {
  const descartado = !!caso && rechazaCaso(caso)
  const titulo = caso ? tituloConsentimientoCaso(caso) : CONSENTIMIENTO.titulo
  const [abierto, setAbierto] = useState(false)
  const [descartando, setDescartando] = useState(false)
  const [descartadoAca, setDescartadoAca] = useState(false)
  const [firmando, setFirmando] = useState<Firma['rol'] | null>(null)
  const [firmas, setFirmas] = useState(() => (descartado
    ? CONSENTIMIENTO.firmas.map((f) => ({ ...f, estado: 'Pending' as const, fecha: undefined }))
    : firmado
    ? CONSENTIMIENTO.firmas.map((f) => ({ ...f, estado: 'Signed' as const, fecha: f.fecha ?? '05/14/2026' }))
    : CONSENTIMIENTO.firmas))
  const [historialLocal, setHistorialLocal] = useState(false)
  const historial = historialPedido ?? historialLocal
  const setHistorial = (abierto: boolean) => { setHistorialLocal(abierto); onHistorial?.(abierto) }

  const pendientes = firmas.filter((f) => f.estado === 'Pending')
  const cerrado = descartado || descartadoAca
  const estado = cerrado ? 'Discarded' : pendientes.length === 0 ? 'Accepted' : CONSENTIMIENTO.estado
  const c = CONSENT[estadoConsent(estado)]
  const IconoEstado = c.icono

  const firmar = (rol: Firma['rol']) => {
    const nuevas = firmas.map((f) => (f.rol === rol ? { ...f, estado: 'Signed' as const, fecha: '05/14/2026' } : f))
    setFirmas(nuevas)
    if (nuevas.every((f) => f.estado === 'Signed') && onFirmado) onFirmado()
    else aviso.ok(\`\${titulo} signed as \${rol.toLowerCase()}.\`)
  }
  const nombreDe = (rol: Firma['rol']) => firmas.find((f) => f.rol === rol)?.nombre ?? ''

  return (
    <div
      className={cn(TARJETA_CON_BARRA, 'relative flex flex-wrap items-center gap-x-4 gap-y-1 py-2 pr-2 pl-4')}
      style={{ borderLeftColor: BARRA[estado] }}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2">
        <IconoEstado className={cn('size-4 shrink-0', c.clase)} aria-hidden />
        {/* Como en red.dev, el título abre el documento. */}
        <button type="button" onClick={() => setAbierto(true)} className="min-w-0 truncate text-left text-[14px] font-bold text-ink hover:text-dash-blue hover:underline">
          {titulo}
        </button>
        <Pill size="sm" tone={c.tono} className="shrink-0">
          {estado}
        </Pill>
        <span className="sr-only">
          {pendientes.length === 0
            ? 'All signatures collected'
            : \`\${pendientes.length} of \${firmas.length} signatures pending\`}
        </span>
      </span>

      <span className="flex shrink-0 items-center">
        {/* El historial es secundario: sólo el ícono, con su título. */}
        <button onClick={() => setHistorial(true)} title="Consent history" aria-label="Consent history" className={\`\${ICONO_SUELTO} size-8\`}>
          <History className="size-4" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button aria-label="Consent actions" className={\`\${ICONO_SUELTO} size-8 shrink-0\`}>
              <MoreVertical className="size-4" />
            </button>
          </DropdownMenuTrigger>
          {/* Como red.dev: el documento se abre desde el título y se firma ahí; el menú sólo descarta el pedido. */}
          <DropdownMenuContent align="end" className="w-[210px]">
            <DropdownMenuLabel className="text-[12px] font-semibold text-ink">Consent actions</DropdownMenuLabel>
            {estado === 'Requested' ? (
              <DropdownMenuItem onSelect={() => setDescartando(true)} className="gap-2 text-[13px] text-dash-bad-fg focus:text-dash-bad-fg">
                <Archive className="size-4 text-dash-bad-fg" /> Discard
              </DropdownMenuItem>
            ) : <p className="px-2 pb-1.5 text-[12px] text-ink-muted italic">No consent actions available</p>}
          </DropdownMenuContent>
        </DropdownMenu>
      </span>

      {/* Quién firmó y qué falta, en una fila propia debajo del título (CON-4052, 4ª vuelta). */}
      <span className="flex basis-full flex-wrap items-center gap-x-5 gap-y-1 pb-1">
        {/* Primero el provider, como red.dev. */}
        {[...firmas].sort((a) => (a.rol === 'Provider' ? -1 : 1)).map((f) => <FilaFirma key={f.rol} f={f} />)}
      </span>

      {abierto && (
        <TooltipProvider delayDuration={200}>
          <DocumentViewer
            title={titulo}
            status={<Pill tone={c.tono}>{estado}</Pill>}
            onBack={() => { setAbierto(false); setFirmando(null) }}
            onPdf={() => aviso.info('View PDF is not available in this release.')}
            notice={cerrado ? 'Consent discarded. This consent is no longer available for signature or decisions.' : undefined}
            noticeTone="neutral"
            footer={!cerrado && pendientes.length ? (
              <>
                {firmas.map((f) => (
                  <span key={f.rol} className={f.rol === 'Provider' ? 'ml-auto' : undefined}>
                    {f.estado === 'Signed' ? <Firmado rol={f.rol} fecha={f.fecha ?? ''} /> : (
                      <Button variant={f.rol === 'Provider' ? 'primary' : 'secondary'} size="md" onClick={() => setFirmando(f.rol)}>
                        <PenLine /> {f.rol} signature
                      </Button>
                    )}
                  </span>
                ))}
              </>
            ) : undefined}
          >
            <DocumentHtml html={caso ? hojaConsentimientoCaso(caso, firmas) : ''} title={titulo} />
          </DocumentViewer>
          {firmando === 'Patient' && (
            <FirmaPaciente nombre={nombreDe('Patient')} descripcion={titulo} onClose={() => setFirmando(null)} onFirmar={() => { firmar('Patient'); setFirmando(null) }} />
          )}
          {firmando === 'Provider' && (
            <FirmaProveedor nombre={nombreDe('Provider')} onClose={() => setFirmando(null)} onFirmar={() => { firmar('Provider'); setFirmando(null) }} />
          )}
        </TooltipProvider>
      )}

      {historial && <PanelHistorial estadoActual={estado} onClose={() => setHistorial(false)} onAbrir={() => { setHistorial(false); setAbierto(true) }} />}

      {descartando && (
        <ConfirmDialog
          title="Discard consent"
          confirmLabel="Confirm"
          tone="danger"
          onCancel={() => setDescartando(false)}
          onConfirm={() => { setDescartando(false); setDescartadoAca(true); aviso.ok('Consent discarded.') }}
        >
          Are you sure you want to discard this consent?
        </ConfirmDialog>
      )}

    </div>
  )
}
`})))()}export{n,i as r,r as t};