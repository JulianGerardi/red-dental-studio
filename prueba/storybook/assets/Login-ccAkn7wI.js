import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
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
import { ArcadaAnatomica } from '@/components/clinical/dental/ArcadaAnatomica'
import { DetalleMovimiento } from '@/components/patients/ledger/LedgerRowDetail'
import { APLICACIONES, GUARANTOR, MOVIMIENTOS, conSaldo, moneda } from '@/data/ledger'
import { filasDe, metricasLedger } from '@/components/patients/ledger/metricas'
import { FindingCard } from '@/components/clinical/dental/FindingCard'
import { INITIAL_FINDINGS } from '@/components/clinical/ExamLayout'
import logoColor from '@/assets/logo-horizontal-color.png'
import { IconoAccesibilidad, PanelAccesibilidad } from '@/components/accesibilidad/PanelAccesibilidad'
import { ConNombre } from '@/components/ui/tooltip'

/* Figma 3749:72258. El panel izquierdo muestra el Dashboard real y un aviso por slide sobre el fondo Celeste: ver
   design-reference/figma/modulos/login.md ("Video: tres direcciones" y "A: ritmo y fondos"). */
const PITCH = [
  { lead: 'Your whole day,', acento: 'at a glance.', nota: 'Appointments, rooms and the waiting list together from the first coffee.' },
  { lead: 'Every finding,', acento: 'on its tooth.', nota: 'Pick the tooth, add the condition and it stays on the patient’s chart.' },
  { lead: 'Every charge,', acento: 'accounted for.', nota: 'Charges, insurance and payments running on one balance you can trust.' },
]

/** Cuánto dura cada slide, en ms: lo usan el cambio de slide, el aviso y la barra. */
export const RITMO = 3800

