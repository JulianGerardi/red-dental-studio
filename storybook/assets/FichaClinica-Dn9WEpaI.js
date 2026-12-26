import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, FileText, Paperclip, Trash2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { Chip } from '@/components/ui/chip'
import { Pill, type PillTone } from '@/components/ui/pill'
import { TONO_PROCEDIMIENTO } from './accionesProcedimiento'
import type { EstadoProcedimiento } from '@/data/clinical-mode'
import { FieldError, FieldLabel } from '@/components/patients/form'
import { ICONO_SUELTO, TARJETA_INTERNA, ICONO_TACHO } from '@/lib/estilos'

/* Las fichas de Lab order, Prescription y Referral en Clinical Mode: el título con el estado, quién lo hizo y cuándo y
   las acciones; las cards (settings \`Card\`) una debajo de la otra, como los formularios de la app; y Cancel / Save abajo
   a la derecha (\`FormFooter\`). Ver design-reference/figma/modulos/clinical-mode.md (2026-11-27). */

/** El título de la ficha, del tamaño de un título de pantalla: la vuelta a la lista, el nombre y el estado a la izquierda;
 *  a la derecha, quién lo hizo y cuándo (\`datos\`, de sólo lectura), un campo propio del encabezado (\`campo\`: el vencimiento
 *  de una Prescription, como red.dev) y las acciones (PDF, ⋮). En pantallas angostas la derecha baja a su propia fila. */
