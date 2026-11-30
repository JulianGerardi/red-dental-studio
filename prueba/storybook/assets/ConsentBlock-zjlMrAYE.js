import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Firmado, FirmaPaciente, FirmaProveedor } from '@/components/clinical/ConsentDetail'
import { hojaConsentimientoCaso, rechazaCaso, tituloConsentimientoCaso } from '@/components/clinical/hojasConsentimiento'
import { Button } from '@/components/ui/button'
import { DocumentHtml } from '@/components/ui/document-html'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useState } from 'react'
import { Archive, CalendarDays, CircleCheck, CircleAlert, FileSignature, History, MoreVertical, PenLine } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { CONSENTIMIENTO, type Caso, type Firma, type Procedimiento } from '@/data/treatment-plan'
import { ICONO_SUELTO, TARJETA_CON_BARRA, TARJETA_INTERNA } from '@/lib/estilos'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Pill } from '@/components/ui/pill'

/* Figma 4122:250449, rediseñado: una sola fila con el documento, su estado y las dos firmas. Ver clinical-mode.md. */

/* Los estados del consentimiento del caso con los nombres de red.dev: Requested, Accepted, Discarded (2026-11-29). */
const TONO = {
  Requested: { bar: 'var(--color-warn-fg)', pill: 'border-warn-fg bg-warn-bg text-warn-fg', icono: 'text-warn-fg' },
  Accepted: { bar: 'var(--color-dash-ok-fg)', pill: 'border-dash-ok-fg bg-dash-ok-bg text-dash-ok-fg', icono: 'text-dash-ok-fg' },
  Expired: { bar: 'var(--color-dash-bad-fg)', pill: 'border-dash-bad-fg bg-dash-bad-bg text-dash-bad-fg', icono: 'text-dash-bad-fg' },
  Discarded: { bar: 'var(--color-ink-faint)', pill: 'border-line-strong bg-surface-muted text-ink-muted', icono: 'text-ink-muted' },
}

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

/* Consent history como red.dev (2026-11-29): un popover con las versiones del consentimiento del caso, la más nueva
   arriba, cada una con su estado y su fecha. */
export function PanelHistorial({ estadoActual = 'Requested' }: { estadoActual?: string }) {
  const versiones = [...new Set(CONSENTIMIENTO.historial.map((h) => h.version))]
  return (
    <div className="w-[300px] max-w-full">
      <p className="flex items-center gap-2 text-[14px] font-semibold text-ink"><History className="size-4" aria-hidden /> Consent history</p>
      <ol className="mt-3 flex flex-col gap-2">
        {versiones.map((v, i) => {
          const eventos = CONSENTIMIENTO.historial.filter((h) => h.version === v)
          return (
            <li key={v} className="flex items-center gap-3">
              <span className={cn('size-2 shrink-0 rounded-full', i === 0 ? 'bg-dash-blue' : 'bg-line-strong')} aria-hidden />
              <span className={cn(TARJETA_INTERNA, 'flex min-w-0 flex-1 flex-col gap-1 px-3 py-2')}>
                <span className="flex items-center gap-2">
                  <Pill size="sm" tone={i === 0 ? 'info' : 'neutral'} className="uppercase">{i === 0 ? estadoActual : 'Replaced'}</Pill>
                  <span className="text-[13px] font-semibold text-ink">Version {v.replace(/^v/, '')}</span>
                </span>
                <span className="flex items-center gap-1 text-[12px] text-ink-muted"><CalendarDays className="size-3.5" aria-hidden /> {eventos.at(-1)!.fecha}</span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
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
  const t = TONO[estado]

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
      style={{ borderLeftColor: t.bar }}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2">
        <FileSignature className={cn('size-4 shrink-0', t.icono)} aria-hidden />
        {/* Como en red.dev, el título abre el documento. */}
        <button type="button" onClick={() => setAbierto(true)} className="min-w-0 truncate text-left text-[14px] font-bold text-ink hover:text-dash-blue hover:underline">
          {titulo}
        </button>
        <Pill size="sm" className={cn('shrink-0', t.pill)}>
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
        <Popover open={historial} onOpenChange={setHistorial}>
          <PopoverTrigger asChild>
            <button title="Consent history" aria-label="Consent history" className={\`\${ICONO_SUELTO} size-8\`}>
              <History className="size-4" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" aria-label="Consent history" className="w-auto p-4">
            <PanelHistorial estadoActual={estado} />
          </PopoverContent>
        </Popover>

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
            status={<Pill size="sm" className={t.pill}>{estado}</Pill>}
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