import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Drawer } from '@/components/ui/drawer'
import { Firmado, FirmaPaciente, FirmaProveedor, consentimientoCerrado, tieneDocumento } from '@/components/clinical/ConsentDetail'
import { hojaConsentimientoCaso, rechazaCaso, tituloConsentimientoCaso } from '@/components/clinical/hojasConsentimiento'
import { AFIRMACIONES } from '@/pdfs/plantillas'
import { Button } from '@/components/ui/button'
import { DocumentHtml } from '@/components/ui/document-html'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useState } from 'react'
import { CircleCheck, CircleAlert, Download, FileSignature, FileText, History, MoreVertical, PenLine, RefreshCw, Send, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { CONSENTIMIENTO, type Caso, type Firma, type Procedimiento } from '@/data/treatment-plan'
import { ICONO_SUELTO, TARJETA_CON_BARRA } from '@/lib/estilos'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Pill } from '@/components/ui/pill'

/* Figma 4122:250449, rediseñado: una sola fila con el documento, su estado y las dos firmas. Ver clinical-mode.md. */

const TONO = {
  Pending: { bar: 'var(--color-warn-fg)', pill: 'border-warn-fg bg-warn-bg text-warn-fg', icono: 'text-warn-fg' },
  Signed: { bar: 'var(--color-dash-ok-fg)', pill: 'border-dash-ok-fg bg-dash-ok-bg text-dash-ok-fg', icono: 'text-dash-ok-fg' },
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

/* El historial (el reloj del bloque): una sola línea de tiempo con el consentimiento del caso y los de cada procedimiento,
   lo más nuevo arriba. Lo que está esperando una firma no tiene fecha y va primero. El bloque de la pantalla muestra sólo
   el último consentimiento del caso. Ver clinical-mode.md (2026-11-02). */
type Entrada = { id: string; fecha?: string; evento: string; documento: string; detalle?: string; abrir?: () => void; cerrado?: boolean }

const tiempo = (f?: string) => (f ? new Date(f).getTime() : Infinity)

function entradasDe(procedimientos: Pick<Procedimiento, 'id' | 'codigo' | 'nombre' | 'consentimiento' | 'firmas'>[], abrir?: (id: string) => void): Entrada[] {
  const casos: Entrada[] = CONSENTIMIENTO.historial.map((h) => ({
    id: h.id, fecha: h.fecha, evento: h.evento, documento: \`Case consent \${h.version}\`, detalle: h.autor,
  }))
  const procs = procedimientos.flatMap((p) => {
    if (!tieneDocumento(p.consentimiento)) return []
    const documento = \`Procedure Consent - \${p.codigo} \${p.nombre}\`
    const abrirP = abrir && (() => abrir(p.id))
    const firmas = p.firmas ?? {}
    const faltan = (['Patient', 'Provider'] as const).filter((r) => !firmas[r])
    const es: Entrada[] = []
    /* Rechazado o descartado (CON-4119): ya no espera firmas; el evento es el estado. */
    if (consentimientoCerrado(p.consentimiento)) {
      es.push({ id: \`\${p.id}-cerrado\`, evento: p.consentimiento === 'Rejected' ? 'Rejected by patient' : 'Discarded', documento, abrir: abrirP, cerrado: true })
    } else if (faltan.length) {
      es.push({
        id: \`\${p.id}-espera\`, evento: faltan.length === 2 ? 'Not signed yet' : \`Awaiting \${faltan[0]!.toLowerCase()} signature\`,
        documento, detalle: 'Sent to the patient', abrir: abrirP,
      })
    }
    ;(['Provider', 'Patient'] as const).forEach((r) => {
      if (firmas[r]) es.push({ id: \`\${p.id}-\${r}\`, fecha: firmas[r], evento: \`Signed by \${r.toLowerCase()}\`, documento, abrir: abrirP })
    })
    return es
  })
  return [...procs, ...casos].sort((a, b) => tiempo(b.fecha) - tiempo(a.fecha))
}

export function PanelHistorial({ onClose, procedimientos = [], onAbrirProcedimiento }: {
  onClose: () => void
  procedimientos?: Pick<Procedimiento, 'id' | 'codigo' | 'nombre' | 'consentimiento' | 'firmas'>[]
  onAbrirProcedimiento?: (id: string) => void
}) {
  const entradas = entradasDe(procedimientos, onAbrirProcedimiento)
  return (
    <Drawer open onClose={onClose} title="Consent history" description="The case consent and each procedure consent, newest first.">
      <ol className="flex flex-col">
        {entradas.map((h, i, todas) => (
          <li key={h.id} className="flex gap-3">
            <span className="flex flex-col items-center">
              <span className={cn('mt-1 size-2 shrink-0 rounded-full', h.fecha ? (i === 0 ? 'bg-dash-blue' : 'bg-line-strong') : h.cerrado ? 'bg-ink-faint' : 'bg-warn-fg')} />
              {i < todas.length - 1 && <span className="w-px flex-1 bg-line" />}
            </span>
            <span className="min-w-0 flex-1 pb-5">
              <span className="block text-[13px] font-semibold text-ink">{h.evento}</span>
              {h.abrir ? (
                <button type="button" onClick={h.abrir} className="text-dash-blue block text-left text-[13px] font-medium hover:underline">{h.documento}</button>
              ) : <span className="block text-[13px] font-medium text-ink-soft">{h.documento}</span>}
              <span className="block text-[12px] text-ink-muted">{[h.fecha, h.detalle].filter(Boolean).join(' · ')}</span>
            </span>
          </li>
        ))}
      </ol>
    </Drawer>
  )
}

/* Las acciones del documento; el menú tiene el mismo diseño que el del caso (secciones con título, ícono en cada ítem). */
const ACCIONES_DOCUMENTO: { label: string; icono: LucideIcon }[] = [
  { label: 'Open document', icono: FileText },
  { label: 'Send to patient again', icono: Send },
  { label: 'Replace document', icono: RefreshCw },
  { label: 'Download PDF', icono: Download },
]

/* El consentimiento del caso, no el de cada procedimiento. \`firmado\`: el caso ya pasó Waiting for consent, las dos
   firmas están. Al juntar las dos avisa (\`onFirmado\`): el caso que esperaba el consentimiento pasa a Accepted (CON-2980). */
export function ConsentBlock({ caso, firmado = false, onFirmado, procedimientos, onAbrirProcedimiento, historial: historialPedido, onHistorial }: {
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
  const estado = descartado ? 'Discarded' : pendientes.length === 0 ? 'Signed' : CONSENTIMIENTO.estado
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
        <button
          onClick={() => setHistorial(true)}
          title="Consent history"
          aria-label="Consent history"
          className={\`\${ICONO_SUELTO} size-8\`}
        >
          <History className="size-4" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button aria-label="Consent actions" className={\`\${ICONO_SUELTO} size-8 shrink-0\`}>
              <MoreVertical className="size-4" />
            </button>
          </DropdownMenuTrigger>
          {/* Sin fila de botones al pie, las acciones —incluida la firma pendiente— viven acá. */}
          <DropdownMenuContent align="end" className="w-[210px]">
            <DropdownMenuLabel className="text-[12px] font-semibold text-ink">Signatures</DropdownMenuLabel>
            {descartado ? <p className="px-2 pb-1.5 text-[12px] text-ink-muted italic">No longer available for signature</p> : pendientes.length ? pendientes.map((f) => (
              <DropdownMenuItem key={f.rol} onSelect={() => { setAbierto(true); setFirmando(f.rol) }} className="gap-2 text-[13px]">
                <PenLine className="size-4 text-ink-muted" /> Sign as {f.rol.toLowerCase()}
              </DropdownMenuItem>
            )) : <p className="px-2 pb-1.5 text-[12px] text-ink-muted italic">All signatures collected</p>}
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-[12px] font-semibold text-ink">Document</DropdownMenuLabel>
            {ACCIONES_DOCUMENTO.map(({ label, icono: Icono }) => (
              <DropdownMenuItem key={label} onSelect={() => (label === 'Open document' ? setAbierto(true) : aviso.info(\`\${label} is not available in this release.\`))} className="gap-2 text-[13px]">
                <Icono className="size-4 text-ink-muted" /> {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </span>

      {/* Quién firmó y qué falta, en una fila propia debajo del título (CON-4052, 4ª vuelta). */}
      <span className="flex basis-full flex-wrap items-center gap-x-5 gap-y-1 pb-1">
        {firmas.map((f) => <FilaFirma key={f.rol} f={f} />)}
      </span>

      {abierto && (
        <TooltipProvider delayDuration={200}>
          <DocumentViewer
            title={titulo}
            status={<Pill size="sm" className={t.pill}>{estado}</Pill>}
            onBack={() => { setAbierto(false); setFirmando(null) }}
            onPdf={() => aviso.info('View PDF is not available in this release.')}
            notice={descartado ? 'Consent discarded. This consent is no longer available for signature or decisions.' : undefined}
            noticeTone="neutral"
            footer={!descartado && pendientes.length ? (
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
            <FirmaPaciente nombre={nombreDe('Patient')} descripcion={titulo} reconocimientos={AFIRMACIONES} onClose={() => setFirmando(null)} onFirmar={() => { firmar('Patient'); setFirmando(null) }} />
          )}
          {firmando === 'Provider' && (
            <FirmaProveedor nombre={nombreDe('Provider')} onClose={() => setFirmando(null)} onFirmar={() => { firmar('Provider'); setFirmando(null) }} />
          )}
        </TooltipProvider>
      )}

      {historial && (
        <PanelHistorial
          onClose={() => setHistorial(false)}
          procedimientos={procedimientos}
          onAbrirProcedimiento={onAbrirProcedimiento}
        />
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};