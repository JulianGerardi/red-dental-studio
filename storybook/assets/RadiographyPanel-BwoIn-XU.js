import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { BotonVoz } from '@/components/clinical/voz/BotonVoz'
import { useMemo, useState } from 'react'
import { CircleCheck, Images, Plus, Search, Stethoscope } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { SearchInput } from '@/components/ui/search-input'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { ESTUDIOS_RX, type EstudioRx, type PlacaRx } from '@/data/clinical-mode'
import { RadiographyViewer, Placa, PLACAS_SUBIDAS, RotuloPlaca } from '@/components/clinical/RadiographyViewer'
import { RadiographyUpload, type ArchivoSubido } from '@/components/clinical/RadiographyUpload'
import { ExamLayout, HOY, useFindingsPaciente } from '@/components/clinical/ExamLayout'
import type { ExamReview } from '@/components/clinical/dental/ReviewList'
import { MotivoSinEncuentro, useConEncuentro } from '@/components/clinical/AvisoEncuentro'

/* Radiographic (CON-1659): la grilla de estudios del paciente, del más nuevo al más viejo. Cada card es un estudio con
   sus placas; al abrirla, el visor va en un drawer encima de la grilla. Ver clinical-mode.md (2026-11-30). */

const iniciales = (nombre: string) => nombre.split(' ').map((p) => p[0]).join('').slice(0, 2)

/* Un estudio ya revisado, para que la grilla muestre los dos estados. */
const REVIEWS_INICIALES: Record<string, ExamReview[]> = {
  rx3: [{ id: 'R-rx3', date: '12/06/2025', provider: 'Emily Chen', note: 'Bone levels checked on the four images. Tooth 12 treated, nothing else to follow up.' }],
}

