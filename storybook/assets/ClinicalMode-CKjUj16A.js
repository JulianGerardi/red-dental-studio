import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Stethoscope } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { EmptyState } from '@/components/ui/empty-state'
import { OdontogramaOverview } from '@/components/clinical/OdontogramaOverview'
import { ClinicalTopBar, avisoEstado } from '@/components/clinical/ClinicalTopBar'
import { NOMBRE_ESTADO, useEstadoEncuentro } from '@/lib/encuentro'
import { ClinicalToolbar } from '@/components/clinical/ClinicalToolbar'
import { PeriodontalExam } from '@/components/clinical/PeriodontalExam'
import { DentalAssessmentExam } from '@/components/clinical/DentalAssessmentExam'
import { ExtraOralExam } from '@/components/clinical/ExtraOralExam'
import { CondicionesExam } from '@/components/clinical/CondicionesExam'
import { IntraOralExam } from '@/components/clinical/IntraOralExam'
import { TreatmentPlanList } from '@/components/clinical/TreatmentPlanList'
import { ProblemListFlotante } from '@/components/clinical/ProblemListFlotante'
import { NavegacionClinica, examenDePestana, type DestinoClinico } from '@/components/clinical/RecordDetail'
import { useMedia } from '@/lib/media'
import { useMenuAbajo, useTabletODedo } from '@/lib/flotantesTablet'
import { VitalsPanel } from '@/components/clinical/VitalsPanel'
import { RegistrosPanel } from '@/components/clinical/RegistrosPanel'
import { PatientSummaryPanel } from '@/components/clinical/PatientSummaryPanel'
import { registroDe, type TipoRegistro } from '@/components/clinical/registros'
import { RadiographyPanel } from '@/components/clinical/RadiographyPanel'
import { TreatmentPlanSection } from '@/components/clinical/TreatmentPlanSection'
import { TreatmentPanel } from '@/components/clinical/TreatmentPanel'
import { WorkflowsProvider } from '@/components/clinical/WorkflowsContext'
import { EntradaClinica } from '@/components/clinical/EntradaClinica'
import { ExamFindingsProvider, ExamLayout } from '@/components/clinical/ExamLayout'
import { EXAMENES, REGISTROS, type Pestana } from '@/data/clinical-mode'
import { PATIENTS } from '@/data/mock'
import { buscarTarea } from '@/components/dashboard/dashboard-data'
import { AbrirVoz } from '@/components/clinical/voz/BotonVoz'
import { ModoVoz } from '@/components/clinical/voz/ModoVoz'
import { VOZ_CON_ODONTOGRAMA, cual, examenDicho, limpiar, type ExamenVoz } from '@/components/clinical/voz/comandos'
import { aviso as avisoVoz, hecho } from '@/components/clinical/voz/modulos'
import { DockFlotantes } from '@/components/layout/DockFlotantes'
import { PestanaVoz } from '@/components/voz/PestanaVoz'
import { IR, useAsistenteVoz, useManejadorVoz } from '@/components/voz/contexto'

/* Clinical Mode — Figma 4235:135661 (barra, botonera y overview),
   4265:56662 (botonera de registros), 4106:205304 (Vitals),
   4070:148911 (Lab Order).

   Es un takeover: no usa el shell de la app —ni rail ni header—, porque la
   pantalla se ocupa entera con el paciente que se está atendiendo. La única
   salida es "Exit Clinical Mode".

   Desviación anotada: el frame pone en el centro un **render 3D** de la boca,
   que es una imagen. Acá va el odontograma de DentAssmt, de sólo lectura y con
   la última condición resaltada (2026-10-18). Ver modulos/clinical-mode.md. */

