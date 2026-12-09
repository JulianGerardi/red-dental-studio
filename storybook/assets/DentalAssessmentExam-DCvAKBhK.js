import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { LIENZO_CHART, TARJETA_PANEL } from '@/lib/estilos'
import { OdontogramEmbed } from '@/components/clinical/OdontogramEmbed'
import { ExamLayout } from './ExamLayout'
import { BotoneraDientes } from './dental/BotoneraDientes'
import { CONDICIONES } from './dental/condiciones'
import { leerArea, limpiarArea, textoArea, useAreaElegida } from './dental/seleccionChart'
import { medirDental } from './dental/altoExamen'

/* Dental assessment como red.dev: la botonera de selección, el Dental chart de la librería (sin el sondaje, que es el examen
   Periodontal) y lo elegido como Selected area de los drawers. Ver design-reference/figma/modulos/clinical-mode.md. */
export function DentalAssessmentExam() {
  /* El lienzo del chart: la botonera de selección busca ahí las piezas de la librería. */
  const [lienzo, setLienzo] = useState<HTMLDivElement | null>(null)

  /* Su alto es la medida de Periodontal. */
  useEffect(() => {
    if (!lienzo) return
    const ro = new ResizeObserver(() => medirDental(lienzo.offsetWidth, lienzo.offsetHeight))
    ro.observe(lienzo)
    return () => ro.disconnect()
  }, [lienzo])

  const elegido = textoArea(useAreaElegida(lienzo))

  return (
    <ExamLayout examen="Dental assessment" findingsAlAlto seleccion={leerArea} elegido={elegido && { ...elegido, limpiar: limpiarArea }} condiciones={CONDICIONES['Dental assessment']}>
      <div ref={setLienzo} className={cn('relative flex h-full min-w-0 flex-col items-center gap-3 overflow-x-auto p-4', TARJETA_PANEL, LIENZO_CHART)} data-examen>
        <OdontogramEmbed vista="odontogram" controlesAbiertos={false} onCerrarControles={() => {}} accionesBarra={<BotoneraDientes raiz={lienzo} />} />
      </div>
    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};