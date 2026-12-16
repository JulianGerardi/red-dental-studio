import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Button, buttonClasses } from '@/components/ui/button'
import { ICONO_TACHO } from '@/lib/estilos'
import { useState } from 'react'
import { Alert } from '@/components/ui/alert'
import { CircleCheck, FileText, Trash2, LoaderCircle } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { TextField } from '@/components/patients/form'
import { CHIP_OPCION, CHIP_OPCION_LIBRE, SELECCIONADO } from '@/lib/estilos'
import { TIPOS_RX } from '@/data/clinical-mode'
import { cn } from '@/lib/utils'

/* Figma 4106:201810: zona de arrastre, carga por URL y la lista de archivos. El diseño es el del Figma; la lógica, la de
   red.dev y CON-1657 / CON-1658 (Julián, 2026-11-30: "alineá la lógica pero el diseño no"): PDF, JPG o PNG de hasta 10 MB,
   avance real, repetidos y archivos inválidos avisados, y al guardar se crea el estudio o se suman las placas.
   Ver design-reference/figma/modulos/clinical-mode.md (2026-11-30). */

/** Lo que se guarda de cada archivo: el contenido va como data URL, como el base64 de red.dev. */
export type ArchivoSubido = { nombre: string; bytes: number; tipo: string; src: string; clase?: string }

type Archivo = { id: string; nombre: string; bytes: number; tipo: string; progreso: number; estado: 'subiendo' | 'listo'; src?: string; clase: string }

const FORMATOS = ['application/pdf', 'image/jpeg', 'image/png']
const TOPE = 10 * 1024 * 1024
const MAL_ARCHIVO = 'Invalid file type or size.'
const REPETIDO = 'This image already exists.'

