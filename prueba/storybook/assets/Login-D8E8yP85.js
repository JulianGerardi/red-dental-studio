import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, GalleryVerticalEnd } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Globo } from '@/components/ui/globo'
import { Button } from '@/components/ui/button'
import { TarjetaAviso } from '@/components/ui/toaster'
import { Panel } from '@/components/dashboard/primitives'
import { StatStrip } from '@/components/dashboard/StatStrip'
import { AppointmentRow } from '@/components/dashboard/DashboardRows'
import { DIAS, pendientesDeLlegar } from '@/components/dashboard/dashboard-data'
import { moneda } from '@/data/ledger'

/* Figma 3749:72258. El panel izquierdo muestra el Dashboard real y un aviso por slide sobre el fondo Celeste: ver
   design-reference/figma/modulos/login.md ("Video: tres direcciones" y "A: ritmo y fondos"). */
const PITCH = [
  { lead: 'Your whole day,', acento: 'at a glance.', nota: 'Appointments, rooms and the waiting list together from the first coffee.' },
  { lead: 'Chart a tooth', acento: 'in one click.', nota: 'Findings land on the piece you are already looking at.' },
  { lead: 'Every charge,', acento: 'accounted for.', nota: 'Charges, insurance and payments running on one balance you can trust.' },
]

/** Cuánto dura cada slide, en ms: lo usan el cambio de slide, el aviso y la barra. */
export const RITMO = 3800