export function EncabezadoFicha({ titulo, estado, tono, acciones, onVolver, volverA, datos, campo, datosAbajo }: {
  titulo: string
  estado?: string
  tono?: PillTone
  acciones?: ReactNode
  onVolver?: () => void
  /** A dónde vuelve la flecha: "lab orders". */
  volverA?: string
  /** Pares rótulo / valor: "Ordering provider" · "Dr. Elena Martinez". */
  datos?: [rotulo: string, valor: ReactNode][]
  campo?: ReactNode
  /** Los datos en su fila, debajo del título, y las acciones a la altura del título (el caso de Treatment plan, que
      tiene más acciones que una ficha). */
  datosAbajo?: boolean
}) {
  if (datosAbajo) {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xl leading-[1.3] font-semibold text-ink">{titulo}</h2>
          {estado && <Pill tone={tono ?? 'info'}>{estado}</Pill>}
          {/* Celular: las acciones se reparten en la fila del título (íconos) y en la de abajo (botones); los datos, de a tres (clinical-mode.md, 2026-12-11). */}
          {acciones && <span className="ml-auto flex flex-wrap items-center gap-2 max-md:contents">{acciones}</span>}
        </div>
        {!!datos?.length && (
          <dl className="flex flex-wrap items-stretch gap-y-3 divide-x divide-line max-md:grid max-md:grid-cols-3 max-md:gap-x-3 max-md:divide-x-0">
            {datos.map(([rotulo, valor]) => (
              <div key={rotulo} className="flex flex-col gap-0.5 px-4 first:pl-0 last:pr-0 max-md:min-w-0 max-md:px-0 max-md:nth-[n+4]:col-span-3">
                <dt className="text-[11px] leading-4 text-ink-muted">{rotulo}</dt>
                <dd className="text-[13px] leading-5 font-medium text-ink">{valor}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    )
  }
  /* Con un campo, desde 800 (iPad vertical) todo va en la fila del título, como en Referral: en tablet se achican las separaciones y, si
     no entra, se corta el valor del dato, no la fila (clinical-mode.md, 2026-12-11). Hasta 900, más compacto: el título es más largo (2026-12-26).
     Celular: el título en su fila, el estado y las acciones en la de abajo y los datos después, de a dos, con el campo a
     todo el ancho (clinical-mode.md, 2026-12-12 y 2026-12-26). */
  return (
    <div className={cn('flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:gap-x-3', campo && 'min-[800px]:flex-nowrap min-[900px]:max-xl:gap-x-3 min-[800px]:max-[900px]:gap-x-2')}>
      <div className={cn('flex min-h-8 shrink-0 items-center gap-3 max-md:min-w-0 max-md:shrink', campo && 'min-[800px]:max-[900px]:gap-2', acciones && 'max-sm:contents')}>
        {onVolver && (
          <button type="button" onClick={onVolver} aria-label={\`Back to \${volverA ?? 'the list'}\`} title={\`Back to \${volverA ?? 'the list'}\`} className={cn(ICONO_SUELTO, '-ml-1')}>
            <ArrowLeft className="size-4" />
          </button>
        )}
        <h2 className={cn('text-xl leading-[1.3] font-semibold text-ink', campo && 'min-[800px]:max-[900px]:text-lg', acciones && 'max-sm:basis-[calc(100%-3rem)]')}>{titulo}</h2>
        {estado && <Pill tone={tono ?? 'info'}>{estado}</Pill>}
      </div>
      {(datos?.length || campo || acciones) && (
        <div className={cn('ml-auto flex flex-wrap justify-end gap-x-5 gap-y-3 max-md:contents', campo ? 'min-w-0 items-start min-[800px]:flex-nowrap min-[800px]:max-xl:gap-x-3' : 'items-center')}>
          {/* Con un campo al lado, los datos toman su misma grilla: el rótulo arriba, a 8 px, y el valor a la altura del
              campo; así los tres se leen como una fila de formulario y no como texto pegado a un input. El campo va
              fuera del <dl> (no es un dato): su línea divisoria aparece desde 640 px, donde entran en una fila. */}
          {(!!datos?.length || campo) && (
            <div className={cn('flex flex-wrap items-stretch gap-x-4 gap-y-3 max-md:order-last max-md:grid max-md:w-full max-md:grid-cols-2', campo && 'min-w-0 min-[800px]:flex-nowrap min-[900px]:max-xl:gap-x-3 min-[800px]:max-[900px]:gap-x-2')}>
              {!!datos?.length && (
                <dl className={cn('flex flex-wrap items-stretch gap-y-3 divide-x divide-line max-md:contents max-md:divide-x-0', campo && 'min-w-0 min-[800px]:flex-nowrap')}>
                  {datos.map(([rotulo, valor]) => (
                    <div key={rotulo} className={cn('flex flex-col px-4 first:pl-0 last:pr-0 max-md:min-w-0 max-md:gap-0.5 max-md:px-0', campo ? 'min-w-0 gap-2 min-[900px]:max-xl:px-3 min-[800px]:max-[900px]:px-2' : 'gap-0.5')}>
                      <dt className={cn(campo ? 'truncate text-xs leading-4 font-medium text-ink min-[800px]:max-[900px]:text-[11px]' : 'text-[11px] leading-4 text-ink-muted', 'max-md:text-[11px] max-md:font-normal max-md:text-ink-muted')}>{rotulo}</dt>
                      <dd className={cn('text-[13px] font-medium text-ink', campo ? 'flex h-9 min-w-0 items-center max-md:h-5' : 'leading-5')}>
                        {campo ? <span className="truncate" title={typeof valor === 'string' ? valor : undefined}>{valor}</span> : valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {campo && <div className={cn('shrink-0 max-md:col-span-2 max-md:*:w-full', !!datos?.length && 'md:border-l md:border-line md:pl-4 min-[800px]:max-xl:pl-3 min-[800px]:max-[900px]:pl-2!')}>{campo}</div>}
            </div>
          )}
          {/* Las acciones, a la altura del campo (24 px = rótulo + separación) aunque debajo aparezca su error. */}
          {acciones && <span className={cn('flex shrink-0 items-center gap-2 max-md:ml-auto', campo && 'h-9 md:mt-6')}>{acciones}</span>}
        </div>
      )}
    </div>
  )
}

/* Por qué todavía (o ya) no hay documento, según el registro y su estado (clinical-mode.md, 2026-11-28). */
const SIN_DOCUMENTO: Record<string, (estado: string) => string> = {
  'Lab orders': (e) => (e === 'Pending' ? 'The document is generated when the lab order is requested.' : 'This lab order was canceled before it was requested: it has no document.'),
  Prescriptions: () => 'The document is available once the prescription is active.',
  Referrals: (e) => (e === 'Pending' ? 'The document is generated when the referral is requested.' : 'The document is only available while the referral is requested.'),
}

/* Como red.dev: la ficha de una Prescription muestra su documento también cuando venció o se canceló (la tabla, sólo en
   Active). */
const DOCUMENTO_EN_FICHA: Record<string, string[]> = { Prescriptions: ['Active', 'Expired', 'Cancelled'] }

/** El documento en el título de la ficha, como red.dev: siempre a la vista al editar o ver un registro; apagado (con el
 *  motivo en un tooltip, también con el teclado) mientras no existe. */
export function BotonDocumento({ registro, onAccion, compacto }: {
  registro: PendingTask
  onAccion: (t: PendingTask, a: 'PDF') => void
  /** En tablet, sólo el ícono: la ficha tiene un campo en el título y no entra el texto (Lab order, Prescription). */
  compacto?: boolean
}) {
  const texto = <span className={cn(compacto && 'min-[800px]:max-xl:sr-only')}>PDF</span>
  if (registro.pdf || DOCUMENTO_EN_FICHA[registro.kind]?.includes(registro.state)) return <Button variant="secondary" title="PDF" onClick={() => onAccion(registro, 'PDF')}><FileText /> {texto}</Button>
  const motivo = SIN_DOCUMENTO[registro.kind]?.(registro.state) ?? 'No document yet.'
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="secondary" aria-disabled aria-label={\`PDF: \${motivo}\`} className="cursor-not-allowed opacity-40 hover:bg-surface active:bg-surface"><FileText /> {texto}</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-[240px] text-center">{motivo}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

/** Los avisos de arriba de la ficha, iguales en Lab order, Prescription y Referral: por qué no se puede editar (fuera de
 *  Pending: CON-2218, CON-2354, CON-2323) y, al guardar con faltantes, el de Jira. */
export function AvisosFicha({ editable, nombre, incompleto, error, sinPermiso, nuevo }: {
  editable: boolean
  /** El motivo cuando el usuario no tiene permiso de crear o actualizar: reemplaza al aviso de sólo lectura. */
  sinPermiso?: string
  nuevo?: boolean
  /** "lab order", "prescription", "referral". */
  nombre: string
  /** Se intentó guardar con campos obligatorios vacíos. */
  incompleto?: boolean
  /** Otro motivo por el que no se guardó ("Date cannot be in the past"). */
  error?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (incompleto || error) ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [incompleto, error])
  return (
    <>
      {sinPermiso && <Alert tone="warning" title={nuevo ? 'Access denied' : 'Update permission denied'}>{sinPermiso}</Alert>}
      {!editable && !sinPermiso && <Alert tone="warning" title="Read-only mode">{\`This \${nombre} cannot be edited because it is not in an editable state.\`}</Alert>}
      {(incompleto || error) && (
        <div ref={ref} className="scroll-mt-4">
          <Alert tone="danger" title={incompleto ? 'Uncompleted fields' : 'Check the form'}>
            {incompleto ? 'All required fields marked with (*) must be completed before proceeding.' : error}
          </Alert>
        </div>
      )}
    </>
  )
}

/** \`url\`: el archivo subido en esta sesión (object URL); con él, una imagen sale en su hoja de anexo del documento. */
export type Adjunto = { nombre: string; bytes?: number; url?: string }
const TIPOS = ['application/pdf', 'image/jpeg', 'image/png']
const MAX_BYTES = 10 * 1024 * 1024
const tamano = (b: number) => (b < 1024 * 1024 ? \`\${(b / 1024).toFixed(1)} KB\` : \`\${(b / 1024 / 1024).toFixed(1)} MB\`)

/** Attachments: zona para soltar o elegir archivos (PDF, JPG o PNG hasta 10MB) y la lista, cada uno con su ✕. */
export function Adjuntos({ value, onChange, disabled, error = 'Invalid file format or size.' }: {
  value: Adjunto[]
  onChange: (a: Adjunto[]) => void
  disabled?: boolean
  /** El aviso cuando un archivo no es del tipo o del tamaño permitido. */
  error?: string
}) {
  const [arrastrando, setArrastrando] = useState(false)
  const [malo, setMalo] = useState(false)
  const sumar = (archivos: FileList | null) => {
    const lista = [...(archivos ?? [])]
    const buenos = lista.filter((f) => TIPOS.includes(f.type) && f.size <= MAX_BYTES)
    setMalo(buenos.length < lista.length)
    onChange([...value, ...buenos.filter((f) => !value.some((a) => a.nombre === f.name)).map((f) => ({ nombre: f.name, bytes: f.size, url: URL.createObjectURL(f) }))])
  }
  return (
    <div className="flex flex-col gap-2">
      <FieldLabel>Attachments</FieldLabel>
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setArrastrando(true) }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={(e) => { e.preventDefault(); setArrastrando(false); if (!disabled) sumar(e.dataTransfer.files) }}
        className={cn(
          'flex items-center gap-3 rounded-lg border-2 border-dashed px-4 py-4 transition-colors',
          arrastrando ? 'border-dash-blue bg-dash-count-bg/50' : malo ? 'border-field-error' : 'border-line-strong',
          disabled && 'opacity-60',
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] font-semibold text-ink">Drag and drop your files</span>
          <span className="text-[11px] text-ink-muted">PDF, JPG, PNG, up to 10MB</span>
        </span>
        <label className={cn('h-8 shrink-0 rounded-md border border-line bg-surface px-3 text-[13px] leading-8 font-medium focus-within:outline-2 focus-within:outline-dash-blue', disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-surface-muted')}>
          Select file
          <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="sr-only" disabled={disabled} onChange={(e) => { sumar(e.target.files); e.target.value = '' }} />
        </label>
      </div>
      {malo && <FieldError>{error}</FieldError>}
      {value.length > 0 && (
        <ul className="flex flex-col gap-2" aria-label="Attached files">
          {value.map((a) => (
            <li key={a.nombre} className={cn(TARJETA_INTERNA, 'flex items-center gap-3 px-3 py-2')}>
              <Paperclip className="size-4 shrink-0 text-dash-blue" aria-hidden />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[13px] font-medium text-ink">{a.nombre}</span>
                {a.bytes !== undefined && <span className="text-[11px] text-ink-muted">{tamano(a.bytes)}</span>}
              </span>
              {!disabled && (
                <button type="button" className={ICONO_SUELTO} aria-label={\`Remove \${a.nombre}\`} onClick={() => onChange(value.filter((x) => x.nombre !== a.nombre))}>
                  <X className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Un procedimiento como lo muestran Lab order y Referral, en el buscador y vinculado: el caso (o Independent, como red.dev:
 *  el Treatment plan los llama Unassigned), el estado, código y nombre, y diente / superficie o zona con la fecha (CON-2584). */
export type ProcedimientoFicha = {
  id: string
  codigo: string
  nombre: string
  estado: EstadoProcedimiento
  fecha: string
  caso?: string
  pieza?: string
  superficie?: string
  ubicacion?: string
}

const valor = (v?: string) => (v && v.trim() && v !== '-' ? v : undefined)
/** "Tooth 19 · O, D" o, sin diente, la zona ("Upper arch"). */
export const zonaProcedimiento = (p: ProcedimientoFicha) =>
  valor(p.pieza) ? [\`Tooth \${p.pieza}\`, valor(p.superficie)].filter(Boolean).join(' · ') : valor(p.ubicacion)

export function ProcedimientoResumen({ p }: { p: ProcedimientoFicha }) {
  return (
    <span className="flex min-w-0 flex-col gap-1.5">
      <span className="flex flex-wrap items-center gap-1.5">
        <Chip tone={p.caso ? 'blue' : 'neutral'}>{p.caso ?? 'Independent'}</Chip>
        <Pill tone={TONO_PROCEDIMIENTO[p.estado]}>{p.estado}</Pill>
      </span>
      <span className="text-[13px] text-ink"><span className="font-semibold text-dash-blue">{p.codigo}</span> - {p.nombre}</span>
      <span className="text-[11px] text-ink-muted">{[zonaProcedimiento(p), \`Created date: \${p.fecha}\`].filter(Boolean).join(' · ')}</span>
    </span>
  )
}

/** Los procedimientos vinculados, uno debajo del otro, cada uno con su tacho (si se puede editar). Sin ninguno no se
 *  muestra nada, como red.dev (Julián, 2026-11-28). */
export function ProcedimientosVinculados({ items, onRemove, disabled }: { items: ProcedimientoFicha[]; onRemove: (p: ProcedimientoFicha) => void; disabled?: boolean }) {
  if (!items.length) return null
  return (
    <ul className="flex flex-col gap-2" aria-label="Linked procedures">
      {items.map((p) => (
        <li key={p.id} className={cn(TARJETA_INTERNA, 'flex items-start gap-3 p-3')}>
          <span className="min-w-0 flex-1"><ProcedimientoResumen p={p} /></span>
          {!disabled && (
            <button
              type="button" aria-label={\`Remove \${p.codigo}\`} title="Remove" onClick={() => onRemove(p)}
              className={ICONO_TACHO}
            >
              <Trash2 className="size-4" />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
`})))()}export{n,i as r,r as t};