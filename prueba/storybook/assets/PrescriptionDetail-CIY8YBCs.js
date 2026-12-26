import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { DatePicker } from '@/components/ui/date-picker'
import { Tabs } from '@/components/ui/tabs'
import { FieldError, FieldLabel, FormFooter, SearchField, SelectField, TextArea, TextField } from '@/components/patients/form'
import { Card, Toggle } from '@/components/settings/primitives'
import { OBLIGATORIO } from '@/lib/validacion'
import { formatMDY } from '@/lib/fecha'
import { ICONO_TACHO } from '@/lib/estilos'
import {
  FORMAS, FRECUENCIAS, MEDICACION_ACTIVA, MEDICAMENTOS, UNIDADES_DOSIS, UNIDADES_DURACION, UNIDADES_FUERZA, VIAS, erroresDe, fraseDeUso, medicacionVacia, nombreMedicacion,
  type Medicacion,
} from '@/data/recetas'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { MenuTarea, TONO_ESTADO, esEditable, tituloFicha, type AccionUI } from '@/components/dashboard/tareas'
import { AvisosFicha, BotonDocumento, EncabezadoFicha } from './FichaClinica'
import { guardarRegistro, hoy, type Registro } from './registros'
import { avisoDe, usePermiso } from '@/lib/permisos'

/* La ficha de una Prescription: la misma para New prescription, Edit y la vista de una receta que ya no se edita. Campos,
   listas y validaciones de red.dev (recorrido del 2026-11-27) y de CON-2230 / CON-2354 / CON-2337, con el armado de las
   otras dos fichas (FichaClinica): quién la hizo, cuándo y el vencimiento en el título; debajo, una card con las
   medicaciones (una por pestaña) y otra con las indicaciones. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-27). */

const MAX_TEXTO = 500
const aFecha = (s: string) => { const f = new Date(s); return s && !Number.isNaN(f.getTime()) ? f : null }
/* CON-2230: enteros o decimales, sin negativos. */
const decimal = (v: string) => v.replace(/[^\\d.]/g, '').replace(/(\\..*)\\./g, '$1').slice(0, 8)
const entero = (v: string) => v.replace(/\\D/g, '').slice(0, 4)
/* CON-2230: el vencimiento es posterior a hoy y no pasa el límite normativo (6 meses): de mañana a seis meses. */
const hoyDia = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()) }
const manana = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) }
const limite = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + 6, d.getDate()) }

/* Los campos, de a dos (en celular, uno debajo del otro), como el resto de los formularios. */
const DOS = 'grid gap-4 sm:grid-cols-2'

const SubTitulo = ({ children }: { children: string }) => <h3 className="text-[13px] font-semibold text-ink">{children}</h3>