const TURNOS = pendientesDeLlegar(DIAS['28-02-2026']!)
const NOAH = TURNOS.find((t) => t.name === 'Noah James') ?? TURNOS[0]!
const AVISOS = [
  \`\${NOAH.name} checked in · \${NOAH.operatory}\`,
  'Crown charted on tooth 19 · John Smith',
  \`Payment of \${moneda(120)} posted · John Smith\`,
]

/** El Dashboard quieto, esfumado abajo, y el aviso del slide (entra, se queda y sale en un ciclo de \`RITMO\`). */
/* El Dashboard va a su ancho real (600px) y se achica con scale: entra la tira entera y no domina el panel (login.md). */
export function DiaEnVivo({ slide }: { slide: number }) {
  return (
    <div className="relative min-h-[400px] w-full flex-1">
      <div
        inert
        aria-hidden
        className="absolute top-1/2 left-1/2 flex w-[600px] -translate-1/2 scale-[0.62] flex-col gap-3 rounded-xl xl:scale-[0.78] 2xl:scale-[0.82] bg-surface/70 p-3 shadow-[0_24px_60px_rgb(29_86_188/0.12)] ring-1 ring-line-soft [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      >
        <StatStrip />
        <Panel title={<>Appointments <Globo n={TURNOS.length} texto={['appointment to check in', 'appointments to check in']} sinTooltip /></>} bodyClassName="gap-1">
          {TURNOS.slice(0, 4).map((a) => <AppointmentRow key={\`\${a.name}\${a.time}\`} appt={{ ...a, accion: 'Check in' }} />)}
        </Panel>
      </div>
      <div key={slide} style={{ animationDuration: \`\${RITMO}ms\` }} className="absolute top-[calc(50%+110px)] left-1/2 flex w-full max-w-[480px] -translate-x-1/2 justify-center px-3 xl:top-[calc(50%+150px)] 2xl:top-[calc(50%+160px)] motion-safe:animate-[login-aviso-ciclo_linear_both]">
        <TarjetaAviso tipo="ok" mensaje={AVISOS[slide]!} />
      </div>
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const [verClave, setVerClave] = useState(false)
  const [email, setEmail] = useState('')
  const [clave, setClave] = useState('')
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % PITCH.length), RITMO)
    return () => clearInterval(id)
  }, [slide])

  return (
    <div className="flex min-h-svh bg-surface">
      <div className="relative hidden w-[46%] shrink-0 flex-col items-center overflow-hidden bg-[linear-gradient(160deg,var(--color-info-subtle)_0%,var(--color-info-strong-bg)_100%)] px-10 py-12 lg:flex">
        <span aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-dash-blue-glow/15 blur-3xl motion-safe:animate-[login-deriva-lenta_16s_ease-in-out_infinite_alternate]" />

        {/* Alto fijo: los tres textos arrancan del mismo borde y no saltan al cambiar (login.md). */}
        <div className="relative h-[150px] w-full max-w-[420px] shrink-0 text-center">
          {PITCH.map((p, i) => (
            <div
              key={p.lead}
              className={cn('absolute inset-0 transition-[opacity,transform] duration-300 ease-out', i === slide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2')}
            >
              <p className="text-[32px] leading-[1.15] font-bold text-ink">
                {p.lead}
                <br />
                <span className="text-dash-blue">{p.acento}</span>
              </p>
              <p className="mx-auto mt-3 max-w-[340px] text-[13px] leading-relaxed text-ink-muted">{p.nota}</p>
            </div>
          ))}
        </div>

        <DiaEnVivo slide={slide} />

        {/* Barras que se llenan con el tiempo del slide, como en Dub (login.md). */}
        <div className="relative mt-4 flex shrink-0 items-center gap-1.5">
          {PITCH.map((p, i) => (
            <button key={p.lead} type="button" onClick={() => setSlide(i)} aria-label={\`Show \${p.acento}\`} className="relative h-1 w-10 overflow-hidden rounded-full bg-dash-blue/15">
              <span
                key={slide}
                style={i === slide ? { animationDuration: \`\${RITMO}ms\` } : undefined}
                className={cn('absolute inset-y-0 left-0 bg-dash-blue', i < slide ? 'w-full' : i === slide ? 'w-full motion-safe:animate-[login-barra_linear_both]' : 'w-0')}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center overflow-y-auto px-6 py-10">
        <form
          onSubmit={(e) => { e.preventDefault(); navigate('/') }}
          className="flex w-full max-w-[392px] flex-col"
        >
          <span className="bg-dash-blue flex size-14 items-center justify-center rounded-full text-white shadow-[0_12px_28px_rgb(29_86_188/0.28)]">
            <GalleryVerticalEnd className="size-7" />
          </span>

          <h1 className="mt-5 text-[26px] leading-tight font-bold text-ink">Welcome! Red Dental Studio</h1>
          <p className="mt-1 text-[13px] text-ink-muted">Enter your credentials to access your account</p>

          <label className="mt-7 flex flex-col gap-2">
            <span className="text-xs font-medium text-ink">Email<span className="text-required">*</span></span>
            <span className="focus-within:border-dash-blue flex h-10 items-center gap-2.5 rounded-md border border-line bg-surface px-3 shadow-xs transition-colors">
              <Mail className="size-4 shrink-0 text-ink-faint" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="example@example.com"
                className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-ink-faint focus:outline-none"
              />
            </span>
          </label>

          <label className="mt-5 flex flex-col gap-2">
            {/* El Figma pone "Forgot your password?" al lado del label y otra
                vez como link debajo del campo. Va una sola vez: dos accesos
                al mismo lugar, pegados, no son dos cosas distintas. */}
            <span className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink">Password<span className="text-required">*</span></span>
              <Link to="/forgot-password" className="text-dash-blue text-xs font-medium hover:underline">
                Forgot your password?
              </Link>
            </span>
            <span className="focus-within:border-dash-blue flex h-10 items-center gap-2.5 rounded-md border border-line bg-surface px-3 shadow-xs transition-colors">
              <Lock className="size-4 shrink-0 text-ink-faint" />
              <input
                type={verClave ? 'text' : 'password'}
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
                className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-ink-faint focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setVerClave((v) => !v)}
                aria-label={verClave ? 'Hide password' : 'Show password'}
                className="shrink-0 text-ink-faint transition-colors hover:text-ink"
              >
                {verClave ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </span>
          </label>

          <Button type="submit" className="mt-6 h-10">
            Login
          </Button>

          <p className="mt-6 text-center text-[13px] text-ink-soft">
            Don&apos;t have an account?{' '}
            <Link to="/forgot-password" className="text-dash-blue font-semibold hover:underline">Sign up</Link>
          </p>

          <p className="mt-12 text-center text-[11px] tracking-wide text-ink-faint uppercase">
            © 2025 All rights reserved | Confidentally
          </p>
        </form>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};