/** Tamaño legible, como red.dev: 0 B, 850 KB, 2.4 MB. */
export function peso(bytes: number) {
  if (!bytes) return '0 B'
  const i = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)))
  return \`\${Number.parseFloat((bytes / 1024 ** i).toFixed(1))} \${['B', 'KB', 'MB', 'GB'][i]}\`
}

export function RadiographyUpload({ onCancel, onSave, existentes = [] }: {
  onCancel: () => void
  onSave: (archivos: ArchivoSubido[]) => void
  /** Lo que ya tiene el estudio (al sumar placas): un archivo igual es repetido. */
  existentes?: { nombre: string; bytes: number }[]
}) {
  const [archivos, setArchivos] = useState<Archivo[]>([])
  const [intentado, setIntentado] = useState(false)
  const [url, setUrl] = useState('')
  const [sobre, setSobre] = useState(false)
  const [trayendo, setTrayendo] = useState(false)

  const actualizar = (id: string, cambio: Partial<Archivo>) => setArchivos((a) => a.map((f) => (f.id === id ? { ...f, ...cambio } : f)))

  /** Valida y lee cada archivo; la barra avanza con lo que lee el navegador. */
  function sumar(lista: File[]) {
    let cola = archivos
    for (const file of lista) {
      if (!FORMATOS.includes(file.type) || file.size > TOPE || file.size === 0) { aviso.error(MAL_ARCHIVO, undefined); continue }
      const igual = (x: { nombre: string; bytes: number }) => x.nombre === file.name && x.bytes === file.size
      if (cola.some(igual) || existentes.some(igual)) { aviso.error(REPETIDO); continue }
      const id = \`f\${Date.now()}-\${Math.random().toString(36).slice(2, 7)}\`
      const nuevo: Archivo = { id, nombre: file.name, bytes: file.size, tipo: file.type, progreso: 0, estado: 'subiendo', clase: '' }
      cola = [...cola, nuevo]
      setArchivos((a) => [...a, nuevo])
      const lector = new FileReader()
      lector.onprogress = (e) => { if (e.lengthComputable) actualizar(id, { progreso: Math.round((e.loaded / e.total) * 100) }) }
      lector.onload = () => actualizar(id, { progreso: 100, estado: 'listo', src: String(lector.result) })
      lector.onerror = () => { setArchivos((a) => a.filter((f) => f.id !== id)); aviso.error(\`\${file.name} could not be read.\`) }
      lector.readAsDataURL(file)
    }
  }

  /* Desde una URL, como red.dev: se baja el archivo y sigue igual que uno elegido. */
  async function traer() {
    const direccion = url.trim()
    setTrayendo(true)
    try {
      const r = await fetch(direccion)
      if (!r.ok) throw new Error(\`Failed to fetch URL: \${r.status} \${r.statusText}\`)
      const blob = await r.blob()
      sumar([new File([blob], direccion.split('/').pop()?.split('?')[0] || 'image', { type: blob.type })])
      setUrl('')
    } catch (e) {
      aviso.error(e instanceof TypeError ? 'Network error or CORS block. Please ensure the URL is valid and allows cross-origin requests.' : (e as Error).message)
    } finally {
      setTrayendo(false)
    }
  }

  const listos = archivos.filter((a) => a.estado === 'listo')
  const subiendo = archivos.some((a) => a.estado === 'subiendo')

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setSobre(true) }}
        onDragLeave={() => setSobre(false)}
        onDrop={(e) => {
          e.preventDefault()
          setSobre(false)
          sumar([...e.dataTransfer.files])
        }}
        className={\`flex flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors \${
          sobre ? 'border-dash-blue bg-dash-count-bg' : 'border-line-strong bg-surface'
        }\`}
      >
        <FileText className="size-10 text-ink" strokeWidth={1.5} />
        <span>
          <span className="block text-[17px] font-bold text-ink">Drag and drop your files</span>
          {/* Los formatos y el tope que acepta red.dev (el frame decía "JPEG, PND, PDF, and MP4, up to 50MB"). */}
          <span className="block text-[13px] text-ink-muted">
            PDF, JPG, and PNG formats, up to 10MB
          </span>
        </span>
        <label className="h-9 cursor-pointer rounded-md border border-line bg-surface px-4 text-[13px] leading-9 font-medium hover:bg-surface-muted">
          Select file
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            className="sr-only"
            onChange={(e) => { sumar([...(e.target.files ?? [])]); e.target.value = '' }}
          />
        </label>
      </div>

      <div>
        <span className="block text-xs font-medium text-ink">or upload from URL</span>
        <div className="mt-1.5 flex gap-2">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && url.trim() && !trayendo) traer() }}
            placeholder="Add file URL"
            className="focus:border-dash-blue h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-[13px] shadow-xs placeholder:text-ink-muted focus:outline-none"
          />
          <Button variant="secondary" disabled={!url.trim() || trayendo} onClick={traer}>
            {trayendo && <LoaderCircle className="animate-spin" />} Upload
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {archivos.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-3">
          <div className="flex items-center gap-3">
            {a.src && a.tipo.startsWith('image/')
              ? <img src={a.src} alt="" className="size-6 shrink-0 rounded object-cover" />
              : <FileText className="size-6 shrink-0 text-ink" strokeWidth={1.5} />}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-bold text-ink">{a.nombre}</span>
              <span className="flex flex-wrap items-center gap-x-2 text-[12px] text-ink-muted">
                {peso(a.bytes)} <span className="text-line-strong">|</span> {a.progreso}%
                {a.estado === 'subiendo' ? (
                  <><LoaderCircle className="size-3.5 animate-spin text-dash-blue" /> Uploading</>
                ) : (
                  <><CircleCheck className="size-3.5 text-dash-ok-fg" /> <span className="text-dash-ok-fg font-medium">Completed</span></>
                )}
              </span>
              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-line-soft">
                <span className="bg-dash-blue block h-full rounded-full transition-all" style={{ width: \`\${a.progreso}%\` }} />
              </span>
            </span>
            <button
              onClick={() => {
                const indice = archivos.findIndex((f) => f.id === a.id)
                setArchivos((x) => x.filter((f) => f.id !== a.id))
                aviso.warn(\`\${a.nombre} was removed from the queue.\`, {
                  label: 'Undo',
                  onClick: () => setArchivos((x) => [...x.slice(0, indice), a, ...x.slice(indice)]),
                })
              }}
              aria-label={\`Remove \${a.nombre}\`}
              className={ICONO_TACHO}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
          {/* Qué imagen es: se elige una de las que hay o se escribe (clinical-mode.md, 2026-12-14, tipo de imagen). */}
          <div className="flex flex-col gap-2">
            <TextField className="max-w-[420px]" label="Image type" placeholder="Describe the image or pick one below" value={a.clase} onChange={(v) => actualizar(a.id, { clase: v.slice(0, 40) })} />
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={\`Suggested types for \${a.nombre}\`}>
              {TIPOS_RX.map((t) => {
                const elegido = a.clase.trim().toLowerCase() === t.toLowerCase()
                return <button key={t} type="button" aria-pressed={elegido} onClick={() => actualizar(a.id, { clase: elegido ? '' : t })} className={cn(CHIP_OPCION, elegido ? SELECCIONADO : CHIP_OPCION_LIBRE)}>{t}</button>
              })}
            </div>
          </div>
          </div>
        ))}
      </div>

      {/* En el frame Cancel y Save ocupan media pantalla cada uno; se mantienen juntos y al pie, como en el resto del
          sistema. Save pide al menos una imagen lista (CON-1657) y espera a las que se están leyendo. */}
      {intentado && !listos.length && !subiendo && <Alert tone="danger" title="Uncompleted fields">Add at least one image to save the exam.</Alert>}
      <div className="flex flex-nowrap items-center justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        {/* Sólo espera mientras se leen las imágenes; sin ninguna, avisa (figma/README.md, "Botón Save e íconos", 2026-12-03). */}
        <button
          disabled={subiendo}
          onClick={() => {
            if (!listos.length) return setIntentado(true)
            onSave(listos.map((a) => ({ nombre: a.nombre, bytes: a.bytes, tipo: a.tipo, src: a.src!, clase: a.clase.trim() || undefined })))
            aviso.ok('Success: The exam has been successfully saved.')
          }}
          className={buttonClasses()}
        >
          Save
        </button>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};