const TURNOS = pendientesDeLlegar(DIAS['28-02-2026']!)
const CUENTA = conSaldo(MOVIMIENTOS)
const PAGO = CUENTA.find((m) => m.id === 'm5')!
/* Lo que se ve existe en la app: el finding y las métricas son los del paciente, y cada aviso es el texto real de esa acción (login.md, 2026-12-14). */
const FINDING = INITIAL_FINDINGS.find((f) => f.id === 'F-3')!
const STATS_LEDGER = metricasLedger(filasDe(MOVIMIENTOS.filter((m) => m.paciente === GUARANTOR), APLICACIONES), false)
const AVISOS = ['', 'The condition has been successfully saved to the exam.', \`\${PAGO.descripcion} of \${moneda(-PAGO.monto)} posted for \${PAGO.paciente}.\`]
/** Los turnos que se ven en la ronda: el primero hace check in y sale, y entra uno nuevo abajo (login.md). */
const turnosDeRonda = (ronda: number) => Array.from({ length: 5 }, (_, k) => TURNOS[(ronda + k) % TURNOS.length]!)

/** Una pantalla de la app por slide (Dashboard, odontograma, Ledger) y el aviso de lo que pasó en ella (login.md). */
/* Las pantallas van a su ancho real (600px), se achican con scale desde arriba y quedan pegadas al texto. */
export function DiaEnVivo({ slide }: { slide: number }) {
  // Cada vez que vuelve el slide del check in empieza una ronda nueva: el turno de arriba se va y la lista sube.
  const [ronda, setRonda] = useState(0)
  const anterior = useRef(slide)
  useEffect(() => {
    if (slide === 0 && anterior.current !== 0) setRonda((r) => r + 1)
    anterior.current = slide
  }, [slide])
  // La pieza se marca un momento después de que entra el odontograma, como si se acabara de cargar.
  const [diente, setDiente] = useState(false)
  useEffect(() => {
    if (slide !== 1) return setDiente(false)
    const t = setTimeout(() => setDiente(true), 650)
    return () => clearTimeout(t)
  }, [slide])
  const turnos = turnosDeRonda(ronda)
  const aviso = slide === 0 ? \`\${turnos[0]!.name} checked in.\` : AVISOS[slide]!
  const LLEGA = 'motion-safe:animate-[login-fila-entra_480ms_var(--ease-fluido)_both]'

  const pantallas = [
    <>
      <StatStrip />
      <Panel title={<>To check in <Globo n={TURNOS.length} texto={['appointment', 'appointments']} /></>} bodyClassName="gap-0">
        {turnos.map((a, i) => (
          <div key={\`\${a.name}\${a.time}\`} style={{ animationDelay: \`\${i * 70}ms\` }} className="motion-safe:animate-[login-fila-entra_480ms_var(--ease-fluido)_both]">
            <div className={cn('grid grid-rows-[1fr]', i === 0 && slide === 0 && 'motion-safe:animate-[login-fila-sale_520ms_var(--ease-fluido)_1250ms_both]', i === 0 && slide !== 0 && 'grid-rows-[0fr] opacity-0')}>
              <div className={cn('min-h-0 overflow-hidden pb-1', i === 0 && slide === 0 && '[&_.anillo]:motion-safe:animate-[login-check-in_700ms_ease-out_450ms_both] [&_[data-appt-row]]:motion-safe:animate-[login-fila-resalta_1250ms_ease-out_250ms_both]')}>
                <AppointmentRow appt={{ ...a, accion: 'Check in' }} />
              </div>
            </div>
          </div>
        ))}
      </Panel>
    </>,
    <Panel title="Teeth & surface · John Smith" bodyClassName="items-center gap-4">
      <ArcadaAnatomica denticion="Permanent" marcados={diente ? [String(FINDING.tooth)] : []} actual={diente ? String(FINDING.tooth) : null} onToggle={() => {}} disabled className="h-[210px] [&_path]:duration-500" />
      <div key={\`finding-\${slide === 1}\`} style={{ animationDelay: '900ms' }} className={cn('w-full', slide === 1 && LLEGA)}><FindingCard finding={FINDING} /></div>
    </Panel>,
    <>
      <StatStrip apilada stats={STATS_LEDGER} />
      <Panel title="Ledger · John Smith">
        <div key={\`pago-\${slide === 2}\`} style={{ animationDelay: '350ms' }} className={cn(slide === 2 && LLEGA)}><DetalleMovimiento m={PAGO} /></div>
      </Panel>
    </>,
  ]

  return (
    <div className="relative mt-6 h-[315px] w-full shrink-0 xl:h-[395px] 2xl:h-[415px]">
      <div
        inert
        aria-hidden
        className="absolute top-0 left-1/2 h-[488px] w-[600px] origin-top -translate-x-1/2 scale-[0.62] overflow-hidden rounded-xl xl:scale-[0.78] 2xl:scale-[0.82] bg-surface/70 shadow-[0_24px_60px_rgb(29_86_188/0.12)] ring-1 ring-line-soft [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      >
        {pantallas.map((p, i) => (
          <div key={i} className={cn('absolute inset-3 flex flex-col gap-3 transition-[opacity,translate] duration-500 ease-[var(--ease-fluido)]', i === slide ? 'opacity-100' : 'translate-y-2 opacity-0')}>
            {p}
          </div>
        ))}
      </div>
      <div key={slide} style={{ animationDuration: \`\${RITMO}ms\` }} className="absolute top-[268px] left-1/2 flex w-full max-w-[480px] -translate-x-1/2 origin-top scale-[0.7] justify-center px-3 xl:top-[345px] xl:scale-[0.8] 2xl:top-[364px] 2xl:scale-[0.82] motion-safe:animate-[login-aviso-ciclo_linear_both]">
        <TarjetaAviso tipo="ok" mensaje={aviso} />
      </div>
    </div>
  )
}

/** El logo horizontal a color, tal cual el archivo de marca (login.md, 2026-12-03). */
export function MarcaConfidentally({ className }: { className?: string }) {
  return <img src={logoColor} alt="Confidentally" className={cn('h-10 w-auto', className)} />
}

export default function Login() {
  const navigate = useNavigate()
  const [verClave, setVerClave] = useState(false)
  const [email, setEmail] = useState('')
  const [clave, setClave] = useState('')
  const [slide, setSlide] = useState(0)
  const [accesibilidad, setAccesibilidad] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % PITCH.length), RITMO)
    return () => clearInterval(id)
  }, [slide])

  return (
    <main className="flex min-h-svh bg-surface">
      <div className="relative hidden w-[46%] shrink-0 flex-col items-center justify-center overflow-hidden bg-[linear-gradient(160deg,var(--color-info-subtle)_0%,var(--color-info-strong-bg)_100%)] px-10 py-12 lg:flex">
        <span aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-dash-blue-glow/15 blur-3xl motion-safe:animate-[login-deriva-lenta_16s_ease-in-out_infinite_alternate]" />

        <div className="flex w-full flex-1 flex-col items-center justify-center">
        {/* Alto fijo: los tres textos arrancan del mismo borde y no saltan al cambiar (login.md). */}
        <div className="relative h-[132px] w-full max-w-[420px] shrink-0 text-center">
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
        <div className="relative mt-1.5 -mb-2.5 flex shrink-0 items-center gap-1.5">
          {PITCH.map((p, i) => (
            <button key={p.lead} type="button" onClick={() => setSlide(i)} aria-label={\`Show \${p.acento}\`} className="flex h-6 w-10 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-dash-blue">
              <span className="relative block h-1 w-full overflow-hidden rounded-full bg-dash-blue/15">
              <span
                key={slide}
                style={i === slide ? { animationDuration: \`\${RITMO}ms\` } : undefined}
                className={cn('absolute inset-y-0 left-0 bg-dash-blue', i < slide ? 'w-full' : i === slide ? 'w-full motion-safe:animate-[login-barra_linear_both]' : 'w-0')}
              />
              </span>
            </button>
          ))}
        </div>
        </div>
        {/* Al pie del panel, en el flujo: en pantallas bajas no pisa las barras (login.md, 2026-12-03). */}
        <MarcaConfidentally className="relative mt-8 shrink-0" />
      </div>

      <div className="relative flex min-w-0 flex-1 items-center justify-center overflow-y-auto px-6 py-10">
        {/* Antes de entrar también: quien necesita la letra grande la necesita para escribir su mail (accesibilidad.md, regla 27). */}
        <span className="absolute top-4 right-4">
          <ConNombre nombre="Accessibility" side="left">
            <Button variant="secondary" size="lg" iconOnly aria-label="Accessibility" aria-haspopup="dialog" onClick={() => setAccesibilidad(true)}><IconoAccesibilidad /></Button>
          </ConNombre>
        </span>
        <PanelAccesibilidad open={accesibilidad} onClose={() => setAccesibilidad(false)} />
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
                className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-ink-muted focus:outline-none"
              />
            </span>
          </label>

          <label className="mt-5 flex flex-col gap-2">
            {/* El Figma pone "Forgot your password?" al lado del label y otra
                vez como link debajo del campo. Va una sola vez: dos accesos
                al mismo lugar, pegados, no son dos cosas distintas. */}
            <span className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink">Password<span className="text-required">*</span></span>
              <Link to="/forgot-password" className="text-dash-blue -my-1.5 py-1.5 text-xs font-medium hover:underline">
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
                className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setVerClave((v) => !v)}
                aria-label={verClave ? 'Hide password' : 'Show password'}
                className="relative shrink-0 rounded-sm text-ink-muted transition-colors after:absolute after:-inset-2.5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue"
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

          <p className="mt-12 text-center text-[11px] tracking-wide text-ink-muted uppercase">
            © 2025 All rights reserved | Confidentally
          </p>
        </form>
      </div>
    </main>
  )
}
`})))()}export{n,i as r,r as t};