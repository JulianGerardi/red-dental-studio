import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ImportCsv, type ColumnaGrilla, type ConfigCsv } from '@/components/import/ImportCsv'
import type { Valores } from '@/lib/importarCsv'
import { useMedia } from '@/lib/media'
import { PROCEDIMIENTOS_INACTIVOS, descripcionDe, dinero } from '@/data/finanzas'

/* Import fees (CON-3935): los importes y la marca No Write Off de un CSV, al formulario de un fee schedule. Compara contra lo
   que ya está en el formulario, no contra la versión activa. Ver settings-billing.md, 2026-12-30. */

export type FeeImportado = { code: string; fee: number; sinRebaja: boolean }

/* Los mensajes de CON-3935, tal cual. Uno por valor: el más específico. */
function errorDeFee(fee: string): string | undefined {
  if (!fee) return 'Fee amount is required.'
  if (/^-\\s*[$€£¥]?\\s*[\\d.,]+$/.test(fee)) return 'Enter a fee amount of 0 or more.'
  if (/\\d/.test(fee) && /^[\\d.,\\s'$€£¥]+$/.test(fee) && /[,\\s'$€£¥]/.test(fee)) return 'Use a period as the decimal separator, without currency symbols or thousands separators. Example: 1250.00.'
  if (!/^(\\d+\\.?\\d*|\\.\\d+)$/.test(fee)) return 'Enter a valid fee amount, such as 35.00.'
  if (/\\.\\d{3,}$/.test(fee)) return 'Enter a fee amount with no more than two decimal places.'
}
function errorDeCodigo(codigo: string): string | undefined {
  if (!codigo) return 'Procedure code is required.'
  if (PROCEDIMIENTOS_INACTIVOS[codigo]) return 'Procedure code is inactive in the procedure catalog.'
  if (!descripcionDe(codigo)) return 'Procedure code was not found in the procedure catalog.'
}
const marcaDe = (v: string) => (/^true$/i.test(v) ? true : /^false$/i.test(v) ? false : null)
const comoTexto = (marca: boolean) => (marca ? 'True' : 'False')
const nombreDe = (codigo: string) => descripcionDe(codigo) || PROCEDIMIENTOS_INACTIVOS[codigo] || '—'

const COLUMNAS = [
  { clave: 'codigo', encabezado: 'Procedure Code', obligatoria: true, regla: 'Exists in the catalog. Not case-sensitive. Not repeated.', ejemplo: 'D0120' },
  { clave: 'fee', encabezado: 'Fee', obligatoria: true, regla: '0 or more, period as decimal, up to 2 decimals, no symbols.', ejemplo: '85.00' },
  { clave: 'marca', encabezado: 'No Write Off', obligatoria: false, regla: 'True or False.', ejemplo: 'False' },
]

