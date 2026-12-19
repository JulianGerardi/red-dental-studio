import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { PLACES } from '@/data/insuranceDefaults'
import { formatMDY } from '@/lib/fecha'
import { listaExamenes } from '@/components/clinical/dental/examenesPerio'

/* Claims (epic CON-4056): datos mock y reglas del flujo. Ver design-reference/figma/modulos/claims.md. */

export type EstadoClaim = 'DRAFT' | 'GENERATED'
export type Origen = 'NONE' | 'OCCUPATIONAL_ILLNESS_INJURY' | 'AUTO_ACCIDENT' | 'OTHER_ACCIDENT'
export type Extra = {
  ortho: boolean; orthoDate: string; orthoMonths: string
  prosth: boolean; prosthDate: string
  from: Origen; accDate: string; accState: string; lastSrp: string
}
export type Adjunto = { id: string; tipo: 'image' | 'perio' }
export type Claim = {
  id: number
  numero: number | null
  estado: EstadoClaim
  /** La Location donde se creó. */
  sede: string
  paciente: string
  seguro: string
  billing: string | null
  provider: string | null
  /** Por qué no se resolvió al crear el borrador (HU-03). */
  avisoBilling?: string | null
  avisoProvider?: string | null
  /** Código de la especialidad elegida; null = la principal del provider. */
  especialidad: string | null
  /** Id del catálogo \`places\` (CON-3898). */
  lugar: string
  lineas: string[]
  dx: string[]
  extra: Extra
  faltantes: { on: boolean; piezas: number[] }
  adjuntos: Adjunto[]
  remarks: string
  creado: string
  generado: string | null
  foto: Foto | null
}
export type Procedimiento = {
  id: string
  paciente: string
  /** El cargo del Ledger (id de MOVIMIENTOS) que le corresponde. */
  mov?: string
  fecha: string
  codigo: string
  desc: string
  diente: string
  sup: string
  area: string
  cant: number
  fee: number
  provider: string
  seguro: string
  /** Tiene estimación del seguro. */
  est: boolean
  dx: string[]
}