export default function ClinicalMode() {
  const { id } = useParams()
  const navegar = useNavigate()
  /* Desde el detalle de una fila del Ledger: ?case= abre ese caso en Treatment Plan y ?procedure= esa fila de Procedures
     en el Overview (ledger.md, 2026-10-14). */
  const [busqueda, setBusqueda] = useSearchParams()
  const casoPedido = busqueda.get('case') ?? undefined
  const procedimientoPedido = busqueda.get('procedure') ?? undefined
  /* ?consent= abre el consentimiento de ese procedimiento del caso, donde se firma (clinical-mode.md, 2026-11-02). */
  const consentimientoPedido = busqueda.get('consent') ?? undefined
  /* ?tab= y ?task=: Complete this Task de Pending Task abre la pestaña de su tipo y, en Lab Order, el detalle de la orden
     (dashboard.md, 2026-11-20); en Referral, el de la derivación (clinical-mode.md, 2026-11-25). */
  const tabPedida = ([...EXAMENES, ...REGISTROS] as readonly string[]).includes(busqueda.get('tab') ?? '') ? (busqueda.get('tab') as Pestana) : undefined
  /* La tarea puede ser un registro creado acá con New: no está entre las de ejemplo, pero sí en su tabla. */
  const tareaPedida = buscarTarea(busqueda.get('task') ?? '') ?? registroDe(busqueda.get('task') ?? undefined)
  const patient = PATIENTS.find((p) => p.id === id) ?? PATIENTS[0]
  /* La ficha de prueba (john-smith) no está en PATIENTS: su nombre es el de sus registros, no el del primero de la lista. */
  const nombrePaciente = PATIENTS.some((p) => p.id === id) ? \`\${patient.first} \${patient.last}\` : undefined
  /* Overwiev no es una pestaña más: es el estado inicial y el botón de la
     barra vuelve acá desde cualquier examen o registro. */
  const [enOverview, setEnOverview] = useState(!casoPedido && !tabPedida)
  const [pestana, setPestana] = useState<Pestana>(casoPedido ? 'Treatment plan' : tabPedida ?? 'Vitals')
  const [encuentro, setEncuentro] = useEstadoEncuentro()
  const [ampliado, setAmpliado] = useState(false)
  const angosto = useMedia('(max-width: 1279px)')
  /* El caso que se abrió desde una card del Overview; sin caso, Treatment Plan entra por Unassigned. */
  const [casoAbierto, setCasoAbierto] = useState<string | undefined>(casoPedido)
  /* Desde el Total amount de una card: el caso abre en Estimate details. */
  const [estimadoAbierto, setEstimadoAbierto] = useState(false)
  /* Desde la columna Consent de Procedures: el caso abre en el consentimiento de ese procedimiento. */
  const [consentimientoAbierto, setConsentimientoAbierto] = useState<string | undefined>(consentimientoPedido)
  /* Con Sign now de Procedures, el Start o Complete que espera las firmas. */
  const [accionPendiente, setAccionPendiente] = useState<'Start' | 'Complete' | undefined>()

  /* Modo voz para el TV (clinical-mode.md, 2026-12-12): lo abre el botón de cada examen o ?voice= con el examen. */
  const [voz, setVoz] = useState<ExamenVoz | null>(examenDicho(busqueda.get('voice')?.toLowerCase().replace(/-/g, ' ') ?? '') ?? null)

  const irA = (p: Pestana) => { setPestana(p); setEnOverview(false); setEstimadoAbierto(false); setConsentimientoAbierto(undefined); setAccionPendiente(undefined) }
  /* Los links del detalle de la Problem List: la pestaña y, para Treatment Plan, el caso. */
  const ir = ({ pestana: p, caso, consentimiento, accion }: DestinoClinico) => { if (caso) setCasoAbierto(caso); irA(p); setConsentimientoAbierto(consentimiento); setAccionPendiente(accion) }

  /* La voz de la app también cambia de pestaña y arranca el encuentro; el Voice mode del TV, con su propia escucha, la
     deja en espera mientras está abierto (clinical-mode.md, 2026-12-30, voz en Treatment). */
  const asistente = useAsistenteVoz()
  const ceder = asistente?.ceder
  useEffect(() => { ceder?.(!!voz); return () => ceder?.(false) }, [ceder, voz])
  /* Al bajar, la tira de exámenes queda fija arriba: la card se pega corrida lo que mide la cabecera. \`--tira-alto\` avisa
     a lo que también se pega o se trae a la vista (clinical-mode.md, 2026-12-31, menú de tablet). */
  const menuAbajo = useMenuAbajo(), tablet = useTabletODedo(), chico = useMedia('(max-width: 767px)')
  const cabecera = useRef<HTMLDivElement>(null), tira = useRef<HTMLDivElement>(null)
  const [altoCabecera, setAltoCabecera] = useState(0)
  const pegada = tablet || chico
  useLayoutEffect(() => {
    if (!pegada || !cabecera.current || !tira.current) return
    const raiz = document.documentElement
    const medir = () => { setAltoCabecera(cabecera.current?.offsetHeight ?? 0); raiz.style.setProperty('--tira-alto', \`\${tira.current?.offsetHeight ?? 0}px\`) }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(cabecera.current)
    ro.observe(tira.current)
    return () => { ro.disconnect(); raiz.style.removeProperty('--tira-alto') }
  }, [pegada])
  const pestanas = [...EXAMENES, ...REGISTROS] as readonly Pestana[]
  useManejadorVoz('clinical', 10, {
    sugerencias: ['Go to Treatment', 'Go to Vitals', 'Go to Treatment plan', 'Start encounter', 'Exit Clinical Mode'],
    frases: () => ['start encounter', 'go to overview', 'exit clinical mode', 'voice mode', ...pestanas.map((p) => \`go to \${limpiar(p)}\`)],
    orden: (f, aprox) => {
      if (f === 'start encounter' || f === 'resume encounter') {
        if (encuentro === 'enCurso') return avisoVoz('The encounter is already in progress.')
        if (encuentro !== 'sinEmpezar' && encuentro !== 'enPausa') return avisoVoz('There is no encounter to start for this patient.')
        setEncuentro('enCurso')
        return hecho(avisoEstado(NOMBRE_ESTADO.enCurso))
      }
      if (f === 'exit clinical mode') { navegar(\`/patients/\${id ?? patient.id}\`); return hecho('Clinical Mode closed') }
      if (f === 'voice mode') {
        const examen = enOverview ? undefined : examenDicho(limpiar(pestana))
        if (!examen) return avisoVoz('Voice mode is for Extraoral, Intraoral and Radiographic.')
        setVoz(examen)
        return hecho(\`\${examen} exam\`)
      }
      const a = f.match(IR)?.[1]
      if (!a) return null
      if (a === 'overview') { setEnOverview(true); return hecho('Overview') }
      const nombres = pestanas.map(limpiar), i = nombres.indexOf(aprox ? cual(a, nombres) ?? a : a)
      if (i < 0) return null
      irA(pestanas[i]!)
      return hecho(pestanas[i]!)
    },
  })

  const overview = (
    <div className="flex flex-col gap-4 lg:flex-row">
      {/* 360 y no 300: con 300 las tres cajas de datos del plan no entraban en
          una línea y "Total Procedures" se partía en dos. Medido: la etiqueta
          más larga pide 72px y con 360 la caja da 80. En desktop llega hasta
          el final de la tabla sin estirar la fila: el alto lo marca la columna
          de al lado (2026-10-18). */}
      {!ampliado && (
        <div className="relative shrink-0 max-lg:order-2 lg:w-[360px]">
          <TreatmentPlanList
            llena
            onAbrir={(id) => { setCasoAbierto(id); irA('Treatment plan') }}
            onEstimado={(id) => { setCasoAbierto(id); irA('Treatment plan'); setEstimadoAbierto(true) }}
          />
        </div>
      )}
      {/* Apilado (debajo de lg), View Problem List va primero, arriba de Treatment plan, como en los exámenes
          (clinical-mode.md, 2026-12-10). */}
      <div className="flex min-w-0 flex-1 flex-col gap-4 max-lg:contents">
        {/* La Problem List flota desde el mismo botón que en los exámenes: el Overview entra en la pantalla sin scroll
            (clinical-mode.md, 2026-10-29). */}
        <div className="max-lg:order-1"><ProblemListFlotante conTexto={angosto} procedimientoInicial={procedimientoPedido} /></div>
        <div className="flex min-w-0 flex-1 flex-col max-lg:order-3"><OdontogramaOverview ampliado={ampliado} onAmpliar={() => setAmpliado((v) => !v)} onDetalle={irA} /></div>
      </div>
    </div>
  )

  /* Todos los exámenes llevan las acciones y el panel de Findings (ExamLayout); Vitals sólo las acciones, y Radiography
     también, porque sus findings ya viven en el visor de cada placa. Los registros (Treatment Plan…) no. */
  const esExamen = (EXAMENES as readonly string[]).includes(pestana)
  const enConstruccion = (
    <div className={cn(TARJETA_PANEL, 'flex h-full flex-col')}>
      <EmptyState
        icon={Stethoscope}
        title={pestana}
        detail={\`This \${esExamen ? 'exam' : 'section'} is part of Clinical Mode and is being built from its own Figma board.\`}
        pill="Planned"
        className="py-16"
      />
    </div>
  )
  /* Lab order, Prescription y Referral comparten panel: tabla, ficha y acciones (clinical-mode.md, 2026-11-27). */
  const registroDePestana = ({ 'Lab order': 'Lab orders', Prescription: 'Prescriptions', Referral: 'Referrals' } as Partial<Record<Pestana, TipoRegistro>>)[pestana]
  const contenido = enOverview
    ? overview
    : pestana === 'Vitals'
      ? <VitalsPanel />
      : registroDePestana
        ? <RegistrosPanel key={registroDePestana} kind={registroDePestana} paciente={nombrePaciente} pacienteId={id} tarea={tareaPedida?.kind === registroDePestana ? tareaPedida : undefined} />
        : pestana === 'Radiographic'
          ? <RadiographyPanel />
          : pestana === 'Treatment plan'
            ? <TreatmentPlanSection key={\`\${casoAbierto ?? 'todos'}-\${estimadoAbierto}-\${consentimientoAbierto}-\${accionPendiente}\`} casoInicial={casoAbierto} estimadoInicial={estimadoAbierto} consentimientoInicial={consentimientoAbierto} accionInicial={accionPendiente} />
            : pestana === 'Treatment'
            ? <TreatmentPanel onTreatmentPlan={(id) => { if (id) setCasoAbierto(id); irA('Treatment plan') }} onEstimado={(id) => { setCasoAbierto(id); irA('Treatment plan'); setEstimadoAbierto(true) }} />
            : pestana === 'Patient summary'
            ? <PatientSummaryPanel />
            : pestana === 'Dental assessment'
              ? <DentalAssessmentExam />
              : pestana === 'Periodontal'
                ? <PeriodontalExam />
              : pestana === 'ROS' || pestana === 'Physical'
                ? <CondicionesExam key={pestana} examen={pestana} />
              : pestana === 'Extraoral'
                ? <ExtraOralExam />
                : pestana === 'Intraoral'
                  ? <IntraOralExam />
                  : esExamen
                    ? <ExamLayout examen={examenDePestana(pestana)}>{enConstruccion}</ExamLayout>
                    : enConstruccion

  return (
        /* Sin tope de ancho: en pantallas grandes el contenido —las tablas, el
       odontograma— usa todo lo que hay. El padding lateral sube a 48 en
       desktop: con 85 sobraba aire y con 30 quedaba pegado al borde.

       Las dos barras llegan al borde derecho repartiendo el sobrante en sus
       huecos: ningún botón cambia de tamaño y la estructura aguanta a cualquier
       ancho. El tope de 1440 existe por eso mismo: sin él, a 1920 los huecos de
       la botonera se van a 90px y la fila se desarma.

       El fondo había quedado en blanco por un pedido anterior de Julián;
       ahora pidió volver al #fafbfe del resto de las pantallas -mismo token
       \`bg-page-background\` que usa AppShell, definido en :root así que
       funciona igual en este take-over sin shell-. */
    <WorkflowsProvider onAbrir={() => irA('Treatment')}>
    <NavegacionClinica.Provider value={ir}>
    <main inert={!!voz} className="fondo-clinico bg-page-background min-h-svh p-3 sm:p-[30px] lg:px-12 menu-abajo:pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <EntradaClinica />
      {/* Sin AppShell no hay columna de pestañas: acá va sola la de Voice, en el mismo borde; con barra abajo, va en ella. */}
      {!menuAbajo && <DockFlotantes baseY={Math.round(window.innerHeight / 2 - 24)}><PestanaVoz /></DockFlotantes>}
      <div className="contenido-clinico mx-auto w-full max-w-[1440px]">
      {/* Sin título visible: el h1 es para lectores de pantalla (auditoría de normalización, figma/README.md). */}
      <h1 className="sr-only">Clinical Mode · {nombrePaciente ?? 'John Smith'}</h1>
      {/* Barra y botonera en una sola card, como la opción A (clinical-mode.md, 2026-11-28). */}
      {/* Celular: la tira de exámenes o registros queda pegada arriba al bajar (clinical-mode.md, 2026-12-11). */}
      <div className={cn(TARJETA_PANEL, 'max-md:contents', tablet && 'sticky z-30')} style={tablet ? { top: -altoCabecera } : undefined}>
        <div ref={cabecera} className={cn('px-4 py-3 sm:px-5', 'max-md:rounded-lg max-md:bg-surface max-md:px-3 max-md:shadow-panel')}>
          <ClinicalTopBar
            volverA={\`/patients/\${id ?? patient.id}\`}
            paciente={nombrePaciente ?? 'John Smith'}
            encuentro={encuentro}
            onEncuentro={(e, mensaje) => { setEncuentro(e); aviso.ok(mensaje) }}
          />
        </div>
        <div ref={tira} className="border-t border-line-soft px-4 py-3 max-md:sticky max-md:top-0 max-md:z-30 max-md:-mx-3 max-md:border-t-0 max-md:bg-page-background/95 max-md:px-3 max-md:py-2 max-md:backdrop-blur sm:px-5">
          <ClinicalToolbar
            pestana={enOverview ? ('' as Pestana) : pestana}
            enOverview={enOverview}
            onOverview={() => setEnOverview(true)}
            onPestana={irA}
          />
        </div>
      </div>

      {/* Los findings son del paciente: el provider queda montado al cambiar de examen y los conserva. */}
      <ExamFindingsProvider>
        <AbrirVoz.Provider value={setVoz}>
          <div className="mt-4 flex gap-4">
            {/* Con el modo voz sobre el odontograma el examen de atrás no se dibuja: no admite dos a la vez (clinical-mode.md, 2026-12-13). */}
            <div className="min-w-0 flex-1">{!(voz && VOZ_CON_ODONTOGRAMA) && contenido}</div>
          </div>
        </AbrirVoz.Provider>
        {/* Al salir queda en el examen que se estaba viendo por voz. */}
        {voz && (
          <ModoVoz
            examen={voz} paciente={nombrePaciente ?? 'John Smith'} escrito={busqueda.has('typed')} registro={busqueda.has('voicelog')}
            onSalir={(examen) => { setVoz(null); irA(examen); if (busqueda.has('voice')) setBusqueda((p) => { p.delete('voice'); return p }, { replace: true }) }}
          />
        )}
      </ExamFindingsProvider>
      </div>
    </main>
    </NavegacionClinica.Provider>
    </WorkflowsProvider>
  )
}
`})))()}export{n,i as r,r as t};