export function EstudioCard({ estudio, hallazgos, revisado, onAbrir }: {
  estudio: EstudioRx
  hallazgos: number
  revisado: boolean
  onAbrir: () => void
}) {
  const [primero, ...resto] = estudio.profesionales
  const imagenes = estudio.placas.length
  return (
    <button
      type="button" onClick={onAbrir}
      aria-label={\`Open radiographic exam from \${estudio.fecha}, \${imagenes} image\${imagenes === 1 ? '' : 's'}\`}
      className={cn(TARJETA_PANEL, 'group focus-visible:outline-dash-blue flex flex-col gap-2 p-2 text-left transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2')}
    >
      <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-md bg-black">
        <Placa id={estudio.placas[0]?.id ?? estudio.id} chica />
        <span className="absolute right-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white">{estudio.fecha}</span>
        {estudio.placas[0]?.clase && <RotuloPlaca className="absolute bottom-2 left-2 max-w-[55%]">{estudio.placas[0].clase}</RotuloPlaca>}
        {imagenes > 1 && (
          <span className="absolute top-2 right-2 flex items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white">
            <Images className="size-3" /> {imagenes}
          </span>
        )}
      </span>
      <span className="flex items-center gap-2 px-1">
        <span className="flex shrink-0 -space-x-1">
          {estudio.profesionales.slice(0, 2).map((p) => <Avatar key={p} initials={iniciales(p)} size={24} className="ring-2 ring-surface" />)}
        </span>
        <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink">
          {primero}{resto.length > 0 && <span className="text-ink-muted"> +{resto.length}</span>}
        </span>
      </span>
      <span className="flex items-center gap-3 px-1 pb-1 text-[11px] text-ink-muted">
        <span className="flex items-center gap-1"><Stethoscope className="size-3.5" /> {hallazgos} finding{hallazgos === 1 ? '' : 's'}</span>
        {revisado && <span className="text-dash-ok-fg flex items-center gap-1 font-medium"><CircleCheck className="size-3.5" /> Reviewed</span>}
      </span>
    </button>
  )
}

export function RadiographyPanel() {
  const { findings } = useFindingsPaciente()
  const [q, setQ] = useState('')
  /* La subida: 'nuevo' crea un estudio (Add Exam); con el id de un estudio, le suma placas (el + del visor), CON-1658. */
  const [subiendo, setSubiendo] = useState<'nuevo' | string | null>(null)
  const [estudios, setEstudios] = useState<EstudioRx[]>(ESTUDIOS_RX)
  const [abierto, setAbierto] = useState<string | null>(null)
  const [reviews, setReviews] = useState(REVIEWS_INICIALES)
  const conEncuentro = useConEncuentro()

  const filas = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t ? estudios.filter((e) => \`\${e.fecha} \${e.profesionales.join(' ')}\`.toLowerCase().includes(t)) : estudios
  }, [q, estudios])
  const conteo = (id: string) => findings.filter((f) => f.radiografia?.estudio === id).length

  const estudio = estudios.find((e) => e.id === abierto)

  /* CON-1659: el estudio lista a los providers que colaboraron; quien suma algo pasa a figurar. */
  const colaborar = (id: string) => setEstudios((es) => es.map((e) => (e.id === id && !e.profesionales.includes('Elena Martinez') ? { ...e, profesionales: [...e.profesionales, 'Elena Martinez'] } : e)))

  function guardar(archivos: ArchivoSubido[]) {
    const destino = subiendo === 'nuevo' ? \`rx-\${Date.now()}\` : subiendo!
    const placas: PlacaRx[] = archivos.map((a, i) => {
      const id = \`\${destino}-u\${Date.now()}-\${i}\`
      PLACAS_SUBIDAS.set(id, { src: a.src, tipo: a.tipo })
      return { id, src: a.src, tipo: a.tipo, nombre: a.nombre, bytes: a.bytes, clase: a.clase }
    })
    /* Un estudio nuevo entra primero (el más reciente) y con el profesional de la sesión; al sumar, vuelve al visor. */
    setEstudios((es) => subiendo === 'nuevo'
      ? [{ id: destino, fecha: HOY, profesionales: ['Elena Martinez'], placas }, ...es]
      : es.map((e) => (e.id === destino ? { ...e, placas: [...e.placas, ...placas], profesionales: e.profesionales.includes('Elena Martinez') ? e.profesionales : [...e.profesionales, 'Elena Martinez'] } : e)))
    setSubiendo(null)
    setAbierto(subiendo === 'nuevo' ? null : destino)
  }

  if (subiendo) {
    const existentes = estudios.find((e) => e.id === subiendo)?.placas.flatMap((p) => (p.nombre && p.bytes ? [{ nombre: p.nombre, bytes: p.bytes }] : [])) ?? []
    return <ExamLayout findings={false}><RadiographyUpload existentes={existentes} onCancel={() => setSubiendo(null)} onSave={guardar} /></ExamLayout>
  }

  if (estudio) {
    return (
      <RadiographyViewer
        estudios={estudios} estudio={estudio} onCambiarEstudio={setAbierto} onVolver={() => setAbierto(null)}
        onAgregarImagenes={() => { setSubiendo(estudio.id); setAbierto(null) }}
        onColaborar={() => colaborar(estudio.id)}
        onBorrarPlaca={(placa) => {
          const quedan = estudio.placas.filter((p) => p.id !== placa)
          /* Sin placas no queda estudio: se va de la grilla y se vuelve a ella, como red.dev. */
          setEstudios((es) => (quedan.length ? es.map((e) => (e.id === estudio.id ? { ...e, placas: quedan } : e)) : es.filter((e) => e.id !== estudio.id)))
          if (!quedan.length) setAbierto(null)
        }}
        reviews={reviews[estudio.id] ?? []}
        onReview={(nota) => setReviews((r) => ({
          ...r, [estudio.id]: [{ id: \`R-\${Date.now()}\`, date: HOY, provider: 'Elena Martinez', note: nota }, ...(r[estudio.id] ?? [])],
        }))}
      />
    )
  }

  /* El buscador y Add Exam van en la fila de las acciones del examen (ExamLayout). */
  const acciones = (
    <>
      <SearchInput className="w-full max-sm:min-w-0 max-sm:flex-1 sm:w-[260px]" value={q} onChange={setQ} placeholder="Search by date or provider" aria-label="Search exams" clearable />
      <BotonVoz examen="Radiographic" />
      <MotivoSinEncuentro activo={!conEncuentro}>
        <Button variant="secondary" size="md" disabled={!conEncuentro} onClick={() => setSubiendo('nuevo')}><Plus /> Add Exam</Button>
      </MotivoSinEncuentro>
    </>
  )

  return (
    <ExamLayout findings={false} extra={acciones}>
      {!estudios.length ? (
        /* Sin estudios, el vacío de red.dev. */
        <div className={TARJETA_PANEL}>
          <EmptyState icon={Images} title="There are no results for this exam" className="py-14" />
        </div>
      ) : filas.length === 0 ? (
        <div className={TARJETA_PANEL}>
          <EmptyState icon={Search} title="No exams found" detail={\`Nothing matches "\${q}". Try another date or provider.\`} className="py-14" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filas.map((e) => (
            <EstudioCard key={e.id} estudio={e} hallazgos={conteo(e.id)} revisado={!!reviews[e.id]?.length} onAbrir={() => setAbierto(e.id)} />
          ))}
        </div>
      )}

    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};