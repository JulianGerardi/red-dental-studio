import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { CircleAlert, CirclePlus, Equal, FileText, ListChecks, LoaderCircle, Replace, Trash2 } from 'lucide-react'
import { control } from '@/components/patients/form'
import { peso } from '@/components/clinical/RadiographyUpload'
import { PieEditor, TARJETA_EDITOR } from '@/components/settings/ListaEditor'
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader'
import { Alert } from '@/components/ui/alert'
import { Button, buttonClasses } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTable, type DataTableColumn } from '@/components/ui/data-table'
import { DrawerSection } from '@/components/ui/drawer'
import { Pill, type PillTone } from '@/components/ui/pill'
import { RowActionsItems } from '@/components/ui/row-actions-menu'
import { StatCard } from '@/components/ui/stat-card'
import { ICONO_TACHO, TABLA_MARCO, TABLA_MINI_ENCABEZADO, TABLA_MINI_FILA } from '@/lib/estilos'
import {
  FALLA_APLICAR, FALLA_VALIDAR, SIN_ARCHIVO, SIN_FILAS, abrirCsv, bajarPlantilla, filasConError, normalizar, validarFilas,
  type FilaCsv, type ReglasCsv, type Valores,
} from '@/lib/importarCsv'
import { useAvisoSalida } from '@/lib/useAvisoSalida'
import { cn } from '@/lib/utils'

/* Importar un CSV en una pantalla, sin drawer ni pasos (CON-4325; Julián, 2026-12-30): el archivo se lee al elegirlo y la
   revisión aparece debajo, para corregir o quitar las filas que fallan. No guarda: entrega las filas a la pantalla que lo
   abrió. Cada importación define lo suyo en ConfigCsv (la primera, finance/ImportFees). Ver settings-billing.md, 2026-12-30. */

export type ResultadoFila = 'New' | 'Changed' | 'Unchanged'
type Resultado = ResultadoFila | 'Error'
const TONO: Record<Resultado, PillTone> = { New: 'success', Changed: 'info', Unchanged: 'neutral', Error: 'danger' }

export type ColumnaGrilla = {
  key: string
  header: string
  align?: 'left' | 'right'
  /** La columna del archivo que se corrige en esta celda. */
  campo?: string
  numero?: boolean
  /** Celular: a todo el ancho de la card. */
  larga?: boolean
  cell: (v: Valores) => ReactNode
  /** El renglón de abajo: lo que hay antes de importar o, en tablet, el nombre del procedimiento. */
  debajo?: (v: Valores) => ReactNode
}

export type ConfigCsv = ReglasCsv & {
  titulo: string
  ayuda: string
  /** El nombre con que se baja la plantilla. */
  plantilla: string
  grilla: ColumnaGrilla[]
  /** Qué pasa con una fila sin errores al aplicar. */
  resultado: (v: Valores) => ResultadoFila
  /** El rótulo y el ⓘ de cada total. */
  totales: Record<ResultadoFila, { label: string; info: string }>
  aplicar: string
  /** Por qué no se puede aplicar un archivo que no cambia nada. */
  sinCambios: string
}

/** Una fila que tuvo un error se sigue pudiendo corregir hasta aplicar, aunque ya esté bien. */
type Fila = FilaCsv & { corregible?: boolean }

const enNumero = (n: number) => n.toLocaleString('en-US')

/* El campo de una celda: el mensaje va en Result, así que acá sólo se marca en rojo el que falla. */
function CampoCelda({ numero, error, ...props }: { numero?: boolean; error: boolean } & React.ComponentProps<'input'>) {
  return (
    <input
      data-slot="campo-celda" aria-invalid={error || undefined} inputMode={numero ? 'decimal' : undefined} autoComplete="off"
      className={cn(control(error ? 'error' : undefined), 'h-8 w-[92px] px-2.5 tabular-nums pointer-coarse:h-9', numero && 'text-right')}
      {...props}
    />
  )
}

