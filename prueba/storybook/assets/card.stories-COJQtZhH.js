import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./dist-BKhs5yhL.js";import{n as r,t as i}from"./utils-D-bRdWGo.js";import{t as a}from"./jsx-runtime-DeHZSEgm.js";import{n as o,t as s}from"./ellipsis-vertical-CPfIlQ5Q.js";import{a as c,r as l}from"./button-CTFqj8Pa.js";import{i as ee,n as te,r as u,t as ne}from"./SettingsSectionCard-CuY72996.js";import{S as d,w as re,x as f}from"./estilos-Cnh9IcHd.js";import{i as p,t as m}from"./primitives-DTiaRMME.js";import{h,v as g,x as _}from"./form-BcQ56u25.js";import{ar as v,cr as y,ir as b,lr as x,nt as S,or as C,sr as w,tt as ie,ur as T}from"./iframe-DyNzuf3B.js";import{d as E,f as ae,i as D,l as O,m as oe,t as k}from"./kit-Di92TvVK.js";import{n as se,t as ce}from"./AppointmentCard.stories-C929wvA8.js";import{n as le,t as A}from"./PendingTaskCard.stories-CDgDeBrW.js";import{n as j,t as M}from"./StatCard.stories-CyRf27bi.js";import{n as N,t as P}from"./PatientAppointmentCard.stories-DomA2v7F.js";import{n as F,t as I}from"./PatientCard.stories-B14h_cfB.js";function L({title:e,description:t,action:n,content:r,footer:a,state:o,width:c}){return(0,B.jsxs)(b,{style:{width:c},className:i(o===`hover`&&`hover:ring-dash-blue/40 pseudo-hover cursor-pointer transition-shadow hover:ring-1`,o===`selected`&&`ring-dash-blue ring-2`),children:[(0,B.jsxs)(y,{children:[(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(x,{children:e}),t&&(0,B.jsx)(C,{children:t})]}),n===`button`&&(0,B.jsx)(l,{variant:`link`,size:`sm`,children:`Edit`}),n===`menu`&&(0,B.jsx)(l,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Actions`,children:(0,B.jsx)(s,{})})]}),(0,B.jsx)(v,{children:r}),a&&(0,B.jsxs)(w,{children:[(0,B.jsx)(l,{variant:`secondary`,size:`md`,children:`Cancel`}),(0,B.jsx)(l,{size:`md`,children:`Save`})]})]})}function R({nombre:e,children:t,className:n}){return(0,B.jsxs)(`div`,{className:i(`relative outline outline-1 outline-dashed outline-dash-blue/50 -outline-offset-1`,n),children:[(0,B.jsx)(`span`,{className:`bg-dash-blue absolute -top-2 right-2 rounded px-1.5 text-[10px] leading-4 font-semibold text-white`,children:e}),t]})}function z({nombre:e,children:t,selector:n}){let{ref:r,m:i}=oe(n);return(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:e}),(0,B.jsx)(`td`,{children:(0,B.jsx)(`div`,{ref:r,children:t})}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:i?.radio}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:i?.borde}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:i?.padding})]})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),o(),ee(),c(),T(),_(),ae(),p(),re(),j(),se(),S(),le(),F(),N(),te(),r(),B=a(),V={title:`Components/Text and data display/Cards`,component:b,parameters:{layout:`padded`,docs:{description:{component:[`Una **card** es la caja blanca que agrupa **un solo tema** sobre el fondo gris de la pantalla: los datos de contacto de un paciente, un número del día, una cita. Sirve para separar bloques y que la pantalla se lea por partes.`,``,"**Partes** (`@/components/ui/card`): `Card` (la caja) · `CardHeader` con `CardTitle` y `CardDescription` · `CardContent` · `CardFooter` para las acciones.",``,"**Dos superficies, en toda la app:** la card que va sobre el fondo gris lleva **sombra y no borde** (`Card`, `TARJETA_PANEL`, como los paneles del Dashboard); la card que va **adentro** de otra lleva un stroke de medio pixel en gris tenue y sombra suave (`InnerCard`, `TARJETA_INTERNA`). Las tablas y la grilla del calendario mantienen su borde.",``,`**Probalo:** en *Playground* armá tu card desde *Controls*: título, bajada, acción, contenido, pie y estado.`].join(`
`)}}},args:{title:`Contact information`,description:`How the clinic reaches the patient.`,action:`button`,content:`sarah.stone@mail.com · (555) 010-2233`,footer:!1,state:`default`,width:380},argTypes:{title:{control:`text`,description:`Título de la card.`},description:{control:`text`,description:`Bajada debajo del título. Vacía = sin bajada.`},action:{control:`inline-radio`,options:[`none`,`button`,`menu`],description:`Acción arriba a la derecha.`},content:{control:`text`,description:`Contenido.`},footer:{control:`boolean`,description:`Pie con Cancel y Save.`},state:{control:`inline-radio`,options:[`default`,`hover`,`selected`],description:`hover: la card entera es clickeable. selected: está elegida.`},width:{control:{type:`range`,min:240,max:640,step:20},description:`Ancho en px.`}},decorators:[e=>(0,B.jsx)(`div`,{className:`bg-page-background rounded-xl p-6`,children:(0,B.jsx)(e,{})})]},H={render:e=>(0,B.jsx)(L,{...e})},U={parameters:{controls:{disable:!0}},render:()=>(0,B.jsxs)(b,{className:`w-[420px]`,children:[(0,B.jsx)(R,{nombre:`CardHeader`,children:(0,B.jsxs)(y,{className:`pb-1`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(R,{nombre:`CardTitle`,className:`inline-block`,children:(0,B.jsx)(x,{children:`Contact information`})}),(0,B.jsx)(C,{children:`How the clinic reaches the patient.`})]}),(0,B.jsx)(l,{variant:`link`,size:`sm`,children:`Edit`})]})}),(0,B.jsx)(R,{nombre:`CardContent`,children:(0,B.jsx)(v,{children:`sarah.stone@mail.com · (555) 010-2233`})}),(0,B.jsx)(R,{nombre:`CardFooter`,children:(0,B.jsxs)(w,{children:[(0,B.jsx)(l,{variant:`secondary`,size:`md`,children:`Cancel`}),(0,B.jsx)(l,{size:`md`,children:`Save`})]})})]})},{Default:W}=t(M),{Default:G}=t(ce),{Default:K}=t(A),{Active:q}=t(I),{Booked:J}=t(P),Y=[{nombre:`SettingsSectionCard`,uso:`One section of Settings on its home page. The whole card is the link.`,ancho:320,nodo:(0,B.jsx)(ne,{to:`/settings/accounts`,icon:u,title:`Accounts`,description:`Manage your account and their access.`})},{nombre:`SectionCard`,uso:`A block of a form: groups related fields under a title.`,ancho:340,nodo:(0,B.jsx)(h,{title:`General`,children:(0,B.jsx)(g,{label:`Name`,placeholder:`Name`})})},{nombre:`StatCard`,uso:`One number of the day with its change.`,ancho:260,nodo:(0,B.jsx)(W,{})},{nombre:`AppointmentCard`,uso:`One appointment in the dashboard list.`,ancho:360,nodo:(0,B.jsx)(G,{})},{nombre:`OperatoryCard`,uso:`One room and who is in it.`,ancho:300,nodo:(0,B.jsx)(ie,{room:{name:`Operatory 2`,status:`Available`,patientsToday:4,provider:`Daniel Anderson`}})},{nombre:`PendingTaskCard`,uso:`A task that is waiting for someone.`,ancho:320,nodo:(0,B.jsx)(K,{})},{nombre:`PatientCard`,uso:`A patient in the mobile list.`,ancho:340,nodo:(0,B.jsx)(q,{})},{nombre:`PatientAppointmentCard`,uso:`One appointment in the Patient Dashboard. Same card as the appointment requests in Scheduling (TarjetaTurno): bar and pill in the status color.`,ancho:280,nodo:(0,B.jsx)(J,{})}],X={name:`Cards in the app`,parameters:{controls:{disable:!0}},render:()=>(0,B.jsx)(D,{children:(0,B.jsx)(`div`,{className:`grid grid-cols-1 gap-6 md:grid-cols-2`,children:Y.map(e=>(0,B.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,B.jsx)(`p`,{className:`text-[13px] font-semibold`,children:e.nombre}),(0,B.jsx)(`p`,{className:`text-[12px] text-ink-muted`,children:e.uso}),(0,B.jsx)(`div`,{style:{width:e.ancho,maxWidth:`100%`},children:e.nodo})]},e.nombre))})})},Z={parameters:{controls:{disable:!0}},render:()=>(0,B.jsxs)(D,{children:[(0,B.jsx)(k,{titulo:`Box`,nota:`Medidas leídas de la card dibujada.`,children:(0,B.jsxs)(O,{encabezado:[`Part`,`Sample`,`Radius`,`Border`,`Padding`],minimo:640,children:[(0,B.jsx)(z,{nombre:`Card`,children:(0,B.jsx)(b,{className:`h-12 w-40`})}),(0,B.jsx)(z,{nombre:`CardHeader`,selector:`:scope > div > div`,children:(0,B.jsx)(b,{className:`w-40`,children:(0,B.jsx)(y,{children:(0,B.jsx)(x,{children:`Title`})})})}),(0,B.jsx)(z,{nombre:`CardContent`,selector:`:scope > div > div`,children:(0,B.jsx)(b,{className:`w-40`,children:(0,B.jsx)(v,{children:`Content`})})}),(0,B.jsx)(z,{nombre:`CardFooter`,selector:`:scope > div > div`,children:(0,B.jsx)(b,{className:`w-40`,children:(0,B.jsx)(w,{children:(0,B.jsx)(l,{size:`sm`,children:`Save`})})})})]})}),(0,B.jsxs)(k,{titulo:`Card on the page`,nota:`La card que va sobre el fondo gris, en toda la app (Card, TARJETA_PANEL en lib/estilos, la Card de Settings y SectionCard): los paneles del Dashboard, el Patient Dashboard y las pantallas del paciente, Clinical Mode, Billing, Help, Notifications y Settings. Blanca, con sombra y sin borde. Con el mouse encima o elegida, un anillo azul en vez de un borde.`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap gap-4 rounded-lg bg-page-background p-6`,children:[(0,B.jsx)(`div`,{className:`${d} flex h-24 w-56 items-center justify-center text-[12px] text-ink-muted`,children:`Card on the page`}),(0,B.jsxs)(`div`,{className:`${d} flex w-72 flex-col gap-3 p-4`,children:[(0,B.jsx)(`span`,{className:`text-[12px] font-semibold text-ink`,children:`With cards inside`}),(0,B.jsx)(m,{className:`h-10`}),(0,B.jsx)(m,{className:`h-10`})]})]}),(0,B.jsxs)(O,{encabezado:[`Part`,`Value`],minimo:560,children:[(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Background`}),(0,B.jsx)(`td`,{children:(0,B.jsx)(E,{nombre:`white`})})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Border`}),(0,B.jsx)(`td`,{children:`None`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Shadow`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`shadow-panel · 0 1px 2px rgb(16 24 40 / 6%), 0 1px 3px rgb(16 24 40 / 8%). Almost flat: only the contact shadow that marks the edge. The Dashboard numbers use it too`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Radius`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`8px`})]})]})]}),(0,B.jsx)(k,{titulo:`Shadow room`,nota:`La sombra sale unos pocos px por fuera de la card: un contenedor con overflow-hidden de su mismo ancho la recorta y la card pierde el canto contra el fondo, como pasaba con Today Appointments en Patients (2026-10-10). Para topar el alto, el scroll va adentro de la card, no en quien la envuelve.`,children:(0,B.jsxs)(`div`,{className:`flex flex-wrap gap-8 rounded-lg bg-page-background p-6`,children:[(0,B.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,B.jsx)(`span`,{className:`text-[12px] font-semibold text-ink`,children:`Do · the card scrolls inside`}),(0,B.jsxs)(`div`,{className:`${d} flex h-28 w-56 flex-col overflow-hidden`,children:[(0,B.jsx)(`span`,{className:`px-4 pt-3 text-[12px] font-semibold text-ink`,children:`Panel`}),(0,B.jsx)(`div`,{className:`flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3`,children:[1,2,3,4].map(e=>(0,B.jsx)(m,{className:`h-8 shrink-0`},e))})]})]}),(0,B.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,B.jsx)(`span`,{className:`text-[12px] font-semibold text-field-error`,children:`Don't · clipped by overflow-hidden`}),(0,B.jsx)(`div`,{className:`w-56 overflow-hidden`,children:(0,B.jsxs)(`div`,{className:`${d} flex h-28 flex-col overflow-hidden`,children:[(0,B.jsx)(`span`,{className:`px-4 pt-3 text-[12px] font-semibold text-ink`,children:`Panel`}),(0,B.jsx)(`div`,{className:`flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3`,children:[1,2,3,4].map(e=>(0,B.jsx)(m,{className:`h-8 shrink-0`},e))})]})})]})]})}),(0,B.jsxs)(k,{titulo:`Floating pop up`,nota:`Lo que se abre desde un elemento y queda por encima de la pantalla lleva más altura que una card (Julián, 2026-10-10): shadow-floating. Lo usan el detalle del paciente de la card de turno (Dashboard) y el de Scheduling, el selector de locación, los filtros de Scheduling, Appointment requests, el menú lateral de Billing y Settings, Patient in session, los flotantes de Clinical Mode, Confibot y los CoachMark. Las listas de opciones, los toasts y los drawers no cambian.`,children:[(0,B.jsxs)(`div`,{className:`relative h-44 rounded-lg bg-page-background p-6`,children:[(0,B.jsxs)(`div`,{className:`${d} flex h-28 w-72 flex-col gap-2 p-4`,children:[(0,B.jsx)(`span`,{className:`text-[12px] font-semibold text-ink`,children:`Card on the page`}),(0,B.jsx)(m,{className:`h-10`})]}),(0,B.jsxs)(`div`,{className:`shadow-floating absolute top-14 left-48 flex w-60 flex-col gap-1 rounded-2xl bg-white p-4`,children:[(0,B.jsx)(`span`,{className:`text-[12px] font-semibold text-ink`,children:`Floating pop up`}),(0,B.jsx)(`span`,{className:`text-[11.5px] text-ink-muted`,children:`Opens from the card and floats over the page.`})]})]}),(0,B.jsxs)(O,{encabezado:[`Part`,`Value`],minimo:560,children:[(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Shadow`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`shadow-floating · 0 1px 2px rgb(16 24 40 / 4%), 0 4px 16px -2px rgb(16 24 40 / 10%). Contact shadow plus a soft one that falls downwards`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Before`}),(0,B.jsx)(`td`,{children:`Each pop up had its own shadow: 0 8px 24–28px or 0 12px 32px, black at 12% to 22%`})]})]})]}),(0,B.jsxs)(k,{titulo:`Card inside a panel`,nota:`La misma superficie para todas las cards que van adentro de un panel (InnerCard): Appointments, Waiting Room, Rooms y Pending Task del Dashboard, los turnos y las tareas del Patient Dashboard y las cards chicas de Patients. Antes cada una tenía su sombra y la del Dashboard (0 4px 2px) se veía dura.`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap gap-4 rounded-lg bg-surface-subtle p-5`,children:[(0,B.jsx)(m,{className:`flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted`,children:`InnerCard`}),(0,B.jsx)(m,{className:`flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted`,children:`InnerCard`}),(0,B.jsx)(`div`,{className:i(f,`flex h-20 w-48 items-center justify-center bg-surface-subtle text-[12px] text-ink-muted`),children:`Clickable · hover`}),(0,B.jsx)(`div`,{className:i(f,`flex h-20 w-48 items-center justify-center bg-dash-count-bg text-[12px] text-ink-muted`),children:`Selected`})]}),(0,B.jsxs)(O,{encabezado:[`Part`,`Value`],minimo:560,children:[(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Background`}),(0,B.jsx)(`td`,{children:(0,B.jsx)(E,{nombre:`white`})})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Stroke`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`0.5px, negro al 12%, por dentro de la card (sombra inset: un border de 0.5px se redondea a 1px y una línea por fuera la recorta una lista con scroll). En retina, medio pixel; en una pantalla común, 1px en #eeeeee; igual en los cuatro lados`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Shadow`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`shadow-inner-card · inset 0 0 0 0.5px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 4%)`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Radius`}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:`8px`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Hover (clickable)`}),(0,B.jsxs)(`td`,{children:[(0,B.jsx)(E,{nombre:`surface-subtle`}),`, como la fila de una tabla`]})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Selected`}),(0,B.jsxs)(`td`,{children:[(0,B.jsx)(E,{nombre:`dash-count-bg`}),`: el celeste de la fila elegida y del rango nuevo de Coverage Table. Lo usa Find Patient en Billing (Pages › Parts › Billing)`]})]})]})]}),(0,B.jsx)(k,{titulo:`Rules`,children:(0,B.jsxs)(`ul`,{className:`flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium`,children:[(0,B.jsx)(`li`,{children:`One topic per card. If it needs two titles, it is two cards.`}),(0,B.jsx)(`li`,{children:`The action that edits the card goes top right; the ones that save or cancel go in the footer.`}),(0,B.jsx)(`li`,{children:`Cards sit on the grey page background, 16–24px apart, with a shadow and no border.`}),(0,B.jsx)(`li`,{children:`Never wrap a card in an overflow-hidden container: it clips the shadow. To cap the height, scroll inside the card.`}),(0,B.jsx)(`li`,{children:`Two heights only: every page card has shadow-panel (the Dashboard numbers too); every pop up that floats over the page has shadow-floating. Never a hand-written shadow.`}),(0,B.jsx)(`li`,{children:`A card inside another card has a half-pixel stroke in a faint grey and a soft shadow (InnerCard). That includes the numbers inside a panel (Today and the guarantor numbers in Billing).`}),(0,B.jsx)(`li`,{children:`A panel title has no icon: Panel, 15px Bold. The icon only goes inside the card, next to what it explains.`}),(0,B.jsx)(`li`,{children:`A clickable inner card goes grey on hover; the chosen one stays light blue (dash-count-bg) while it is selected.`}),(0,B.jsx)(`li`,{children:`Tables and the calendar grid keep their border: they are not cards.`})]})})]})},Q=[`Playground`,`Anatomy`,`InTheApp`,`Specs`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <Armada {...args} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Card className="w-[420px]">
      <Parte nombre="CardHeader">
        <CardHeader className="pb-1">
          <div>
            <Parte nombre="CardTitle" className="inline-block"><CardTitle>Contact information</CardTitle></Parte>
            <CardDescription>How the clinic reaches the patient.</CardDescription>
          </div>
          <Button variant="link" size="sm">Edit</Button>
        </CardHeader>
      </Parte>
      <Parte nombre="CardContent"><CardContent>sarah.stone@mail.com · (555) 010-2233</CardContent></Parte>
      <Parte nombre="CardFooter">
        <CardFooter><Button variant="secondary" size="md">Cancel</Button><Button size="md">Save</Button></CardFooter>
      </Parte>
    </Card>
}`,...U.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Cards in the app',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {EN_LA_APP.map(c => <div key={c.nombre} className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold">{c.nombre}</p>
            <p className="text-[12px] text-ink-muted">{c.uso}</p>
            <div style={{
          width: c.ancho,
          maxWidth: '100%'
        }}>{c.nodo}</div>
          </div>)}
      </div>
    </Lienzo>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Box" nota="Medidas leídas de la card dibujada.">
        <Tabla encabezado={['Part', 'Sample', 'Radius', 'Border', 'Padding']} minimo={640}>
          <Medida nombre="Card"><Card className="h-12 w-40" /></Medida>
          <Medida nombre="CardHeader" selector=":scope > div > div"><Card className="w-40"><CardHeader><CardTitle>Title</CardTitle></CardHeader></Card></Medida>
          <Medida nombre="CardContent" selector=":scope > div > div"><Card className="w-40"><CardContent>Content</CardContent></Card></Medida>
          <Medida nombre="CardFooter" selector=":scope > div > div"><Card className="w-40"><CardFooter><Button size="sm">Save</Button></CardFooter></Card></Medida>
        </Tabla>
      </Bloque>
      <Bloque titulo="Card on the page" nota="La card que va sobre el fondo gris, en toda la app (Card, TARJETA_PANEL en lib/estilos, la Card de Settings y SectionCard): los paneles del Dashboard, el Patient Dashboard y las pantallas del paciente, Clinical Mode, Billing, Help, Notifications y Settings. Blanca, con sombra y sin borde. Con el mouse encima o elegida, un anillo azul en vez de un borde.">
        <div className="flex flex-wrap gap-4 rounded-lg bg-page-background p-6">
          <div className={\`\${TARJETA_PANEL} flex h-24 w-56 items-center justify-center text-[12px] text-ink-muted\`}>Card on the page</div>
          <div className={\`\${TARJETA_PANEL} flex w-72 flex-col gap-3 p-4\`}>
            <span className="text-[12px] font-semibold text-ink">With cards inside</span>
            <InnerCard className="h-10" />
            <InnerCard className="h-10" />
          </div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Background</td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Border</td><td>None</td></tr>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-panel · 0 1px 2px rgb(16 24 40 / 6%), 0 1px 3px rgb(16 24 40 / 8%). Almost flat: only the contact shadow that marks the edge. The Dashboard numbers use it too</td></tr>
          <tr><td className="font-semibold">Radius</td><td className="tabular-nums">8px</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Shadow room" nota="La sombra sale unos pocos px por fuera de la card: un contenedor con overflow-hidden de su mismo ancho la recorta y la card pierde el canto contra el fondo, como pasaba con Today Appointments en Patients (2026-10-10). Para topar el alto, el scroll va adentro de la card, no en quien la envuelve.">
        <div className="flex flex-wrap gap-8 rounded-lg bg-page-background p-6">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-ink">Do · the card scrolls inside</span>
            <div className={\`\${TARJETA_PANEL} flex h-28 w-56 flex-col overflow-hidden\`}>
              <span className="px-4 pt-3 text-[12px] font-semibold text-ink">Panel</span>
              <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
                {[1, 2, 3, 4].map(n => <InnerCard key={n} className="h-8 shrink-0" />)}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-field-error">Don't · clipped by overflow-hidden</span>
            <div className="w-56 overflow-hidden">
              <div className={\`\${TARJETA_PANEL} flex h-28 flex-col overflow-hidden\`}>
                <span className="px-4 pt-3 text-[12px] font-semibold text-ink">Panel</span>
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
                  {[1, 2, 3, 4].map(n => <InnerCard key={n} className="h-8 shrink-0" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Bloque>
      <Bloque titulo="Floating pop up" nota="Lo que se abre desde un elemento y queda por encima de la pantalla lleva más altura que una card (Julián, 2026-10-10): shadow-floating. Lo usan el detalle del paciente de la card de turno (Dashboard) y el de Scheduling, el selector de locación, los filtros de Scheduling, Appointment requests, el menú lateral de Billing y Settings, Patient in session, los flotantes de Clinical Mode, Confibot y los CoachMark. Las listas de opciones, los toasts y los drawers no cambian.">
        <div className="relative h-44 rounded-lg bg-page-background p-6">
          <div className={\`\${TARJETA_PANEL} flex h-28 w-72 flex-col gap-2 p-4\`}>
            <span className="text-[12px] font-semibold text-ink">Card on the page</span>
            <InnerCard className="h-10" />
          </div>
          <div className="shadow-floating absolute top-14 left-48 flex w-60 flex-col gap-1 rounded-2xl bg-white p-4">
            <span className="text-[12px] font-semibold text-ink">Floating pop up</span>
            <span className="text-[11.5px] text-ink-muted">Opens from the card and floats over the page.</span>
          </div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-floating · 0 1px 2px rgb(16 24 40 / 4%), 0 4px 16px -2px rgb(16 24 40 / 10%). Contact shadow plus a soft one that falls downwards</td></tr>
          <tr><td className="font-semibold">Before</td><td>Each pop up had its own shadow: 0 8px 24–28px or 0 12px 32px, black at 12% to 22%</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Card inside a panel" nota="La misma superficie para todas las cards que van adentro de un panel (InnerCard): Appointments, Waiting Room, Rooms y Pending Task del Dashboard, los turnos y las tareas del Patient Dashboard y las cards chicas de Patients. Antes cada una tenía su sombra y la del Dashboard (0 4px 2px) se veía dura.">
        <div className="flex flex-wrap gap-4 rounded-lg bg-surface-subtle p-5">
          <InnerCard className="flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted">InnerCard</InnerCard>
          <InnerCard className="flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted">InnerCard</InnerCard>
          <div className={cn(TARJETA_INTERNA, 'flex h-20 w-48 items-center justify-center bg-surface-subtle text-[12px] text-ink-muted')}>Clickable · hover</div>
          <div className={cn(TARJETA_INTERNA, 'flex h-20 w-48 items-center justify-center bg-dash-count-bg text-[12px] text-ink-muted')}>Selected</div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Background</td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Stroke</td><td className="tabular-nums">0.5px, negro al 12%, por dentro de la card (sombra inset: un border de 0.5px se redondea a 1px y una línea por fuera la recorta una lista con scroll). En retina, medio pixel; en una pantalla común, 1px en #eeeeee; igual en los cuatro lados</td></tr>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-inner-card · inset 0 0 0 0.5px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 4%)</td></tr>
          <tr><td className="font-semibold">Radius</td><td className="tabular-nums">8px</td></tr>
          <tr><td className="font-semibold">Hover (clickable)</td><td><Token nombre="surface-subtle" />, como la fila de una tabla</td></tr>
          <tr><td className="font-semibold">Selected</td><td><Token nombre="dash-count-bg" />: el celeste de la fila elegida y del rango nuevo de Coverage Table. Lo usa Find Patient en Billing (Pages › Parts › Billing)</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Rules">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
          <li>One topic per card. If it needs two titles, it is two cards.</li>
          <li>The action that edits the card goes top right; the ones that save or cancel go in the footer.</li>
          <li>Cards sit on the grey page background, 16–24px apart, with a shadow and no border.</li>
          <li>Never wrap a card in an overflow-hidden container: it clips the shadow. To cap the height, scroll inside the card.</li>
          <li>Two heights only: every page card has shadow-panel (the Dashboard numbers too); every pop up that floats over the page has shadow-floating. Never a hand-written shadow.</li>
          <li>A card inside another card has a half-pixel stroke in a faint grey and a soft shadow (InnerCard). That includes the numbers inside a panel (Today and the guarantor numbers in Billing).</li>
          <li>A panel title has no icon: Panel, 15px Bold. The icon only goes inside the card, next to what it explains.</li>
          <li>A clickable inner card goes grey on hover; the chosen one stays light blue (dash-count-bg) while it is selected.</li>
          <li>Tables and the calendar grid keep their border: they are not cards.</li>
        </ul>
      </Bloque>
    </Lienzo>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{U as Anatomy,X as InTheApp,H as Playground,Z as Specs,Q as __namedExportsOrder,V as default};