export const HOY = new Date().toISOString().slice(0, 10)
/** "2025-04-16" → "04/16/2025". */
export const fechaUS = (iso: string | null | undefined) => { if (!iso) return ''; const [a, m, d] = iso.split('-'); return \`\${m}/\${d}/\${a}\` }
export const plata = (n: number) => \`\${n < 0 ? '-' : ''}$\${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\`
export const numeroClaim = (n: number | null) => (n ? \`CLM-\${String(n).padStart(6, '0')}\` : '')
export const LETRAS = ['A', 'B', 'C', 'D'] as const
export const MAX_LINEAS = 10
export const MAX_DX = 4
export const MAX_ADJUNTOS = 10
export const MAX_MB = 15

const SEDE_DIR: Record<string, { dir: string; tel: string }> = {
  Abril: { dir: '450 N Figueroa St, Los Angeles, CA 90012', tel: '(213) 555-0147' },
  'Northgate Clinic': { dir: '120 S Spring St, Los Angeles, CA 90012', tel: '(213) 555-0162' },
}
const datosSede = (s: string) => SEDE_DIR[s] ?? SEDE_DIR.Abril!

type Paciente = { nombre: string; dob: string; genero: string; dir: string; id: string }
const PACIENTES: Record<string, Paciente> = {
  'John Smith': { nombre: 'Smith, John', dob: '01/28/1999', genero: 'M', dir: '742 Oak Ridge Drive, Birmingham, AL 35209', id: 'PT-104582' },
}
export const pacienteDe = (n: string): Paciente => {
  const [nombre = n, ...resto] = n.split(' ')
  return PACIENTES[n] ?? { nombre: resto.length ? \`\${resto.join(' ')}, \${nombre}\` : n, dob: '', genero: '', dir: '', id: '' }
}

type Seguro = {
  carrier: string; dir: string; payer: string | null; member: string; group: string; employer: string
  desde: string | null; hasta: string | null; release: boolean; assign: boolean
}
export const SEGUROS: Record<string, Seguro> = {
  delta: { carrier: 'Delta Dental PPO', dir: 'P.O. Box 1800, Alabaster, AL 35007', payer: 'DDAL01', member: 'DDAL-78451296', group: 'GRP-44210', employer: 'NorthStar Engineering Inc.', desde: '2025-01-01', hasta: null, release: true, assign: true },
  cigna: { carrier: 'Cigna Dental', dir: 'P.O. Box 188017, Chattanooga, TN 37422', payer: null, member: 'CG-44120987', group: '88120', employer: '', desde: '2024-01-01', hasta: '2025-03-31', release: true, assign: true },
  aetna: { carrier: 'Aetna Dental', dir: '151 Farmington Ave, Hartford, CT 06156', payer: '60054', member: 'AET-55120', group: 'G-9921', employer: '', desde: '2024-01-01', hasta: null, release: true, assign: true },
  metlife: { carrier: 'MetLife Dental', dir: 'P.O. Box 981282, El Paso, TX 79998', payer: '65978', member: 'ML-20417', group: 'M-3381', employer: '', desde: '2024-01-01', hasta: null, release: true, assign: true },
}

type Especialidad = { code: string; name: string; primary: boolean; active: boolean }
type Provider = {
  name: string; npi: string; lic: string
  /** Habilitado como Primary Provider. */
  primary: boolean
  employee: 'active' | 'suspended' | 'terminated'
  billing: string; specs: Especialidad[]
  /** Signature on File (HU-14). */
  sig: boolean
}
const GENERAL: Especialidad = { code: '1223G0001X', name: 'General Practice', primary: true, active: true }
export const PROVIDERS: Record<string, Provider> = {
  sal: { name: 'Dr. Salgado', npi: '1942763810', lic: 'AL-DDS-45821', primary: true, employee: 'active', billing: 'smile', sig: true, specs: [{ code: '1223P0300X', name: 'Periodontics', primary: true, active: true }, { ...GENERAL, primary: false }] },
  pap: { name: 'Dr. Konstantinos Papadopoulos', npi: '1861234567', lic: 'AL-DDS-52210', primary: true, employee: 'active', billing: 'papa', sig: true, specs: [{ code: '1223S0112X', name: 'Oral and Maxillofacial Surgery', primary: true, active: true }] },
  /* No es Primary Provider: sus procedimientos resuelven con los candidatos de respaldo (HU-03). */
  mar: { name: 'Dr. Elena Martinez', npi: '1457382910', lic: 'AL-DDS-48802', primary: false, employee: 'active', billing: 'smile', sig: false, specs: [GENERAL] },
  chen: { name: 'Dr. Emily Chen', npi: '1790342281', lic: 'AL-DDS-39917', primary: true, employee: 'active', billing: 'smile', sig: true, specs: [GENERAL] },
  ruiz: { name: 'Dr. Ana Ruiz', npi: '1456789012', lic: 'AL-DDS-51203', primary: true, employee: 'active', billing: 'smile', sig: true, specs: [] },
}
type Billing = {
  name: string; npi: string; lic: string; taxType: 'TIN' | 'SSN'; tax: string; dir: string; tel: string; active: boolean
  /** De un provider (vale mientras sea Primary Provider y esté activo) o de la Location. */
  de?: string
}
export const BILLINGS: Record<string, Billing> = {
  smile: { name: 'Smile Group LLC', npi: '1568472936', lic: 'AL-BP-20418', taxType: 'TIN', tax: '•••••4567', dir: '500 Corporate Avenue, Birmingham, AL 35205', tel: '(205) 555-0188', active: true },
  papa: { name: 'Papadopoulos Oral Surgery PLLC', npi: '1861234567', lic: 'AL-BP-33107', taxType: 'TIN', tax: '•••••8821', dir: '88 Dexter Avenue, Montgomery, AL 36104', tel: '(334) 555-0120', active: false, de: 'pap' },
  north: { name: 'Los Angeles North Office LLC', npi: '1556677889', lic: 'CA-BP-70122', taxType: 'TIN', tax: '•••••2210', dir: '450 N Figueroa St, Los Angeles, CA 90012', tel: '(213) 555-0199', active: true },
}

/* Insurance Defaults de la Location (CON-1173) con los que se resuelven Billing profile y Treating provider. */
export const DEFAULTS = {
  billMode: 'PROCEDURES' as 'PROCEDURES' | 'PROFILE', fixedBill: 'smile', altBill: 'smile' as string | null,
  provMode: 'PROCEDURES' as 'PROCEDURES' | 'PROVIDER', fixedProv: 'sal', usePatient: true, altProv: 'chen' as string | null,
}
const PRIMARY_DEL_PACIENTE: string | null = 'sal'
export const LUGAR_INICIAL = 'pos-11'

export const DX: Record<string, string> = {
  'K05.30': 'Chronic periodontitis, unspecified', 'K01.1': 'Impacted teeth',
  'K08.109': 'Complete loss of teeth, unspecified cause, unspecified class',
  'K08.101': 'Complete loss of teeth due to trauma, class I', 'K04.7': 'Periapical abscess without sinus',
  'K02.52': 'Dental caries on pit and fissure surface penetrating into dentin', 'K05.10': 'Chronic gingivitis, plaque induced',
}

const P = (id: string, mov: string | undefined, fecha: string, codigo: string, desc: string, fee: number, provider: string, dx: string[], o: Partial<Procedimiento> = {}): Procedimiento =>
  ({ id, paciente: 'John Smith', mov, fecha, codigo, desc, diente: '', sup: '', area: '', cant: 1, fee, provider, seguro: 'delta', est: true, dx, ...o })
export const PROCEDIMIENTOS: Procedimiento[] = [
  P('P1', 'm21', '2025-04-16', 'D4260', 'Osseous surgery – four or more contiguous teeth per quadrant', 2340, 'sal', ['K05.30', 'K05.10'], { area: '10' }),
  P('P2', 'm20', '2025-04-14', 'D7240', 'Removal of impacted tooth – completely bony, with unusual surgical complications', 1180, 'sal', ['K01.1'], { diente: '17' }),
  P('P3', 'm18', '2025-04-11', 'D6114', 'Implant/abutment supported fixed denture for edentulous arch – maxillary', 9850, 'pap', ['K08.109'], { area: '01' }),
  P('P4', 'm17', '2025-04-09', 'D6010', 'Surgical placement of implant body: endosteal implant, mandible', 4850, 'pap', ['K08.101'], { diente: '30', est: false }),
  P('P5', 'm14', '2025-04-07', 'D0220', 'Intraoral periapical – first image', 38, 'mar', ['K04.7'], { diente: '8' }),
  P('P6', 'm13', '2025-04-03', 'D4341', 'Periodontal scaling – per quadrant', 310, 'sal', ['K05.30'], { area: '10', seguro: 'cigna' }),
  P('P7', 'm12', '2025-03-31', 'D2392', 'Resin composite – two surfaces', 220, 'chen', ['K02.52'], { diente: '14', sup: 'MO' }),
  P('P8', 'm6', '2025-03-24', 'D2740', 'Crown – porcelain/ceramic', 1270, 'chen', ['K02.52'], { diente: '19' }),
  P('P9', 'm2', '2025-03-17', 'D1110', 'Prophylaxis – adult', 120, 'mar', ['K05.10']),
  P('P10', 'm1', '2025-03-17', 'D0120', 'Periodic oral evaluation', 85, 'mar', ['K05.10']),
  P('P11', 'm4', '2025-03-20', 'D0274', 'Bitewings – four radiographic images', 95, 'sal', ['K02.52']),
  /* Entró a un borrador antes de que terminara la cobertura: Generate claim lo frena (HU-08). */
  P('P12', undefined, '2025-04-02', 'D1206', 'Topical application of fluoride varnish', 45, 'chen', ['K02.52'], { seguro: 'cigna' }),
  /* Los de otros pacientes, para el Claims Manager (HU-13). */
  ...([
    ['Marco Rivera', 'D2750', 'Crown – porcelain fused to high noble metal', 1240, 'delta'], ['Sofia Chen', 'D2391', 'Resin-based composite – one surface, posterior', 380, 'cigna'],
    ['Daniel Ortiz', 'D1110', 'Prophylaxis – adult', 215, 'delta'], ['Thomas Davis', 'D3330', 'Endodontic therapy, molar tooth', 960, 'aetna'],
    ['Lena Park', 'D0150', 'Comprehensive oral evaluation', 150, 'metlife'], ['Mark Wilson', 'D6010', 'Surgical placement of implant body: endosteal implant', 2100, 'delta'],
    ['Sophia Johnson', 'D0274', 'Bitewings – four radiographic images', 75, 'cigna'], ['Robert Brown', 'D7210', 'Extraction, erupted tooth requiring removal of bone', 640, 'aetna'],
    ['Emily Clark', 'D4341', 'Periodontal scaling – per quadrant', 310, 'delta'],
  ] as const).map(([paciente, codigo, desc, fee, seguro], i) => P(\`Q\${i + 1}\`, undefined, '2025-03-10', codigo, desc, fee, 'chen', ['K02.52'], { paciente, seguro })),
]
export const procDe = (id: string) => PROCEDIMIENTOS.find((p) => p.id === id)!

export const extraVacio = (): Extra => ({ ortho: false, orthoDate: '', orthoMonths: '', prosth: false, prosthDate: '', from: 'NONE', accDate: '', accState: '', lastSrp: '' })
const C = (id: number, numero: number | null, sede: string, lineas: string[], creado: string, generado: string | null, o: Partial<Claim> = {}): Claim => {
  const p = procDe(lineas[0]!)
  return {
    id, numero, estado: numero ? 'GENERATED' : 'DRAFT', sede, paciente: p.paciente, seguro: p.seguro, billing: 'smile', provider: 'chen', especialidad: null,
    lugar: LUGAR_INICIAL, lineas, dx: p.dx.slice(0, 1), extra: extraVacio(), faltantes: { on: false, piezas: [] }, adjuntos: [], remarks: '', creado, generado, foto: null, ...o,
  }
}
/* Borradores y claims de arranque: 5 generado, 7 editable, 8 de otra Location, 11 con valores sin resolver y 12 con
   la cobertura vencida. */
export const CLAIMS_INICIALES: Claim[] = [
  C(5, 5, 'Abril', ['P7'], '2026-12-01', '2026-12-02'),
  C(7, null, 'Abril', ['P5'], '2026-12-08', null, { provider: 'sal' }),
  C(8, null, 'Northgate Clinic', ['P10'], '2026-12-05', null),
  C(11, null, 'Abril', ['P11'], '2026-12-04', null, {
    billing: null, provider: null, lugar: '',
    avisoBilling: 'The billing profile set in Insurance Defaults is not available. Select a billing profile.',
    avisoProvider: 'The patient has no eligible Primary Provider. Select a treating provider.',
  }),
  C(12, null, 'Abril', ['P12'], '2026-12-03', null),
  C(31, 9, 'Abril', ['Q1'], '2026-12-03', '2026-12-04'), C(32, 8, 'Abril', ['Q2'], '2026-12-02', '2026-12-02'),
  C(33, null, 'Abril', ['Q3'], '2026-12-02', null), C(34, 6, 'Abril', ['Q4'], '2026-11-28', '2026-11-29'),
  C(35, null, 'Abril', ['Q5'], '2026-11-27', null), C(36, 4, 'Abril', ['Q6'], '2026-11-20', '2026-11-21'),
  C(37, 3, 'Abril', ['Q7'], '2026-11-18', '2026-11-18'), C(38, 2, 'Bayside Dental', ['Q8'], '2026-11-10', '2026-11-12'),
  C(39, null, 'Bayside Dental', ['Q9'], '2026-11-02', null),
]

/* ── Elegibilidad de un procedimiento para un claim nuevo (HU-02) ── */
export type Elegibilidad = { ver: boolean; ok?: boolean; motivo?: string }
export function elegibilidad(p: Procedimiento, claims: Claim[]): Elegibilidad {
  const c = claims.find((x) => x.lineas.includes(p.id) && x.seguro === p.seguro)
  if (c) return c.estado === 'GENERATED' ? { ver: false } : { ver: true, ok: false, motivo: 'Included in a draft claim.' }
  if (!p.est) return { ver: false }
  const s = SEGUROS[p.seguro]!
  if (s.hasta && p.fecha > s.hasta) return { ver: true, ok: false, motivo: \`\${s.carrier} coverage ended on \${fechaUS(s.hasta)}, before the service date (\${fechaUS(p.fecha)}).\` }
  if (s.desde && p.fecha < s.desde) return { ver: true, ok: false, motivo: \`\${s.carrier} coverage starts on \${fechaUS(s.desde)}, after the service date (\${fechaUS(p.fecha)}).\` }
  return { ver: true, ok: true }
}

/* ── Resolución de Billing profile y Treating provider (HU-03) ── */
const tieneEspecialidad = (id: string | null) => !!id && PROVIDERS[id]!.specs.some((s) => s.active)
const treatingElegible = (id: string | null) => !!id && PROVIDERS[id]!.primary && tieneEspecialidad(id)
export function billingElegible(id: string | null) {
  const b = id ? BILLINGS[id] : null
  if (!b || !b.active) return false
  const q = b.de ? PROVIDERS[b.de]! : null
  return !q || (q.primary && q.employee === 'active')
}
/** \`primero\`: salió del primer candidato; si no, \`porque\` y \`origen\` explican el reemplazo (ⓘ). */
export type Resuelto = { id: string | null; primero?: boolean; porque?: string; origen?: string; causa?: string }
type Candidato = { k: 'proc' | 'fixed' | 'patient' | 'alt'; id: string | null; provider?: string; origen?: string }

function resolverBilling(p: Procedimiento): Resuelto {
  const cands: Candidato[] = DEFAULTS.billMode === 'PROFILE'
    ? [{ k: 'fixed', id: DEFAULTS.fixedBill }]
    : [{ k: 'proc', id: PROVIDERS[p.provider]!.billing, provider: p.provider }, { k: 'alt', id: DEFAULTS.altBill, origen: 'the alternate billing profile set in Insurance Defaults' }]
  let ultimo: { corto: string; largo: string } | null = null
  for (const [i, c] of cands.entries()) {
    if (c.k === 'alt' && !c.id) continue
    const q = c.provider ? PROVIDERS[c.provider]! : null
    if (q ? q.primary && billingElegible(c.id) : billingElegible(c.id)) return { id: c.id, primero: i === 0, porque: ultimo?.corto, origen: c.origen }
    const base = !q ? 'The billing profile set in Insurance Defaults is not available.'
      : !q.primary ? \`\${q.name} is not a Primary Provider, so no billing profile is available.\` : \`The billing profile of \${q.name} is inactive.\`
    ultimo = { corto: base, largo: \`\${base} Select a billing profile.\` }
  }
  return { id: null, causa: ultimo?.largo ?? 'The billing profile set in Insurance Defaults is not available. Select a billing profile.' }
}
function resolverTreating(p: Procedimiento): Resuelto {
  const cands: Candidato[] = DEFAULTS.provMode === 'PROVIDER' ? [{ k: 'fixed', id: DEFAULTS.fixedProv }] : [
    { k: 'proc', id: p.provider },
    ...(DEFAULTS.usePatient ? [{ k: 'patient' as const, id: PRIMARY_DEL_PACIENTE, origen: "the patient's Primary Provider" }] : []),
    ...(DEFAULTS.altProv ? [{ k: 'alt' as const, id: DEFAULTS.altProv, origen: 'the alternate provider set in Insurance Defaults' }] : []),
  ]
  let ultimo: { corto: string; largo: string } | null = null
  for (const [i, c] of cands.entries()) {
    if (treatingElegible(c.id)) return { id: c.id, primero: i === 0, porque: ultimo?.corto, origen: c.origen }
    const q = c.k === 'proc' && c.id ? PROVIDERS[c.id]! : null
    ultimo = q
      ? (!q.primary
        ? { corto: \`\${q.name} is not a Primary Provider.\`, largo: \`\${q.name} is not a Primary Provider, so this provider cannot be the treating provider. Select a treating provider.\` }
        : { corto: \`\${q.name} has no active specialty.\`, largo: \`\${q.name} has no active specialty. Select a treating provider.\` })
      : c.k === 'patient'
        ? { corto: 'The patient has no eligible Primary Provider.', largo: 'The patient has no eligible Primary Provider. Select a treating provider.' }
        : { corto: 'The treating provider set in Insurance Defaults is not available.', largo: 'The treating provider set in Insurance Defaults is not available. Select a treating provider.' }
  }
  return { id: null, causa: ultimo!.largo }
}

/** Un claim por seguro + billing profile + treating provider, de hasta 10 líneas (HU-03). */
export type Grupo = { seguro: string; billing: Resuelto; provider: Resuelto; lista: Procedimiento[] }
export function agrupar(ids: string[]): Grupo[] {
  const mapa = new Map<string, { p: Procedimiento; b: Resuelto; t: Resuelto }[]>()
  ids.map(procDe).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id.localeCompare(b.id)).forEach((p) => {
    const b = resolverBilling(p), t = resolverTreating(p)
    const k = [p.seguro, b.id, t.id].join('|')
    mapa.set(k, [...(mapa.get(k) ?? []), { p, b, t }])
  })
  const out: Grupo[] = []
  mapa.forEach((items) => {
    for (let i = 0; i < items.length; i += MAX_LINEAS) {
      const tanda = items.slice(i, i + MAX_LINEAS)
      out.push({
        seguro: tanda[0]!.p.seguro,
        billing: tanda.find((x) => x.b.id && !x.b.primero)?.b ?? tanda[0]!.b,
        provider: tanda.find((x) => x.t.id && !x.t.primero)?.t ?? tanda[0]!.t,
        lista: tanda.map((x) => x.p),
      })
    }
  })
  return out
}
/** El texto del ⓘ de un valor que salió de un candidato de respaldo. */
export const textoReemplazo = (r: Resuelto, nombre: string) => \`\${(r.porque ?? '').replace(/\\.$/, '')}. \${nombre}, \${r.origen}, was selected instead.\`

export function borradorDe(g: Grupo, id: number, sede: string): Claim {
  const dx: string[] = []
  g.lista.forEach((p) => p.dx.forEach((d) => { if (!dx.includes(d) && dx.length < MAX_DX) dx.push(d) }))
  return {
    id, numero: null, estado: 'DRAFT', sede, paciente: g.lista[0]!.paciente, seguro: g.seguro, billing: g.billing.id, provider: g.provider.id,
    avisoBilling: g.billing.causa ?? null, avisoProvider: g.provider.causa ?? null, especialidad: null, lugar: LUGAR_INICIAL,
    lineas: g.lista.map((p) => p.id), dx, extra: extraVacio(), faltantes: { on: false, piezas: [] }, adjuntos: [], remarks: '', creado: HOY, generado: null, foto: null,
  }
}

/* ── El borrador (HU-04 a HU-07) ── */
export const totalDe = (c: Claim) => c.lineas.reduce((s, id) => s + procDe(id).fee * procDe(id).cant, 0)
const especialidadPrincipal = (id: string) => { const s = PROVIDERS[id]!.specs.filter((x) => x.active); return s.find((x) => x.primary) ?? s[0] ?? null }
export function especialidadDe(c: Pick<Claim, 'provider' | 'especialidad'>) {
  if (!c.provider) return null
  return PROVIDERS[c.provider]!.specs.find((s) => s.code === c.especialidad && s.active) ?? especialidadPrincipal(c.provider)
}
/** Lo que se guarda al elegir una especialidad: null si es la principal. */
export const especialidadElegida = (provider: string, code: string) => (especialidadPrincipal(provider)?.code === code ? null : code)
export const dxVinculados = (c: Claim) => [...new Set(c.lineas.flatMap((id) => procDe(id).dx))]
export const punteros = (c: Claim, p: Procedimiento) => p.dx.filter((d) => c.dx.includes(d)).sort((a, b) => c.dx.indexOf(a) - c.dx.indexOf(b)).map((d) => LETRAS[c.dx.indexOf(d)]!)
export const lugarDe = (id: string) => PLACES.find((p) => p.id === id)
export const lugarInvalido = (c: Claim) => !lugarDe(c.lugar)?.active
export const rotuloLugar = (id: string) => { const l = lugarDe(id); return l ? \`\${l.name} — \${l.code}\` : '' }

export function problemaBilling(c: Claim): string | null {
  if (!c.billing) return c.avisoBilling || 'The billing profile set in Insurance Defaults is not available. Select a billing profile.'
  const b = BILLINGS[c.billing]!
  if (!b.active) return b.de ? \`The billing profile of \${PROVIDERS[b.de]!.name} is inactive. Select a billing profile.\` : 'The billing profile is inactive. Select a billing profile.'
  return null
}
export function problemaProvider(c: Claim): string | null {
  if (!c.provider) return c.avisoProvider || 'The treating provider set in Insurance Defaults is not available. Select a treating provider.'
  const q = PROVIDERS[c.provider]!
  if (!q.primary) return \`\${q.name} is not a Primary Provider, so this provider cannot be the treating provider. Select a treating provider.\`
  if (!especialidadDe(c)) return \`\${q.name} has no active specialty. Select a treating provider.\`
  return null
}
/** Con algo de esto sin resolver, Generate claim queda apagado (HU-07). */
export const conflictos = (c: Claim) => [problemaBilling(c), problemaProvider(c), lugarInvalido(c) ? 'Select an active Place of Service.' : null].filter((x): x is string => !!x)
/** Los que se pueden elegir en Change treatment provider: Primary Provider con el empleado activo. */
export const PROVIDERS_ELEGIBLES = Object.keys(PROVIDERS).filter((k) => PROVIDERS[k]!.primary && PROVIDERS[k]!.employee === 'active')

export const ROTULO_EXTRA: Partial<Record<keyof Extra, string>> = {
  orthoDate: 'Date appliance placed', orthoMonths: 'Months of treatment remaining', prosthDate: 'Date of prior placement',
  accDate: 'Date of accident', accState: 'Auto accident state', lastSrp: 'Date last SRP',
}
/* Las fechas se escriben "MM / DD / YY" (DateTextField): un año mayor al actual es del siglo pasado. */
const fechaDe = (s: string) => {
  const m = /^(\\d{2}) \\/ (\\d{2}) \\/ (\\d{2})$/.exec(s)
  if (!m) return null
  const aa = +m[3]!, d = new Date((aa > new Date().getFullYear() % 100 ? 1900 : 2000) + aa, +m[1]! - 1, +m[2]!)
  return d.getMonth() === +m[1]! - 1 && d.getDate() === +m[2]! ? d : null
}
/** "04 / 16 / 25" → "04/16/2025", para el formulario del claim. */
export const fechaCampo = (s: string) => { const d = fechaDe(s); return d ? formatMDY(d) : '' }
/** Los errores de Additional information (HU-06). */
export function validarExtra(x: Extra): Partial<Record<keyof Extra, string>> {
  const e: Partial<Record<keyof Extra, string>> = {}
  const fecha = (k: keyof Extra) => {
    const v = x[k] as string
    if (!v) return
    const d = fechaDe(v)
    if (!d) e[k] = 'Enter a valid date.'
    else if (d > new Date()) e[k] = 'The date cannot be in the future.'
  }
  if (x.ortho) { fecha('orthoDate'); if (x.orthoMonths && !(/^\\d+$/.test(x.orthoMonths) && +x.orthoMonths <= 99)) e.orthoMonths = 'Enter a whole number between 0 and 99.' }
  if (x.prosth) fecha('prosthDate')
  if (x.from !== 'NONE') fecha('accDate')
  if (x.from === 'AUTO_ACCIDENT' && x.accState && !/^[A-Za-z]{2}$/.test(x.accState)) e.accState = 'Enter a valid state code.'
  fecha('lastSrp')
  return e
}
/** Lo que impide generar aunque las cards estén resueltas (HU-08): la cobertura a la fecha de cada línea. */
export function erroresDeGeneracion(c: Claim): string[] {
  const s = SEGUROS[c.seguro]!
  return c.lineas.map(procDe).flatMap((p) => (s.hasta && p.fecha > s.hasta ? [\`\${p.codigo}: \${s.carrier} coverage ended on \${fechaUS(s.hasta)}, before the service date (\${fechaUS(p.fecha)}).\`] : []))
}

/* ── Dientes faltantes (HU-12) ── */
export type HistoriaDiente = { fecha: string; provider: string; que: string; codigo: string; estado: string; sup: string; nota: string }
const h = (fecha: string, estado: string, nota = '-'): HistoriaDiente[] => [{ fecha, provider: 'Provider Pruebas', que: 'Tooth absent', codigo: '234948008', estado: estado.toUpperCase(), sup: '-', nota }]
export const FALTANTES: Record<number, { estado: string; historia: HistoriaDiente[] }> = {
  1: { estado: 'Treated', historia: h('09/12/2026', 'Treated') },
  5: { estado: 'Treated', historia: [...h('10/19/2026', 'Treated'), { fecha: '09/02/2026', provider: 'Provider Pruebas', que: 'Tooth extraction', codigo: 'D7140', estado: 'COMPLETED', sup: '-', nota: '-' }, { fecha: '08/20/2026', provider: 'Provider Pruebas', que: 'Periodontal abscess', codigo: '83412009', estado: 'ACTIVE', sup: '-', nota: '-' }] },
  12: { estado: 'Active', historia: h('11/03/2026', 'Active', 'Pending implant') },
  16: { estado: 'Treated', historia: h('07/15/2026', 'Treated') },
  17: { estado: 'Externally Treated', historia: h('06/02/2026', 'Externally Treated', 'Extracted elsewhere') },
  19: { estado: 'Externally Treated', historia: h('10/10/2026', 'Externally Treated', 'Extracted elsewhere') },
  24: { estado: 'No Treatment Needed', historia: h('05/21/2026', 'No Treatment Needed') },
  30: { estado: 'Patient Declined Treatment', historia: [...h('10/19/2026', 'Patient Declined Treatment', 'Declined bridge'), { fecha: '10/19/2026', provider: 'Provider Pruebas', que: 'Radicular cyst', codigo: '89988002', estado: 'ACTIVE', sup: '-', nota: '-' }] },
  32: { estado: 'Monitoring', historia: h('08/08/2026', 'Monitoring') },
}
export const PIEZAS_FALTANTES = Object.keys(FALTANTES).map(Number).sort((a, b) => a - b)

/* ── Adjuntos (HU-15 y HU-16) ── */
export const RADIOGRAFIAS = [
  { id: 'X1', fecha: '2025-04-07', nombre: 'Periapical – tooth 8', imagenes: [{ id: 'X1a', nombre: 'Image 1', mb: 1.4 }, { id: 'X1b', nombre: 'Image 2', mb: 1.3 }] },
  { id: 'X2', fecha: '2025-03-31', nombre: 'Bitewings – four images', imagenes: [{ id: 'X2a', nombre: 'BW right posterior', mb: 0.9 }, { id: 'X2b', nombre: 'BW left posterior', mb: 0.9 }, { id: 'X2c', nombre: 'BW right anterior', mb: 0.8 }, { id: 'X2d', nombre: 'BW left anterior', mb: 0.8 }] },
  { id: 'X3', fecha: '2025-02-10', nombre: 'Panoramic', imagenes: [{ id: 'X3a', nombre: 'Panoramic image', mb: 3.4 }] },
]
/* Los exámenes periodontales son los de Clinical Mode (examenesPerio): el claim adjunta uno de ésos. */
const isoDe = (f: string) => \`\${f.slice(6, 10)}-\${f.slice(0, 2)}-\${f.slice(3, 5)}\`
export const perios = () => listaExamenes().map((e) => ({ id: e.id, rotulo: e.fecha, fecha: isoDe(e.fecha), mb: 0.6, provider: '' }))
export function infoAdjunto(a: Adjunto) {
  if (a.tipo === 'perio') { const p = perios().find((x) => x.id === a.id) ?? { fecha: '', mb: 0.6, provider: '' }; return { nombre: 'Periodontal exam', fecha: p.fecha, mb: p.mb, provider: p.provider } }
  for (const x of RADIOGRAFIAS) { const i = x.imagenes.find((y) => y.id === a.id); if (i) return { nombre: \`\${x.nombre} – \${i.nombre}\`, fecha: x.fecha, mb: i.mb, provider: '' } }
  return { nombre: a.id, fecha: '', mb: 0, provider: '' }
}
export const pesoAdjuntos = (as: Adjunto[]) => as.reduce((s, a) => s + infoAdjunto(a).mb, 0)

/* ── La foto que se guarda al generar: de ahí sale el PDF y no cambia después (HU-08 y HU-09) ── */
export type Foto = {
  paciente: Paciente
  suscriptor: { nombre: string; dob: string; genero: string; rel: string; member: string; dir: string }
  seguro: Seguro
  billing: { nombre: string; npi: string; lic: string; tax: string; dir: string; tel: string }
  treating: { nombre: string; npi: string; lic: string; spec: string; sig: boolean; dir: string; tel: string }
  lugar: string
  total: number
  lineas: { fecha: string; area: string; diente: string; sup: string; codigo: string; desc: string; cant: number; fee: number; ptr: string }[]
  dx: string[]
  remarks: string
  extra: Extra
  faltantes: number[]
  adjuntos: boolean
}
export function fotoDe(c: Claim): Foto {
  const pac = pacienteDe(c.paciente), b = BILLINGS[c.billing!]!, q = PROVIDERS[c.provider!]!, s = datosSede(c.sede)
  return {
    paciente: pac,
    suscriptor: { nombre: pac.nombre, dob: pac.dob, genero: pac.genero, rel: 'Self', member: SEGUROS[c.seguro]!.member, dir: pac.dir },
    seguro: SEGUROS[c.seguro]!,
    billing: { nombre: b.name, npi: b.npi, lic: b.lic, tax: \`\${b.taxType} \${b.tax}\`, dir: b.dir, tel: b.tel },
    treating: { nombre: q.name, npi: q.npi, lic: q.lic, spec: especialidadDe(c)?.code ?? '', sig: q.sig, dir: s.dir, tel: s.tel },
    lugar: lugarDe(c.lugar)?.code ?? '',
    total: totalDe(c),
    lineas: c.lineas.map(procDe).map((p) => ({ fecha: p.fecha, area: p.area, diente: p.diente, sup: p.sup, codigo: p.codigo, desc: p.desc, cant: p.cant, fee: p.fee * p.cant, ptr: punteros(c, p).join('') })),
    dx: [...c.dx], remarks: c.remarks, extra: { ...c.extra }, faltantes: c.faltantes.on ? [...c.faltantes.piezas] : [],
    adjuntos: c.adjuntos.some((a) => a.tipo === 'image'),
  }
}
export const hoyUS = () => formatMDY(new Date())
`})))()}export{n,i as r,r as t};