export function PrescriptionDetail({ registro, nuevo, onVolver, onAccion }: {
  registro: Registro
  /** Todavía no existe: Save la crea en Pending. */
  nuevo?: boolean
  onVolver: () => void
  onAccion: (t: PendingTask, a: AccionUI) => void
}) {
  /* Sólo se edita en Pending (CON-2354); no pide un encuentro abierto (Julián, 2026-11-27). */
  /* Sin permiso, aviso arriba y Save apagado con el motivo; mientras cargan, sólo el tooltip (README, "Regla: permisos"). */
  const porEstado = nuevo || esEditable(registro)
  const acceso = usePermiso(nuevo ? 'create.prescription' : 'update.prescription', nuevo ? "You don't have permission to create prescriptions." : 'You do not have permission to update this prescription.')
  const editable = porEstado && acceso.permitido
  const [vence, setVence] = useState<Date | null>(() => aFecha(registro.expiration))
  const [medicaciones, setMedicaciones] = useState<Medicacion[]>(() => registro.receta?.medicaciones.length ? registro.receta.medicaciones : [medicacionVacia()])
  const [actual, setActual] = useState(() => String(medicaciones[0]!.id))
  const [indicaciones, setIndicaciones] = useState(registro.receta?.indicaciones ?? '')
  const [intento, setIntento] = useState(false)

  const m = medicaciones.find((x) => String(x.id) === actual) ?? medicaciones[0]!
  const cambiar = <K extends keyof Medicacion>(k: K) => (v: Medicacion[K]) => setMedicaciones((lista) => lista.map((x) => (x.id === m.id ? { ...x, [k]: v } : x)))
  const errores = intento ? erroresDe(m).errores : {}
  const falta = (k: keyof Medicacion) => errores[k]
  /* Una Pending vieja puede abrir con la fecha ya vencida: avisa al guardar (CON-2230). */
  const errorVence = !intento ? undefined : !vence ? OBLIGATORIO : vence < hoyDia() ? 'Date cannot be in the past' : vence < manana() ? 'The expiration date must be after today.' : vence > limite() ? 'Date cannot be more than 6 months from today.' : undefined
  const incompleto = intento && (!vence || medicaciones.some((x) => erroresDe(x).faltan))
  /* La pregunta de CON-2846 y qué seguía después: guardar (Save) o activar (Activate desde el ⋮). */
  const [reusar, setReusar] = useState<null | { t?: PendingTask; a?: AccionUI }>(null)
  const yaActivas = medicaciones.filter((x) => x.actualizar && MEDICACION_ACTIVA.includes(x.nombre))

  const agregar = () => { const nueva = medicacionVacia(); setMedicaciones((l) => [...l, nueva]); setActual(String(nueva.id)) }
  /* Debe quedar al menos una (CON-2354: "A prescription must contain at least one medication."). */
  const quitar = () => {
    const resto = medicaciones.filter((x) => x.id !== m.id)
    setMedicaciones(resto)
    setActual(String(resto[Math.max(0, medicaciones.indexOf(m) - 1)]!.id))
  }

  const confirmar = () => {
    guardarRegistro({ ...registro, expiration: formatMDY(vence!), updated: hoy(), receta: { medicaciones, indicaciones: indicaciones.trim() } })
    aviso.ok(\`The prescription has been successfully \${nuevo ? 'created' : 'updated'}.\`)
    onVolver()
  }
  /* Reuse existing medication: la receta usa la medicación que el paciente ya tiene activa, así que no vuelve a pedir
     sumarla (Update patient medications queda sin tildar) y la pregunta no se repite. Después sigue lo que se estaba
     haciendo: guardar o activar (clinical-mode.md, 2026-11-28). */
  const reusarExistente = () => {
    const sigue = reusar
    const sinRepetir = medicaciones.map((x) => (yaActivas.includes(x) ? { ...x, actualizar: false } : x))
    setMedicaciones(sinRepetir)
    setReusar(null)
    guardarRegistro({ ...registro, expiration: formatMDY(vence!), updated: hoy(), receta: { medicaciones: sinRepetir, indicaciones: indicaciones.trim() } })
    if (sigue?.t && sigue.a) { onAccion(sigue.t, sigue.a); return }
    aviso.ok(\`The prescription has been successfully \${nuevo ? 'created' : 'updated'}.\`)
    onVolver()
  }
  const vale = () => {
    setIntento(true)
    const conErrores = medicaciones.find((x) => Object.keys(erroresDe(x).errores).length)
    if (conErrores) setActual(String(conErrores.id))
    return !(!vence || vence < manana() || vence > limite() || conErrores)
  }
  const guardar = () => {
    if (!vale()) return
    /* CON-2846: una medicación con Update patient medications que el paciente ya tiene activa pregunta antes. */
    if (yaActivas.length) { setReusar({}); return }
    confirmar()
  }
  /* Activate deja la receta sin edición: si hay cambios sin guardar, antes se validan y se guardan, así sale con lo que
     se ve en pantalla. Sin cambios, pasa como desde la tabla. */
  const foto = JSON.stringify([vence?.getTime(), medicaciones, indicaciones])
  const [original] = useState(foto)
  const accion = (t: PendingTask, a: AccionUI) => {
    if (a === 'Activate' && editable && foto !== original) {
      if (!vale()) return
      if (yaActivas.length) { setReusar({ t, a }); return }
      guardarRegistro({ ...registro, expiration: formatMDY(vence!), updated: hoy(), receta: { medicaciones, indicaciones: indicaciones.trim() } })
    }
    onAccion(t, a)
  }

  const rotulo = (x: Medicacion, i: number) => nombreMedicacion(x) || \`Medication \${i + 1}\`
  /* Switch con Yes / No, como red.dev (Julián, 2026-11-28): el rótulo arriba, como un campo más. */
  const interruptor = (k: 'actualizar' | 'generico' | 'controlada', label: string) => <Toggle label={label} on={m[k]} onChange={cambiar(k)} disabled={!editable} />
  const frase = fraseDeUso(m)

  return (
    <div className="flex flex-col gap-4">
      <EncabezadoFicha
        titulo={tituloFicha(registro, nuevo)} estado={registro.state} tono={TONO_ESTADO[registro.state]} onVolver={onVolver} volverA="prescriptions"
        /* CON-2230: se guarda quién la hizo y cuándo; van en el título, como en Lab order y Referral. En New no van: todavía
           no existe y red.dev sólo muestra el vencimiento (Julián, 2026-11-28). */
        datos={nuevo ? undefined : [['Prescribing provider', registro.provider ?? '—'], ['Prescription date', registro.register]]}
        /* El vencimiento también va en el título, como red.dev. El calendario es el de toda la app, sin días apagados:
           que no quede en el pasado ni más allá del límite (CON-2230) se revisa al guardar. */
        campo={(
          <div className="flex w-[190px] flex-col gap-2 min-[800px]:max-xl:w-[150px]">
            {/* El rótulo arriba, a 8 px como en los formularios, y el campo de fecha de la app (h-9, ancho completo). */}
            <FieldLabel required>Expiration date</FieldLabel>
            <DatePicker value={vence} onChange={setVence} error={!!errorVence} label="Expiration date" disabled={!editable} className="h-9 w-full" />
            {errorVence && <FieldError>{errorVence}</FieldError>}
          </div>
        )}
        acciones={!nuevo && <>
          <BotonDocumento registro={registro} onAccion={onAccion} compacto />
          <MenuTarea task={registro} onAccion={accion} sin={['Edit', 'View']} />
        </>}
      />

      <AvisosFicha editable={editable} sinPermiso={porEstado ? avisoDe(acceso) : undefined} nuevo={nuevo} nombre="prescription" incompleto={incompleto} error={errorVence && errorVence !== OBLIGATORIO ? errorVence : undefined} />

      {/* Una card debajo de la otra, como los formularios de la app: las medicaciones y, al final, las indicaciones. */}
      <Card title="Medications" action={editable && <Button size="md" onClick={agregar}><Plus /> New medication</Button>}>
        <div className="flex min-w-0 flex-col gap-4">
          {/* Una pestaña por medicación, con su nombre apenas se elige; el punto rojo marca la que tiene faltantes. Fuera
              del fieldset: en sólo lectura también se recorren. Al lado, el tacho de la app (sólo ícono) quita la que
              se está viendo. */}
          {/* Desde la primera (Medication 1), como red.dev; el tacho, sólo con más de una. */}
          {(
            <div className="flex min-w-0 items-center gap-2">
              <Tabs
                className="min-w-0"
                size="sm" aria-label="Medications" value={String(m.id)} onChange={setActual}
                tabs={medicaciones.map((x, i) => ({ value: String(x.id), label: rotulo(x, i), alerta: intento && Object.keys(erroresDe(x).errores).length > 0 }))}
              />
              {editable && medicaciones.length > 1 && (
                <button type="button" className={ICONO_TACHO} aria-label={\`Remove medication: \${rotulo(m, medicaciones.indexOf(m))}\`} title="Remove medication" onClick={quitar}>
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
          )}
          {/* Medication details | Directions for use, lado a lado en pantallas anchas como red.dev; los campos, de a dos. */}
          <fieldset disabled={!editable} className="grid min-w-0 gap-x-8 gap-y-6 xl:grid-cols-2" aria-label={rotulo(m, medicaciones.indexOf(m))}>
            <div className="flex min-w-0 flex-col gap-4">
              <SubTitulo>Medication details</SubTitulo>
              <div className={DOS}>
                <SearchField
                  label="Medication" required clearable className="sm:col-span-2" placeholder="Search by drug name or brand name" options={MEDICAMENTOS}
                  value={m.nombre} onChange={cambiar('nombre')} error={falta('nombre')} disabled={!editable} emptyText="No results found."
                />
                <TextField label="Strength" required placeholder="e.g. 500" value={m.fuerza} onChange={(v) => cambiar('fuerza')(decimal(v))} error={falta('fuerza')} disabled={!editable} />
                <SelectField label="Strength unit" required placeholder="Select strength unit" options={UNIDADES_FUERZA} value={m.unidadFuerza} onChange={cambiar('unidadFuerza')} error={falta('unidadFuerza')} disabled={!editable} />
                <SelectField label="Dosage form" required placeholder="Select dosage form" options={FORMAS} buscable value={m.forma} onChange={cambiar('forma')} error={falta('forma')} disabled={!editable} />
                <TextField label="Quantity to dispense" required placeholder="e.g. 30" value={m.cantidad} onChange={(v) => cambiar('cantidad')(entero(v))} error={falta('cantidad')} disabled={!editable} />
                <TextField label="Refills" placeholder="0" value={m.refills} onChange={(v) => cambiar('refills')(entero(v))} disabled={!editable} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {interruptor('actualizar', 'Update patient medications')}
                {interruptor('generico', 'Allow generic substitution')}
                {interruptor('controlada', 'Controlled substance')}
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <SubTitulo>Directions for use</SubTitulo>
              <div className={DOS}>
                <TextField label="Dose" required placeholder="e.g. 1" value={m.dosis} onChange={(v) => cambiar('dosis')(decimal(v))} error={falta('dosis')} disabled={!editable} />
                <SelectField label="Dose unit" required placeholder="Select dose unit" options={UNIDADES_DOSIS} value={m.unidadDosis} onChange={cambiar('unidadDosis')} error={falta('unidadDosis')} disabled={!editable} />
                <SelectField label="Route" required placeholder="Select route" options={VIAS} value={m.via} onChange={cambiar('via')} error={falta('via')} disabled={!editable} />
                <SelectField label="Frequency" required placeholder="Select frequency" options={FRECUENCIAS} value={m.frecuencia} onChange={cambiar('frecuencia')} error={falta('frecuencia')} disabled={!editable} />
                <TextField label="Duration" required placeholder="e.g. 7" value={m.duracion} onChange={(v) => cambiar('duracion')(entero(v))} error={falta('duracion')} disabled={!editable} />
                <SelectField label="Duration unit" required options={UNIDADES_DURACION} value={m.unidadDuracion} onChange={cambiar('unidadDuracion')} error={falta('unidadDuracion')} disabled={!editable} />
              </div>
              {/* La indicación en una frase, como red.dev debajo de Directions for Use. */}
              {frase && <p className="rounded-md bg-surface-subtle px-3 py-2 text-[13px] text-ink" aria-live="polite">{frase}</p>}
            </div>
          </fieldset>
        </div>
      </Card>

      <Card title="Details">
        <fieldset disabled={!editable} className="flex min-w-0 flex-col">
          <legend className="sr-only">Details</legend>
          <TextArea
            label="Additional instructions" rows={4} placeholder="Enter additional instructions"
            value={indicaciones} onChange={(v) => setIndicaciones(v.slice(0, MAX_TEXTO))} disabled={!editable} hint={\`\${indicaciones.length}/\${MAX_TEXTO}\`}
          />
        </fieldset>
      </Card>

      <div className="mt-1 flex justify-end">
        <FormFooter onCancel={onVolver} onSave={porEstado ? guardar : undefined} saveDisabled={!editable} saveMotivo={porEstado ? acceso.motivo : undefined} cancelLabel={porEstado && !avisoDe(acceso) ? 'Cancel' : 'Back'} />
      </div>

      {reusar && (
        <ConfirmDialog
          title="Medication already active" confirmLabel="Confirm" cancelLabel="Cancel" icon="warning"
          onCancel={() => setReusar(null)} onConfirm={reusarExistente}
        >
          <p>This medication is already active for the patient. Do you want to reuse the existing medication?</p>
          <p className="mt-2 font-medium text-ink">{yaActivas.map(nombreMedicacion).join(', ')}</p>
        </ConfirmDialog>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};