export function ImportCsv({ config, encabezado, enviar, onAplicar, onClose }: {
  config: ConfigCsv
  /** Sobre qué se importa: el nombre del fee schedule. */
  encabezado?: ReactNode
  /** La validación del servidor, una sola llamada con todas las filas; si falla, se puede reintentar. */
  enviar: (filas: Valores[]) => Promise<unknown>
  onAplicar: (filas: Valores[]) => void
  onClose: () => void
}) {
  const [archivo, setArchivo] = useState<{ nombre: string; bytes: number; filas: FilaCsv[] } | null>(null)
  const [rechazo, setRechazo] = useState<{ nombre: string; motivo: string } | null>(null)
  /* Las que se revisan, con lo corregido. */
  const [filas, setFilas] = useState<Fila[] | null>(null)
  /* Las filas con error al tildar el filtro: una que se corrige no desaparece mientras se escribe. */
  const [soloErrores, setSoloErrores] = useState<number[] | null>(null)
  const [estado, setEstado] = useState<'libre' | 'ocupado' | 'lento'>('libre')
  const [falla, setFalla] = useState<string | null>(null)
  /* Apply sin archivo no se apaga: dice qué falta. */
  const [falta, setFalta] = useState(false)
  const [sobre, setSobre] = useState(false)
  const id = useId()
  const abierto = useRef(true)
  useEffect(() => { abierto.current = true; return () => { abierto.current = false } }, [])
  const ocupado = estado !== 'libre'
  /* Irse por el menú con filas en revisión pregunta antes. */
  const salida = useAvisoSalida(!!filas)
  /* Se abre desde arriba, con el foco en la pantalla. */
  const pantalla = useRef<HTMLElement>(null)
  useEffect(() => { window.scrollTo({ top: 0 }); pantalla.current?.focus({ preventScroll: true }) }, [])

  const errores = useMemo(() => validarFilas(filas ?? [], config), [filas, config])
  const deFila = (f: FilaCsv) => errores.get(f.n) ?? []
  const resultadoDe = (f: FilaCsv): Resultado => (deFila(f).length ? 'Error' : config.resultado(normalizar(f.valores, config)))
  const cuenta: Record<Resultado, number> = { New: 0, Changed: 0, Unchanged: 0, Error: 0 }
  for (const f of filas ?? []) cuenta[resultadoDe(f)]++

  /* Los botones se apagan enseguida; el aviso de carga aparece recién a los 300 ms, para que no parpadee. */
  const enServidor = async (f: FilaCsv[], siFalla: string, seguir: () => void) => {
    setEstado('ocupado'); setFalla(null)
    const reloj = window.setTimeout(() => setEstado('lento'), 300)
    try { await enviar(f.map((x) => normalizar(x.valores, config))); if (abierto.current) seguir() }
    catch { setFalla(siFalla) }
    finally { window.clearTimeout(reloj); setEstado('libre') }
  }

  const marcar = (f: Fila[]) => { const e = validarFilas(f, config); return f.map((x) => (x.corregible || !e.get(x.n)?.length ? x : { ...x, corregible: true })) }
  const cambiar = (n: number, clave: string, valor: string) =>
    setFilas((p) => marcar((p ?? []).map((f) => (f.n === n ? { ...f, malArmada: false, valores: { ...f.valores, [clave]: valor } } : f))))
  const quitar = (n: number) => setFilas((p) => marcar((p ?? []).filter((f) => f.n !== n)))

  const revisar = (f: FilaCsv[]) => enServidor(f, FALLA_VALIDAR, () => setFilas(marcar(f)))
  const quitarArchivo = () => { setArchivo(null); setFilas(null); setSoloErrores(null); setFalla(null) }
  const elegir = async (file?: File) => {
    if (!file || ocupado) return
    const r = await abrirCsv(file, config.columnas)
    quitarArchivo(); setFalta(false)
    if ('error' in r) { setRechazo({ nombre: file.name, motivo: r.error }); return }
    setRechazo(null); setArchivo({ nombre: file.name, bytes: file.size, filas: r.filas })
    void revisar(r.filas)
  }
  const aplicar = () => { if (!archivo) setFalta(!rechazo); else if (filas) void enServidor(filas, FALLA_APLICAR, () => { onAplicar(filas.map((f) => normalizar(f.valores, config))); onClose() }) }

  const noSePuede = !filas ? undefined : !filas.length ? SIN_FILAS : cuenta.Error ? filasConError(cuenta.Error) : !cuenta.New && !cuenta.Changed ? config.sinCambios : undefined
  const visibles = (filas ?? []).filter((f) => !soloErrores || soloErrores.includes(f.n) || deFila(f).length > 0)

  const conDebajo = config.grilla.some((c) => c.debajo)
  const columnas: DataTableColumn<Fila>[] = [
    { key: 'fila', header: 'Row', width: 36, cell: (f) => <span className="tabular-nums">{f.n}</span> },
    ...config.grilla.map((c): DataTableColumn<Fila> => ({
      key: c.key, header: c.header, align: c.align, larga: c.larga, width: c.campo ? 92 : undefined, primary: c.key === config.grilla[0]?.key, locked: !!c.campo,
      cell: (f) => {
        const { campo } = c
        const v = normalizar(f.valores, config)
        const mal = !!campo && (deFila(f).some((e) => e.clave === campo) || (!!f.malArmada && !v[campo] && config.columnas.some((x) => x.clave === campo && x.obligatoria)))
        return (
          <span className={cn('flex min-w-0 flex-col gap-0.5', c.align === 'right' && 'md:items-end')}>
            {campo && f.corregible ? (
              <CampoCelda
                aria-label={\`Row \${f.n}, \${c.header}\`} numero={c.numero} error={mal} aria-describedby={deFila(f).length ? \`\${id}-\${f.n}\` : undefined}
                value={f.valores[campo] ?? ''} disabled={ocupado} onChange={(e) => cambiar(f.n, campo, e.target.value)}
              />
            ) : <span className={cn(c.numero && 'tabular-nums')}>{c.cell(v)}</span>}
            {/* Sin renglón de abajo se reserva igual, así los campos de una fila quedan a la misma altura. */}
            {c.debajo ? <span className="max-w-[170px] text-[11px] leading-4 text-ink-muted tabular-nums">{c.debajo(v)}</span> : campo && conDebajo && <span aria-hidden className="h-4 max-md:hidden" />}
          </span>
        )
      },
    })),
    {
      key: 'resultado', header: 'Result', width: 184, larga: true, locked: true,
      cell: (f) => {
        const r = resultadoDe(f)
        return (
          <span className="flex max-w-[230px] flex-col items-start gap-1">
            <Pill tone={TONO[r]}>{r}</Pill>
            {/* Un renglón por error, sin viñeta (Abril, 2026-12-29). */}
            {r === 'Error' && <span id={\`\${id}-\${f.n}\`} className="flex flex-col gap-0.5 text-[12px] leading-[1.4] text-dash-bad-fg">{deFila(f).map((e) => <span key={e.texto}>{e.texto}</span>)}</span>}
          </span>
        )
      },
    },
  ]

  const total = (label: string, valor: number, icon: typeof Equal, info: string) => <StatCard interna enFila icon={icon} label={label} value={enNumero(valor)} info={info} />

  const selector = (texto: string) => (
    <label className={cn(buttonClasses({ variant: 'secondary' }), 'shrink-0 cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-dash-blue', ocupado && 'pointer-events-none opacity-40', archivo && 'max-sm:order-last max-sm:w-full')}>
      {texto}
      <input type="file" accept=".csv,text/csv" className="sr-only" disabled={ocupado} onChange={(e) => { void elegir(e.target.files?.[0]); e.target.value = '' }} />
    </label>
  )

  return (
    <section ref={pantalla} tabIndex={-1} aria-label={config.titulo} data-pantalla className="outline-none">
      <SettingsPageHeader titulo={config.titulo} />
      <div className={cn(TARJETA_EDITOR, 'mt-5 gap-6')}>
        {encabezado}
        {falta && <Alert tone="danger" title={SIN_ARCHIVO} />}

        {!archivo ? (
          <>
            <DrawerSection title="File">
              <div
                onDragOver={(e) => { e.preventDefault(); setSobre(true) }}
                onDragLeave={() => setSobre(false)}
                onDrop={(e) => { e.preventDefault(); setSobre(false); void elegir(e.dataTransfer.files[0]) }}
                className={cn('flex flex-col items-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors', sobre ? 'border-dash-blue bg-dash-count-bg' : 'border-line-strong bg-surface')}
              >
                <FileText className="size-10 text-ink" strokeWidth={1.5} aria-hidden />
                <span>
                  <span className="block text-[14px] font-bold text-ink">Drag and drop your file</span>
                  <span className="block text-[13px] text-ink-muted">CSV format, under 1 MB and up to 2,000 rows</span>
                </span>
                {selector('Select file')}
              </div>
              {rechazo && <Alert tone="danger" title={rechazo.motivo}>{rechazo.nombre}</Alert>}
            </DrawerSection>

            <DrawerSection title="Format" description={config.ayuda}>
              <div role="table" aria-label="Columns of the file" className={TABLA_MARCO}>
                <div role="row" className={cn(TABLA_MINI_ENCABEZADO, 'rounded-t-[7px]')}>
                  <span role="columnheader" className="w-[100px] shrink-0">Column</span><span role="columnheader" className="w-14 shrink-0">Required</span><span role="columnheader" className="flex-1">Rule</span>
                </div>
                {config.columnas.map((c) => (
                  <div key={c.clave} role="row" className={TABLA_MINI_FILA}>
                    <span role="cell" className="w-[100px] shrink-0">{c.encabezado}</span><span role="cell" className="w-14 shrink-0">{c.obligatoria ? 'Yes' : 'No'}</span><span role="cell" className="min-w-0 flex-1">{c.regla}</span>
                  </div>
                ))}
              </div>
            </DrawerSection>
            <DrawerSection title="Example">
              <div role="table" aria-label="Example" className={TABLA_MARCO}>
                <div role="row" className={cn(TABLA_MINI_ENCABEZADO, 'rounded-t-[7px]')}>{config.columnas.map((c) => <span key={c.clave} role="columnheader" className="flex-1">{c.encabezado}</span>)}</div>
                <div role="row" className={TABLA_MINI_FILA}>{config.columnas.map((c) => <span key={c.clave} role="cell" className="flex-1 tabular-nums">{c.ejemplo}</span>)}</div>
              </div>
              <Button variant="secondary" className="self-start" onClick={() => bajarPlantilla(config.plantilla, config.columnas)}>Download template</Button>
            </DrawerSection>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface p-3">
            <FileText className="size-6 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-bold text-ink" title={archivo.nombre}>{archivo.nombre}</span>
              <span role="status" className="flex flex-wrap items-center gap-x-2 text-[12px] text-ink-muted">
                {estado === 'lento'
                  ? <><LoaderCircle className="size-3.5 animate-spin text-dash-blue" aria-hidden /> Validating {enNumero(archivo.filas.length)} rows…</>
                  : <>{peso(archivo.bytes)} <span className="text-line-strong">|</span> {enNumero(archivo.filas.length)} {archivo.filas.length === 1 ? 'row' : 'rows'}</>}
              </span>
            </span>
            {selector('Select another file')}
            <button type="button" aria-label={\`Remove \${archivo.nombre}\`} disabled={ocupado} onClick={quitarArchivo} className={cn(ICONO_TACHO, 'disabled:opacity-40')}>
              <Trash2 className="size-4" />
            </button>
          </div>
        )}

        {falla && <Alert tone="danger" title={falla} action={archivo && !filas && <Button variant="secondary" onClick={() => void revisar(archivo.filas)}>Try again</Button>} />}

        {filas && (
          <>
            <div className="grid gap-3 max-sm:gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {total('Rows processed', filas.length, ListChecks, 'Rows of the file with data, without the ones you removed.')}
              {total(config.totales.New.label, cuenta.New, CirclePlus, config.totales.New.info)}
              {total(config.totales.Changed.label, cuenta.Changed, Replace, config.totales.Changed.info)}
              {total(config.totales.Unchanged.label, cuenta.Unchanged, Equal, config.totales.Unchanged.info)}
              {total('Rows with errors', cuenta.Error, CircleAlert, 'Rows to correct or remove before you continue.')}
            </div>
            {!falla && noSePuede && <Alert tone={cuenta.Error ? 'danger' : 'info'} title={noSePuede} />}
            <DataTable
              columns={columnas} rows={visibles} rowKey={(f) => String(f.n)} rowLabel={(f) => \`row \${f.n}\`} disabled={ocupado}
              actions={(
                <label className="flex cursor-pointer items-center gap-2 text-[13px] text-ink">
                  <Checkbox on={!!soloErrores} label="Show only rows with errors" disabled={!soloErrores && !cuenta.Error} onChange={(si) => setSoloErrores(si ? filas.filter((f) => deFila(f).length).map((f) => f.n) : null)} />
                  Show only rows with errors
                </label>
              )}
              rowActions={(f) => <RowActionsItems items={[{ label: 'Remove row', icon: Trash2, onSelect: () => quitar(f.n) }]} />}
              empty={filas.length ? { title: 'No rows with errors' } : { title: SIN_FILAS }}
            />
          </>
        )}

        <PieEditor onCancelar={onClose} onGuardar={aplicar} etiquetaGuardar={config.aplicar} motivo={noSePuede} ocupado={ocupado} />
      </div>
      {salida.dialogo}
    </section>
  )
}
`})))()}export{n,i as r,r as t};