export function ImportFees({ fees, sinRebaja, encabezado, onAplicar, onClose }: {
  /** Lo que hay en el formulario al abrir. */
  fees: Record<string, number | null>
  sinRebaja: string[]
  encabezado?: ReactNode
  onAplicar: (filas: FeeImportado[]) => void
  onClose: () => void
}) {
  /* Sin backend, la validación tarda según las filas. \`?import=fail\` hace fallar la primera, para ver el reintento. */
  const [params, setParams] = useSearchParams()
  const enviar = (filas: unknown[]) => new Promise<void>((ok, mal) => {
    window.setTimeout(() => {
      if (params.get('import') !== 'fail') return ok()
      setParams((p) => { p.delete('import'); return p }, { replace: true })
      mal(new Error('import'))
    }, 120 + filas.length * 0.7)
  })

  /* Tablet: el nombre va debajo del código, para que la tabla entre sin deslizarla. */
  const tablet = useMedia('(min-width: 768px) and (max-width: 1023px)')

  /* Con ancho entran las nueve columnas de la historia; si no, lo de antes va debajo de cada valor. */
  const ancha = useMedia('(min-width: 1280px)')

  const config = useMemo((): ConfigCsv => {
    const antes = (codigo: string) => fees[codigo] ?? null
    const marcada = (codigo: string) => sinRebaja.includes(codigo)
    const feeAntes = (v: Valores) => { const a = antes(v.codigo!); return a === null ? '—' : dinero(a) }
    const marcaAntes = (v: Valores) => (antes(v.codigo!) === null ? '—' : comoTexto(marcada(v.codigo!)))
    const aparte = (columna: ColumnaGrilla) => (ancha ? [columna] : [])
    return {
      titulo: 'Import fees',
      ayuda: 'Upload a CSV file with the columns “Procedure Code”, “Fee” and “No Write Off” (optional, true/false). Download the template to use the required format.',
      plantilla: 'fees-template.csv',
      columnas: COLUMNAS,
      unica: { clave: 'codigo', texto: 'Duplicate procedure code. Include only one row per procedure.' },
      normalizar: (v) => ({ ...v, codigo: (v.codigo ?? '').toUpperCase() }),
      validar: (v) => {
        const errores = { codigo: errorDeCodigo(v.codigo!), fee: errorDeFee(v.fee!), marca: v.marca && marcaDe(v.marca) === null ? 'Invalid No Write Off value. Use True or False.' : undefined }
        return Object.entries(errores).flatMap(([clave, texto]) => (texto ? [{ clave, texto }] : []))
      },
      grilla: [
        { key: 'codigo', header: 'Procedure Code', campo: 'codigo', cell: (v) => v.codigo || '—', debajo: tablet ? (v) => nombreDe(v.codigo!) : undefined },
        ...(tablet ? [] : [{ key: 'procedimiento', header: 'Procedure', larga: true, cell: (v: Valores) => nombreDe(v.codigo!) }]),
        ...aparte({ key: 'feeAntes', header: 'Fee before import', numero: true, align: 'right', cell: feeAntes }),
        {
          key: 'fee', header: 'Imported fee', campo: 'fee', numero: true, align: 'right', cell: (v) => dinero(Number(v.fee)),
          debajo: ancha ? undefined : (v) => \`Before: \${feeAntes(v)}\`,
        },
        ...aparte({ key: 'marcaAntes', header: 'No Write Off before import', cell: marcaAntes }),
        {
          key: 'marca', header: 'Imported No Write Off', campo: 'marca', cell: (v) => (v.marca ? comoTexto(!!marcaDe(v.marca)) : '—'),
          debajo: ancha ? undefined : (v) => \`Before: \${marcaAntes(v)}\`,
        },
      ],
      resultado: (v) => {
        const [fee, marca] = [antes(v.codigo!), marcaDe(v.marca!)]
        if (fee === null) return 'New'
        return fee !== Number(v.fee) || (marca !== null && marca !== marcada(v.codigo!)) ? 'Changed' : 'Unchanged'
      },
      totales: {
        New: { label: 'New fees', info: 'Procedures without a fee in this form. The file adds one.' },
        Changed: { label: 'Changed fees', info: 'Procedures whose fee or No Write Off is different in the file.' },
        Unchanged: { label: 'Unchanged fees', info: 'Procedures with the same values in the file and in this form.' },
      },
      aplicar: 'Apply to form',
      sinCambios: 'The file has no new or changed fees to apply.',
    }
  }, [fees, sinRebaja, tablet, ancha])

  return (
    <ImportCsv
      config={config} encabezado={encabezado} enviar={enviar} onClose={onClose}
      onAplicar={(filas) => onAplicar(filas.map((v) => ({
        code: v.codigo!, fee: Number(v.fee),
        /* Vacío: conserva la marca de un procedimiento con fee; en uno nuevo queda en False. */
        sinRebaja: marcaDe(v.marca!) ?? (fees[v.codigo!] != null && sinRebaja.includes(v.codigo!)),
      })))}
    />
  )
}
`})))()}export{n,i as r,r as t};