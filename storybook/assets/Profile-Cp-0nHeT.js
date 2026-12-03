import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageTitle } from '@/components/ui/page-title'
import { Card } from '@/components/settings/primitives'
import { EditableAvatar } from '@/components/ui/editable-avatar'
import { Pill } from '@/components/ui/pill'
import { Button } from '@/components/ui/button'
import { aviso } from '@/components/ui/toaster'
import { DateField, FormFooter, TextField } from '@/components/patients/form'
import { CamposContacto, CamposDireccion, useFormPaciente } from '@/components/patients/PacienteCampos'
import { guardarPerfil, inicialesDe, nombreDe, usePerfil } from '@/data/perfil'
import { CONTENEDOR_PAGINA } from '@/lib/estilos'
import { OBLIGATORIO } from '@/lib/validacion'

/* My profile: los datos de quien inició sesión, con el armado de Edit Patient. Ver design-reference/figma/modulos/profile.md. */
const SECCIONES = ['General', 'Contact', 'Address'] as const

export default function Profile() {
  const navigate = useNavigate()
  const yo = usePerfil()
  const f = useFormPaciente(yo.datos, { edicion: true })
  const volver = () => ((window.history.state?.idx ?? 0) > 0 ? navigate(-1) : navigate('/'))

  const guardar = () => {
    const error = f.revisar(SECCIONES)
    if (error) { f.enfocar(error.campo); return }
    guardarPerfil({ datos: f.d })
    aviso.ok('Your profile has been updated.')
    volver()
  }

  const comunes = { d: f.d, cambiar: f.cambiar, errores: f.errores, conTitulo: false }
  return (
    <div className={CONTENEDOR_PAGINA}>
      <PageTitle>My profile</PageTitle>
      <div className="mt-4 flex flex-col gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <EditableAvatar foto={yo.foto} iniciales={inicialesDe(yo.datos)} onChange={(foto) => guardarPerfil({ foto })} label={nombreDe(yo.datos)} size={56} />
            <span className="min-w-0">
              <span className="block truncate text-xl font-bold text-ink">{nombreDe(yo.datos)}</span>
              <Pill tone="info" size="sm" className="mt-1">{yo.cargo}</Pill>
            </span>
          </div>
          <h2 className="mt-5 mb-4 text-sm font-bold text-ink">General information</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div data-campo="first"><TextField label="First name" required value={f.d.first} onChange={(v) => f.cambiar('first', v)} error={f.errores.first} /></div>
            <div data-campo="middle"><TextField label="Middle name" placeholder="Middle name" value={f.d.middle} onChange={(v) => f.cambiar('middle', v)} /></div>
            <div data-campo="last"><TextField label="Last name" required value={f.d.last} onChange={(v) => f.cambiar('last', v)} error={f.errores.last} /></div>
            <div data-campo="email"><TextField label="Email" required value={f.d.email} onChange={(v) => f.cambiar('email', v)} error={f.errores.email} /></div>
            <div data-campo="birthday"><DateField label="Birthdate" required valorInicial={f.d.birthday} onChange={(v) => f.cambiar('birthday', v)} error={f.errores.birthday} /></div>
          </div>
        </Card>
        <Card title="Contact information"><CamposContacto {...comunes} /></Card>
        <Card title="Address information"><CamposDireccion {...comunes} /></Card>
      </div>
      <div className="mt-4 flex justify-end gap-3">
        <FormFooter onCancel={volver} onSave={guardar} saveLabel="Save changes" />
      </div>
      <CambiarClave />
    </div>
  )
}

/* Reglas y textos de CON-2899. Va aparte de Save changes: se confirma con la contraseña actual. */
const FUERTE = /^(?=.*[^A-Za-z0-9]).{12,}$/
const DEBIL = 'Please choose a stronger password. It must be at least 12 characters long and include a special character.'
const VACIA = { actual: '', nueva: '', repetida: '' }

function CambiarClave() {
  const [c, setC] = useState(VACIA)
  const [intento, setIntento] = useState(false)
  const e = {
    actual: !c.actual ? OBLIGATORIO : undefined,
    nueva: !c.nueva ? OBLIGATORIO : !FUERTE.test(c.nueva) ? DEBIL : undefined,
    repetida: !c.repetida ? OBLIGATORIO : c.repetida !== c.nueva ? 'Passwords do not match' : undefined,
  }
  const err: Partial<typeof e> = intento ? e : {}
  const cambiar = (k: keyof typeof VACIA) => (v: string) => setC((p) => ({ ...p, [k]: v }))
  const actualizar = () => {
    setIntento(true)
    if (e.actual || e.nueva || e.repetida) return
    setC(VACIA)
    setIntento(false)
    aviso.ok('Your password has been updated.')
  }

  return (
    <Card title="Password" className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField label="Current password" clave autoComplete="current-password" required value={c.actual} onChange={cambiar('actual')} error={err.actual} />
        <span aria-hidden className="hidden sm:block" />
        <TextField label="New password" clave autoComplete="new-password" required value={c.nueva} onChange={cambiar('nueva')} error={err.nueva} hint="At least 12 characters, including a special character." />
        <TextField label="Confirm new password" clave autoComplete="new-password" required value={c.repetida} onChange={cambiar('repetida')} error={err.repetida} />
      </div>
      <div className="mt-4 flex justify-end">
        <Button size="md" className="px-6" onClick={actualizar}>Update password</Button>
      </div>
    </Card>
  )
}
`})))()}export{n,i as r,r as t};