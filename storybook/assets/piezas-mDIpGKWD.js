import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{l as n,r as ee}from"./chunk-62JRHF6Z-QSPpyyt6.js";import{n as r,t as i}from"./utils-D-bRdWGo.js";import{t as a}from"./jsx-runtime-DeHZSEgm.js";import{n as o,t as s}from"./switch-BG3Dm19a.js";import{n as c,r as l,s as u,t as te}from"./data-table-DxUKfkTH.js";import{n as ne,t as re}from"./calendar-days-aAv0FTpR.js";import{n as ie,t as ae}from"./calendar-range-CNufQ_2M.js";import{n as oe,t as d}from"./chevron-right-DkeuRWth.js";import{n as se,u as ce}from"./date-picker-CsKebq4b.js";import{n as f,t as p}from"./users-DciDZrSY.js";import{a as m,r as h}from"./button-BXS9HYAH.js";import{i as g,r as _}from"./pill-CJNWWgOs.js";import{a as v,r as y}from"./avatar-CJ_Xjozb.js";import{n as b,r as x}from"./tabs-HOkQ1aQ0.js";import{v as S,x as C}from"./form-Dn0Lz_sR.js";import{n as w,t as T}from"./TurnoCalendario-Dx63W46a.js";import{n as E,t as D}from"./empty-state-Cz6YCmvv.js";import{n as O,t as k}from"./checkbox-D7YGeKfH.js";import{At as A,Cr as j,Ht as M,Kp as N,Qn as P,Sr as F,Zn as le,_p as I,_r as L,an as R,dr as z,em as B,fr as V,gp as H,jt as U,qp as W,qt as ue,rn as de,tm as fe,vr as pe,xr as me,yr as G}from"./iframe-0Wsh3xvY.js";function K({pieza:e,id:t}){let n=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`div`,{inert:!0,className:i(`ds-muestra pointer-events-none relative flex h-[180px] justify-center overflow-hidden rounded-lg bg-surface-subtle p-4`,e.arriba?`items-start after:absolute after:inset-x-0 after:bottom-0 after:h-12 after:bg-gradient-to-t after:from-surface-subtle after:to-transparent`:`items-center`),children:e.muestra}),t?(0,Y.jsx)(H,{id:t,className:`mt-4 text-[20px] leading-tight font-semibold text-ink no-underline after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none`,children:e.titulo}):(0,Y.jsx)(`span`,{className:`mt-4 text-[20px] leading-tight font-semibold text-ink`,children:e.titulo}),(0,Y.jsx)(`span`,{className:`mt-2 flex-1 text-[14px] leading-relaxed text-ink-muted`,children:e.que}),(0,Y.jsxs)(`span`,{className:`mt-4 inline-flex items-center gap-0.5 text-[14px] font-medium text-dash-blue`,children:[`Learn more `,(0,Y.jsx)(d,{className:`size-4 transition-transform group-hover:translate-x-0.5`,"aria-hidden":!0})]})]});return(0,Y.jsx)(`div`,{className:i(`group relative flex min-w-0 flex-col rounded-xl border border-line bg-white p-4 transition-colors hover:border-ink-faint`,`has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-dash-blue`,e.ancho===2&&`sm:col-span-2`),children:n})}function q({indice:e,piezas:t=Q,inicial:n=7}){let[r,a]=(0,J.useState)(!1),o=t=>e?.find(e=>e.titulo===t.titulo&&e.seccion===t.seccion)?.id,s=r?t:t.slice(0,n);return(0,Y.jsx)(ee,{children:(0,Y.jsxs)(`div`,{className:`flex flex-col items-center gap-6`,children:[(0,Y.jsx)(`div`,{className:`grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4`,children:s.map(e=>(0,Y.jsx)(K,{pieza:e,id:o(e)},e.titulo))}),t.length>n&&(0,Y.jsxs)(`button`,{type:`button`,onClick:()=>a(e=>!e),"aria-expanded":r,className:`inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-4 text-[14px] font-medium text-ink transition-colors hover:bg-surface-muted`,children:[r?`View less`:`View more (${t.length-n})`,(0,Y.jsx)(d,{className:i(`size-4 transition-transform`,r?`-rotate-90`:`rotate-90`),"aria-hidden":!0})]})]})})}var J,Y,X,Z,Q;function $(){return($=e((()=>{J=t(),n(),ne(),ie(),oe(),fe(),W(),f(),m(),g(),x(),u(),j(),o(),O(),ce(),v(),E(),U(),C(),R(),P(),V(),ue(),w(),r(),I(),Y=a(),X=[{id:`1`,nombre:`Maria Abril Viola`,ini:`MV`,estado:`Active`,saldo:120},{id:`2`,nombre:`Noah James Smith`,ini:`NS`,estado:`Active`,saldo:0},{id:`3`,nombre:`Elias Aguirre`,ini:`EA`,estado:`Inactive`,saldo:48.5}],Z=[N,p,ae,B],Q=[{titulo:`Buttons`,seccion:`Components`,que:`Siete variantes y tres tamaños para toda acción.`,muestra:(0,Y.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[(0,Y.jsx)(h,{children:`Save`}),(0,Y.jsx)(h,{variant:`secondary`,children:`Cancel`}),(0,Y.jsx)(h,{variant:`destructive`,children:`Delete`})]})},{titulo:`Fields`,seccion:`Components`,que:`Texto, selección, fecha y búsqueda, con error y ayuda.`,muestra:(0,Y.jsx)(S,{label:`Patient name`,value:`Maria Abril Viola`,onChange:()=>{},className:`w-[230px]`})},{titulo:`Tables`,seccion:`Components`,que:`Buscar, filtrar, ordenar y achicar columnas, como en el Ledger.`,ancho:2,arriba:!0,muestra:(0,Y.jsx)(`div`,{className:`w-[460px] max-w-full`,children:(0,Y.jsx)(c,{rows:X,rowKey:e=>e.id,pageSize:3,columns:[{key:`p`,header:`Patient`,cell:e=>(0,Y.jsx)(l,{name:e.nombre,initials:e.ini})},{key:`e`,header:`Status`,width:110,cell:e=>(0,Y.jsx)(_,{tone:e.estado===`Active`?`success`:`neutral`,size:`sm`,children:e.estado})},{key:`s`,header:`Balance`,width:100,align:`right`,cell:e=>(0,Y.jsx)(te,{value:e.saldo})}]})})},{titulo:`Tabs`,seccion:`Components`,que:`Cambiar de vista dentro de un mismo bloque.`,muestra:(0,Y.jsx)(b,{tabs:[`Findings`,`Diagnostics`],value:`Findings`,onChange:()=>{},"aria-label":`Example`})},{titulo:`Pills`,seccion:`Components`,que:`El estado de algo, con seis tonos para toda la app.`,muestra:(0,Y.jsxs)(`div`,{className:`flex max-w-[220px] flex-wrap justify-center gap-1.5`,children:[(0,Y.jsx)(_,{tone:`success`,children:`Active`}),(0,Y.jsx)(_,{tone:`info`,children:`Booked`}),(0,Y.jsx)(_,{tone:`warning`,children:`No show`}),(0,Y.jsx)(_,{tone:`danger`,children:`Overdue`}),(0,Y.jsx)(_,{tone:`purple`,children:`In progress`})]})},{titulo:`Appointment cards`,seccion:`Components`,que:`Un turno en el Dashboard, Patients, el paciente y la agenda.`,muestra:(0,Y.jsxs)(`div`,{className:`flex w-[240px] flex-col gap-2`,children:[(0,Y.jsx)(M,{appt:{name:`Noah James`,initials:`NJ`,provider:`Dr. Elena Martinez`,operatory:`Operatory 2`,time:`10:00`},compact:!0}),(0,Y.jsx)(T,{evento:{start:10.5,patient:`Maria Abril Viola`,state:`Check-in`},forma:`chip`})]})},{titulo:`Patient menu`,seccion:`Components`,que:`El panel de la ficha del paciente: secciones, encuentro y datos.`,arriba:!0,muestra:(0,Y.jsx)(`div`,{className:`w-[218px] origin-top scale-[0.62]`,children:(0,Y.jsx)(le.Provider,{value:{collapsed:!1,encounter:`sinEmpezar`},children:(0,Y.jsx)(de,{name:`John Smith`,initials:`JS`,section:`Overview`,basePath:`/patients/john-smith`})})})},{titulo:`Colors`,seccion:`Foundations`,que:`Los tokens de color, leídos de index.css.`,muestra:(0,Y.jsx)(`div`,{className:`grid grid-cols-4 gap-2`,children:[`bg-dash-blue`,`bg-ink`,`bg-green`,`bg-amber`,`bg-dash-bad-fg`,`bg-purple-fg`,`bg-brand-tint`,`bg-surface-slate`].map(e=>(0,Y.jsx)(`span`,{className:i(`size-9 rounded-lg ring-1 ring-black/5`,e)},e))})},{titulo:`Page header`,seccion:`Components`,que:`Rastro, título, bajada y la acción principal de cada pantalla.`,muestra:(0,Y.jsxs)(`div`,{className:`flex w-[300px] flex-col gap-3`,children:[(0,Y.jsx)(A,{items:[{label:`Settings`,to:`/settings`},{label:`Accounts`}]}),(0,Y.jsx)(z,{titulo:`Accounts`,accion:(0,Y.jsx)(h,{size:`sm`,children:`Add`})})]})},{titulo:`Cards`,seccion:`Components`,que:`La caja que agrupa un bloque de información.`,muestra:(0,Y.jsxs)(L,{className:`w-[240px]`,children:[(0,Y.jsx)(me,{children:(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(F,{children:`Clinic hours`}),(0,Y.jsx)(G,{children:`When patients can book.`})]})}),(0,Y.jsx)(pe,{className:`text-[13px] text-ink-medium`,children:`Mon – Fri · 8:00 – 18:00`})]})},{titulo:`Navigation`,seccion:`Components`,que:`El menú lateral de la app: colapsado, expandido y su tooltip.`,muestra:(0,Y.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,Y.jsx)(`div`,{className:`flex flex-col items-center gap-1 rounded-xl border border-line bg-surface-subtle p-1.5`,children:Z.map((e,t)=>(0,Y.jsx)(`span`,{className:i(`flex size-7 items-center justify-center rounded-md`,t===2?`bg-dash-blue text-white`:`text-ink-medium`),children:(0,Y.jsx)(e,{className:`size-4`})},t))}),(0,Y.jsx)(`span`,{className:`rounded-md bg-ink px-2 py-1 text-[12px] font-medium text-white`,children:`Scheduling`})]})},{titulo:`Typography`,seccion:`Foundations`,que:`La escala de texto de la app, en Inter.`,muestra:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,Y.jsx)(`span`,{className:`text-[34px] leading-none font-bold text-ink`,children:`Aa`}),(0,Y.jsx)(`span`,{className:`text-2xl font-bold text-ink`,children:`Heading 24`}),(0,Y.jsx)(`span`,{className:`text-sm text-ink`,children:`Body 14 · Regular`}),(0,Y.jsx)(`span`,{className:`text-xs text-ink-muted`,children:`Caption 12`})]})},{titulo:`Radius and shadows`,seccion:`Foundations`,que:`Las esquinas y sombras de cards, paneles y menús.`,muestra:(0,Y.jsxs)(`div`,{className:`flex items-end gap-3`,children:[(0,Y.jsx)(`span`,{className:`size-14 rounded-md border border-line bg-white`}),(0,Y.jsx)(`span`,{className:`shadow-inner-card size-14 rounded-lg bg-white`}),(0,Y.jsx)(`span`,{className:`shadow-panel size-14 rounded-xl bg-white`})]})},{titulo:`Motion`,seccion:`Foundations`,que:`Tres velocidades, una curva y el fondo que viaja entre ítems.`,muestra:(0,Y.jsxs)(`div`,{className:`flex w-full flex-col gap-2`,children:[(0,Y.jsx)(`span`,{className:`h-2.5 w-1/4 rounded bg-dash-blue/40`}),(0,Y.jsx)(`span`,{className:`h-2.5 w-1/2 rounded bg-dash-blue/70`}),(0,Y.jsx)(`span`,{className:`h-2.5 w-3/4 rounded bg-dash-blue`})]})},{titulo:`Switch`,seccion:`Components`,que:`Prender o apagar una opción, con efecto inmediato.`,muestra:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-3 text-[13px] text-ink`,children:[(0,Y.jsxs)(`span`,{className:`flex items-center gap-3`,children:[(0,Y.jsx)(s,{defaultChecked:!0,"aria-label":`Reminders`}),` Send reminders`]}),(0,Y.jsxs)(`span`,{className:`flex items-center gap-3`,children:[(0,Y.jsx)(s,{"aria-label":`Online booking`}),` Online booking`]})]})},{titulo:`Checkbox`,seccion:`Components`,que:`Elegir una o varias opciones de una lista.`,muestra:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-2.5 text-[13px] text-ink`,children:[(0,Y.jsxs)(`span`,{className:`flex items-center gap-2.5`,children:[(0,Y.jsx)(k,{on:!0,onChange:()=>{},label:`Allergies`}),` Allergies`]}),(0,Y.jsxs)(`span`,{className:`flex items-center gap-2.5`,children:[(0,Y.jsx)(k,{on:!1,onChange:()=>{},label:`Diabetes`}),` Diabetes`]}),(0,Y.jsxs)(`span`,{className:`flex items-center gap-2.5`,children:[(0,Y.jsx)(k,{on:!0,onChange:()=>{},label:`Smoker`}),` Smoker`]})]})},{titulo:`DatePicker`,seccion:`Components`,que:`Elegir una fecha con el calendario.`,muestra:(0,Y.jsx)(se,{value:new Date(2025,2,12),onChange:()=>{}})},{titulo:`Avatar`,seccion:`Components`,que:`La foto o las iniciales de un paciente o del equipo.`,muestra:(0,Y.jsx)(`div`,{className:`flex -space-x-2`,children:[`MV`,`NS`,`EA`,`JS`].map(e=>(0,Y.jsx)(y,{initials:e,size:44,className:`ring-2 ring-white`},e))})},{titulo:`EmptyState`,seccion:`Components`,que:`Lo que se ve cuando todavía no hay nada.`,muestra:(0,Y.jsx)(`div`,{className:`w-[260px] origin-center scale-90`,children:(0,Y.jsx)(D,{icon:re,title:`No appointments today`,detail:`Your schedule is clear.`})})}],K.__docgenInfo={description:``,methods:[],displayName:`TarjetaPieza`,props:{pieza:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ titulo: string; seccion: Seccion; que: string; ancho?: 2; arriba?: boolean; muestra: ReactNode }`,signature:{properties:[{key:`titulo`,value:{name:`string`,required:!0}},{key:`seccion`,value:{name:`union`,raw:`'Foundations' | 'Components' | 'Patterns' | 'Content' | 'Modules' | 'Screens' | 'Resources' | 'Builder'`,elements:[{name:`literal`,value:`'Foundations'`},{name:`literal`,value:`'Components'`},{name:`literal`,value:`'Patterns'`},{name:`literal`,value:`'Content'`},{name:`literal`,value:`'Modules'`},{name:`literal`,value:`'Screens'`},{name:`literal`,value:`'Resources'`},{name:`literal`,value:`'Builder'`}],required:!0}},{key:`que`,value:{name:`string`,required:!0}},{key:`ancho`,value:{name:`literal`,value:`2`,required:!1}},{key:`arriba`,value:{name:`boolean`,required:!1}},{key:`muestra`,value:{name:`ReactNode`,required:!0}}]}},description:``},id:{required:!1,tsType:{name:`string`},description:``}}},q.__docgenInfo={description:``,methods:[],displayName:`Vitrina`,props:{indice:{required:!0,tsType:{name:`union`,raw:`Pagina[] | null`,elements:[{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  titulo: string
  seccion: Seccion
  /** Módulo o grupo: Dashboard, Scheduling, Screens… */
  grupo: string
  descripcion: string
  /** Sus ejemplos (stories), con el id de cada uno. */
  ejemplos: { nombre: string; id: string }[]
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`titulo`,value:{name:`string`,required:!0}},{key:`seccion`,value:{name:`union`,raw:`'Foundations' | 'Components' | 'Patterns' | 'Content' | 'Modules' | 'Screens' | 'Resources' | 'Builder'`,elements:[{name:`literal`,value:`'Foundations'`},{name:`literal`,value:`'Components'`},{name:`literal`,value:`'Patterns'`},{name:`literal`,value:`'Content'`},{name:`literal`,value:`'Modules'`},{name:`literal`,value:`'Screens'`},{name:`literal`,value:`'Resources'`},{name:`literal`,value:`'Builder'`}],required:!0}},{key:`grupo`,value:{name:`string`,required:!0},description:`Módulo o grupo: Dashboard, Scheduling, Screens…`},{key:`descripcion`,value:{name:`string`,required:!0}},{key:`ejemplos`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ nombre: string; id: string }`,signature:{properties:[{key:`nombre`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],raw:`{ nombre: string; id: string }[]`,required:!0},description:`Sus ejemplos (stories), con el id de cada uno.`}]}}],raw:`Pagina[]`},{name:`null`}]},description:``},piezas:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ titulo: string; seccion: Seccion; que: string; ancho?: 2; arriba?: boolean; muestra: ReactNode }`,signature:{properties:[{key:`titulo`,value:{name:`string`,required:!0}},{key:`seccion`,value:{name:`union`,raw:`'Foundations' | 'Components' | 'Patterns' | 'Content' | 'Modules' | 'Screens' | 'Resources' | 'Builder'`,elements:[{name:`literal`,value:`'Foundations'`},{name:`literal`,value:`'Components'`},{name:`literal`,value:`'Patterns'`},{name:`literal`,value:`'Content'`},{name:`literal`,value:`'Modules'`},{name:`literal`,value:`'Screens'`},{name:`literal`,value:`'Resources'`},{name:`literal`,value:`'Builder'`}],required:!0}},{key:`que`,value:{name:`string`,required:!0}},{key:`ancho`,value:{name:`literal`,value:`2`,required:!1}},{key:`arriba`,value:{name:`boolean`,required:!1}},{key:`muestra`,value:{name:`ReactNode`,required:!0}}]}}],raw:`Pieza[]`},description:``,defaultValue:{value:`[
  {
    titulo: 'Buttons', seccion: 'Components', que: 'Siete variantes y tres tamaños para toda acción.',
    muestra: (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button>Save</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </div>
    ),
  },
  {
    titulo: 'Fields', seccion: 'Components', que: 'Texto, selección, fecha y búsqueda, con error y ayuda.',
    muestra: <TextField label="Patient name" value="Maria Abril Viola" onChange={() => {}} className="w-[230px]" />,
  },
  {
    titulo: 'Tables', seccion: 'Components', que: 'Buscar, filtrar, ordenar y achicar columnas, como en el Ledger.', ancho: 2, arriba: true,
    muestra: (
      <div className="w-[460px] max-w-full">
        <DataTable
          rows={FILAS}
          rowKey={(f) => f.id}
          pageSize={3}
          columns={[
            { key: 'p', header: 'Patient', cell: (f) => <PersonCell name={f.nombre} initials={f.ini} /> },
            { key: 'e', header: 'Status', width: 110, cell: (f) => <Pill tone={f.estado === 'Active' ? 'success' : 'neutral'} size="sm">{f.estado}</Pill> },
            { key: 's', header: 'Balance', width: 100, align: 'right', cell: (f) => <AmountCell value={f.saldo} /> },
          ]}
        />
      </div>
    ),
  },
  {
    titulo: 'Tabs', seccion: 'Components', que: 'Cambiar de vista dentro de un mismo bloque.',
    muestra: <Tabs tabs={['Findings', 'Diagnostics']} value="Findings" onChange={() => {}} aria-label="Example" />,
  },
  {
    titulo: 'Pills', seccion: 'Components', que: 'El estado de algo, con seis tonos para toda la app.',
    muestra: (
      <div className="flex max-w-[220px] flex-wrap justify-center gap-1.5">
        <Pill tone="success">Active</Pill>
        <Pill tone="info">Booked</Pill>
        <Pill tone="warning">No show</Pill>
        <Pill tone="danger">Overdue</Pill>
        <Pill tone="purple">In progress</Pill>
      </div>
    ),
  },
  {
    titulo: 'Appointment cards', seccion: 'Components', que: 'Un turno en el Dashboard, Patients, el paciente y la agenda.',
    muestra: (
      <div className="flex w-[240px] flex-col gap-2">
        <AppointmentCard appt={{ name: 'Noah James', initials: 'NJ', provider: 'Dr. Elena Martinez', operatory: 'Operatory 2', time: '10:00' }} compact />
        <TurnoCalendario evento={{ start: 10.5, patient: 'Maria Abril Viola', state: 'Check-in' }} forma="chip" />
      </div>
    ),
  },
  {
    titulo: 'Patient menu', seccion: 'Components', que: 'El panel de la ficha del paciente: secciones, encuentro y datos.', arriba: true,
    muestra: (
      <div className="w-[218px] origin-top scale-[0.62]">
        <PatientMenuPreview.Provider value={{ collapsed: false, encounter: 'sinEmpezar' }}>
          <PatientSidePanel name="John Smith" initials="JS" section="Overview" basePath="/patients/john-smith" />
        </PatientMenuPreview.Provider>
      </div>
    ),
  },
  {
    titulo: 'Colors', seccion: 'Foundations', que: 'Los tokens de color, leídos de index.css.',
    muestra: (
      <div className="grid grid-cols-4 gap-2">
        {['bg-dash-blue', 'bg-ink', 'bg-green', 'bg-amber', 'bg-dash-bad-fg', 'bg-purple-fg', 'bg-brand-tint', 'bg-surface-slate'].map((c) => (
          <span key={c} className={cn('size-9 rounded-lg ring-1 ring-black/5', c)} />
        ))}
      </div>
    ),
  },
  {
    titulo: 'Page header', seccion: 'Components', que: 'Rastro, título, bajada y la acción principal de cada pantalla.',
    muestra: (
      <div className="flex w-[300px] flex-col gap-3">
        <Breadcrumb items={[{ label: 'Settings', to: '/settings' }, { label: 'Accounts' }]} />
        <SettingsPageHeader titulo="Accounts" accion={<Button size="sm">Add</Button>} />
      </div>
    ),
  },
  {
    titulo: 'Cards', seccion: 'Components', que: 'La caja que agrupa un bloque de información.',
    muestra: (
      <Card className="w-[240px]">
        <CardHeader>
          <div>
            <CardTitle>Clinic hours</CardTitle>
            <CardDescription>When patients can book.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="text-[13px] text-ink-medium">Mon – Fri · 8:00 – 18:00</CardContent>
      </Card>
    ),
  },
  {
    titulo: 'Navigation', seccion: 'Components', que: 'El menú lateral de la app: colapsado, expandido y su tooltip.',
    muestra: (
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center gap-1 rounded-xl border border-line bg-surface-subtle p-1.5">
          {RIEL.map((Icono, i) => (
            <span key={i} className={cn('flex size-7 items-center justify-center rounded-md', i === 2 ? 'bg-dash-blue text-white' : 'text-ink-medium')}>
              <Icono className="size-4" />
            </span>
          ))}
        </div>
        <span className="rounded-md bg-ink px-2 py-1 text-[12px] font-medium text-white">Scheduling</span>
      </div>
    ),
  },
  {
    titulo: 'Typography', seccion: 'Foundations', que: 'La escala de texto de la app, en Inter.',
    muestra: (
      <div className="flex flex-col gap-1">
        <span className="text-[34px] leading-none font-bold text-ink">Aa</span>
        <span className="text-2xl font-bold text-ink">Heading 24</span>
        <span className="text-sm text-ink">Body 14 · Regular</span>
        <span className="text-xs text-ink-muted">Caption 12</span>
      </div>
    ),
  },
  {
    titulo: 'Radius and shadows', seccion: 'Foundations', que: 'Las esquinas y sombras de cards, paneles y menús.',
    muestra: (
      <div className="flex items-end gap-3">
        <span className="size-14 rounded-md border border-line bg-white" />
        <span className="shadow-inner-card size-14 rounded-lg bg-white" />
        <span className="shadow-panel size-14 rounded-xl bg-white" />
      </div>
    ),
  },
  {
    titulo: 'Motion', seccion: 'Foundations', que: 'Tres velocidades, una curva y el fondo que viaja entre ítems.',
    muestra: (
      <div className="flex w-full flex-col gap-2">
        <span className="h-2.5 w-1/4 rounded bg-dash-blue/40" />
        <span className="h-2.5 w-1/2 rounded bg-dash-blue/70" />
        <span className="h-2.5 w-3/4 rounded bg-dash-blue" />
      </div>
    ),
  },
  {
    titulo: 'Switch', seccion: 'Components', que: 'Prender o apagar una opción, con efecto inmediato.',
    muestra: (
      <div className="flex flex-col gap-3 text-[13px] text-ink">
        <span className="flex items-center gap-3"><Switch defaultChecked aria-label="Reminders" /> Send reminders</span>
        <span className="flex items-center gap-3"><Switch aria-label="Online booking" /> Online booking</span>
      </div>
    ),
  },
  {
    titulo: 'Checkbox', seccion: 'Components', que: 'Elegir una o varias opciones de una lista.',
    muestra: (
      <div className="flex flex-col gap-2.5 text-[13px] text-ink">
        <span className="flex items-center gap-2.5"><Checkbox on onChange={() => {}} label="Allergies" /> Allergies</span>
        <span className="flex items-center gap-2.5"><Checkbox on={false} onChange={() => {}} label="Diabetes" /> Diabetes</span>
        <span className="flex items-center gap-2.5"><Checkbox on onChange={() => {}} label="Smoker" /> Smoker</span>
      </div>
    ),
  },
  {
    titulo: 'DatePicker', seccion: 'Components', que: 'Elegir una fecha con el calendario.',
    muestra: <DatePicker value={new Date(2025, 2, 12)} onChange={() => {}} />,
  },
  {
    titulo: 'Avatar', seccion: 'Components', que: 'La foto o las iniciales de un paciente o del equipo.',
    muestra: (
      <div className="flex -space-x-2">
        {['MV', 'NS', 'EA', 'JS'].map((t) => <Avatar key={t} initials={t} size={44} className="ring-2 ring-white" />)}
      </div>
    ),
  },
  {
    titulo: 'EmptyState', seccion: 'Components', que: 'Lo que se ve cuando todavía no hay nada.',
    muestra: <div className="w-[260px] origin-center scale-90"><EmptyState icon={CalendarDays} title="No appointments today" detail="Your schedule is clear." /></div>,
  },
]`,computed:!1}},inicial:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`7`,computed:!1}}}}})))()}export{$ as i,K as n,q as r,Q as t};