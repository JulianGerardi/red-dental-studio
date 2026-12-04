import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./createLucideIcon-CKQsau6G.js";import{n as a,t as o}from"./circle-alert-C10ApoXx.js";import{n as s,t as c}from"./clipboard-list-BiftUctM.js";import{n as l,t as u}from"./ColumnPicker-BPHDylPz.js";import{a as d,r as f}from"./button-CTFqj8Pa.js";import{n as p,t as m}from"./stethoscope-CtGSUjPD.js";import{n as h,r as g}from"./tabs-DjFEuTOb.js";import{a as ee,n as _,r as v,t as y}from"./filter-menu-93fDz8yg.js";import{Ct as b,wt as x}from"./iframe-DsKpTp4a.js";import{f as S,i as C,l as w,m as T,n as E,o as te,t as D}from"./kit-BQI-nggt.js";import{n as O,r as k}from"./play-Dr1R_I1D.js";import{n as A,t as j}from"./date-nav-BOsYTOsR.js";import{n as M,t as N}from"./SettingsSearch-DaHjXKR_.js";var P,F;function I(){return(I=e((()=>{r(),P=[[`path`,{d:`M7 18v-6a5 5 0 1 1 10 0v6`,key:`pcx96s`}],[`path`,{d:`M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z`,key:`1b4s83`}],[`path`,{d:`M21 12h1`,key:`jtio3y`}],[`path`,{d:`M18.5 4.5 18 5`,key:`g5sp9y`}],[`path`,{d:`M2 12h1`,key:`1uaihz`}],[`path`,{d:`M12 2v1`,key:`11qlp1`}],[`path`,{d:`m4.929 4.929.707.707`,key:`1i51kw`}],[`path`,{d:`M12 12v6`,key:`3ahymv`}]],F=i(`siren`,P)})))()}function L({kind:e,size:t,counts:n,disabled:r,align:i}){let[a,o]=(0,z.useState)([`Operatory 2`]),[s,c]=(0,z.useState)(`Active`),[l,u]=(0,z.useState)([]),[d,f]=(0,z.useState)(``),p=e=>n?e:{...e,count:void 0};return(0,B.jsxs)(`div`,{className:`flex h-80 items-start gap-4 ${i===`end`?`justify-end`:``}`,children:[e===`multiple`&&(0,B.jsx)(y,{label:`Filter appointments`,size:t,align:i,disabled:r,groups:[{title:`Operatory`,options:W.map((e,t)=>p({value:e,count:t+2})),value:a,onChange:o}]}),e===`single`&&(0,B.jsx)(y,{label:`Filter by status`,size:t,align:i,disabled:r,groups:[{type:`single`,title:`Status`,defaultValue:`Active`,options:G.map(p),value:s,onChange:c}]}),e===`with search`&&(0,B.jsx)(y,{label:`Filter workflows`,size:t,align:i,disabled:r,groups:[{title:`Workflow type`,options:K.map(p),value:l,onChange:u}],search:{label:`Code or description`,placeholder:`e.g. TRIAGE or Social`,value:d,onChange:f},result:`6 of 6 workflows`})]})}function ne(){let[e,t]=(0,z.useState)(``),[n,r]=(0,z.useState)(new Date(2022,4,31)),[i,a]=(0,z.useState)(`Week`),o=`flex w-full max-w-[760px] flex-wrap items-center justify-between gap-2 rounded-lg bg-page-background p-3`;return(0,B.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,B.jsx)(E,{rotulo:`With a search · Settings (campo, Search, Filter)`,children:(0,B.jsxs)(`div`,{className:o,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,B.jsx)(N,{value:e,onChange:t,placeholder:`Search accounts`}),(0,B.jsx)(v,{label:`Filter by status`})]}),(0,B.jsx)(f,{size:`md`,children:`New account`})]})}),(0,B.jsx)(E,{rotulo:`Without a search · Records (toolbarStart)`,children:(0,B.jsxs)(`div`,{className:o,children:[(0,B.jsx)(v,{label:`Filter lab orders`}),(0,B.jsx)(f,{size:`md`,children:`New lab order`})]})}),(0,B.jsx)(E,{rotulo:`With a date · Scheduling (Filter, después DateNav)`,children:(0,B.jsxs)(`div`,{className:o,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(v,{label:`Filter calendar`}),(0,B.jsx)(j,{value:n,onChange:r,periodo:`week`,hoy:new Date(2022,4,31)})]}),(0,B.jsx)(h,{"aria-label":`Calendar view`,tabs:[`Day`,`Week`,`Month`],value:i,onChange:a})]})})]})}function R({size:e,count:t}){let{ref:n,m:r}=T();return(0,B.jsxs)(`tr`,{children:[(0,B.jsxs)(`td`,{className:`font-semibold`,children:[e,t?` · active`:``]}),(0,B.jsx)(`td`,{children:(0,B.jsx)(`div`,{ref:n,className:`inline-flex`,children:(0,B.jsx)(v,{size:e,count:t})})}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:r?.alto}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:r?.padding}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:r?.texto}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:r?.icono}),(0,B.jsx)(`td`,{className:`tabular-nums`,children:r?.radio})]})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{z=t(),a(),s(),I(),p(),ee(),l(),x(),d(),A(),g(),M(),S(),k(),B=n(),{userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Components/Forms and input/Filter`,parameters:{layout:`padded`,docs:{description:{component:["El filtro de la app (`@/components/ui/filter-menu`), uno solo para todas las pantallas: Dashboard, Ledger, Accounts overview, la tabla estándar, la Problem List, Workflows y el buscador de procedimientos.",``,`**El botón** es siempre el mismo: ícono, "Filter" y, con filtros aplicados, azul con la cantidad. **El menú** tiene grupos de varias opciones (casillas) o de una (radio), cada opción con su cantidad (y su ícono si es una categoría), sin puntos de color; búsqueda opcional y Clear all. Se aplica al tocar.`,``,`**Tamaños:** md (36px) junto a buscadores; sm (28px) en encabezados de cards y paneles.`,``,"**En una barra de herramientas** Columns usa el mismo botón (`filterTriggerClasses`): en el Ledger y en las tablas, Filter y Columns tienen el mismo alto, letra y borde, y los dos se pintan de azul cuando algo está aplicado.",``,'**Dónde va (#306, 2026-12-01):** siempre a la izquierda, con el buscador. Pegado al campo (o después de *Search* en Settings); sin buscador, abriendo la barra (`toolbarStart` en `DataTable`); con fecha, antes de `ui/date-nav`. La acción principal, Columns y los controles de vista van en la otra punta. A la izquierda, el menú abre hacia la derecha: `align="start"`. Ver *Specs › Placement* y *Patterns / Tables*.',``,`**Probalo:** en *Playground* cambiá el tipo de filtro, el tamaño, las cantidades y para qué lado abre el menú desde *Controls*.`].join(`
`)}}},args:{kind:`multiple`,size:`md`,counts:!0,disabled:!1,align:`start`},argTypes:{kind:{control:`inline-radio`,options:[`multiple`,`single`,`with search`],description:`Varias opciones (casillas), una (radio, con un valor por defecto) o con búsqueda.`},size:{control:`inline-radio`,options:[`md`,`sm`],description:`md 32px junto a buscadores · sm 28px en encabezados de cards.`},counts:{control:`boolean`,description:`Cuántas filas tiene cada opción.`},disabled:{control:`boolean`,description:`Deshabilitado: la tabla está cargando o sin permiso.`},align:{control:`inline-radio`,options:[`start`,`end`],description:`Borde del botón al que se alinea el menú. start: el Filter a la izquierda de la barra (la regla); end (por defecto del componente): en el encabezado de una card, a la derecha.`}}},W=[`Operatory 1`,`Operatory 2`,`Operatory 3`],G=[{value:`Active`,count:6},{value:`In treatment`,count:1},{value:`Monitoring`,count:1},{value:`Discarded`,count:1}],K=[{value:`Procedure`,icon:m,count:1},{value:`Emergency`,icon:F,count:1},{value:`Complication`,icon:o,count:0,disabled:!0},{value:`Questionnaire`,icon:c,count:4}],q={render:e=>(0,B.jsx)(L,{...e})},J={parameters:{controls:{disable:!0}},render:()=>(0,B.jsxs)(C,{children:[(0,B.jsx)(D,{titulo:`Trigger`,nota:`El mismo botón en todas las pantallas. Sin filtros, blanco; con filtros aplicados, azul con la cantidad.`,children:(0,B.jsxs)(te,{children:[(0,B.jsx)(E,{rotulo:`md · none applied`,children:(0,B.jsx)(v,{})}),(0,B.jsx)(E,{rotulo:`md · 2 applied`,children:(0,B.jsx)(v,{count:2})}),(0,B.jsx)(E,{rotulo:`sm · in card headers`,children:(0,B.jsx)(v,{size:`sm`})}),(0,B.jsx)(E,{rotulo:`sm · 1 applied`,children:(0,B.jsx)(v,{size:`sm`,count:1})})]})}),(0,B.jsx)(D,{titulo:`Option`,nota:`Nombre y cantidad; una categoría lleva su ícono. Sin puntos de color.`,children:(0,B.jsx)(`div`,{className:`flex w-[240px] flex-col gap-1 rounded-lg border border-line p-1 text-[13px]`,children:[G[0],K[3],{value:`Operatory 1`,count:3},{value:`No results`,count:0}].map(e=>(0,B.jsx)(`div`,{className:`flex items-center gap-2 rounded-md px-2 py-1`,children:(0,B.jsx)(_,{o:e})},e.value))})})]})},Y={parameters:{controls:{disable:!0}},render:()=>(0,B.jsxs)(w,{encabezado:[`State`,`Sample`,`What it means`],minimo:720,children:[(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Default`}),(0,B.jsx)(`td`,{children:(0,B.jsx)(v,{})}),(0,B.jsx)(`td`,{className:`text-ink-medium`,children:`Sin filtros: se ve todo (o el valor por defecto, como Active en la Problem List).`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Active`}),(0,B.jsx)(`td`,{children:(0,B.jsx)(v,{count:2})}),(0,B.jsx)(`td`,{className:`text-ink-medium`,children:`Hay filtros aplicados: azul con cuántos. Clear all los saca.`})]}),(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{className:`font-semibold`,children:`Disabled`}),(0,B.jsx)(`td`,{children:(0,B.jsx)(v,{disabled:!0})}),(0,B.jsx)(`td`,{className:`text-ink-medium`,children:`La tabla está cargando o es de sólo lectura.`})]})]})},X={args:{kind:`with search`},render:e=>(0,B.jsx)(L,{...e}),play:async e=>{await V.click(await H(e.canvasElement).findByRole(`button`,{name:/filter workflows/i})),await O(/code or description/i)(e)}},Z={parameters:{controls:{disable:!0}},render:()=>(0,B.jsxs)(C,{children:[(0,B.jsx)(D,{titulo:`Placement`,nota:`Siempre a la izquierda, con el buscador; sin buscador abre la barra; con fecha, primero el Filter. En la otra punta, la acción principal o los controles de vista. Menú con align="start". Excepciones: el encabezado de una card o panel (sm, a la derecha del título, align="end") y el buscador de ancho completo de un drawer (#306).`,children:(0,B.jsx)(ne,{})}),(0,B.jsx)(D,{titulo:`In a toolbar`,nota:`El buscador primero, después Filter y las demás herramientas con el mismo botón (Columns). Así se ve la barra del Ledger.`,children:(0,B.jsxs)(`div`,{className:`flex h-48 flex-wrap items-start gap-3`,children:[(0,B.jsx)(`input`,{"aria-label":`Search`,placeholder:`Search by code, description or provider`,className:`h-9 w-[260px] rounded-md border border-line bg-white px-3 text-[13px] placeholder:text-ink-muted`}),(0,B.jsx)(b,{onClick:()=>{},className:`h-9`}),(0,B.jsx)(v,{}),(0,B.jsx)(u,{columnas:[{id:`fecha`,label:`Date`,bloqueada:!0},{id:`monto`,label:`Amount`}],ocultas:[],onToggle:()=>{},onReset:()=>{}}),(0,B.jsx)(u,{columnas:[{id:`fecha`,label:`Date`,bloqueada:!0},{id:`monto`,label:`Amount`}],ocultas:[`monto`],onToggle:()=>{},onReset:()=>{}})]})}),(0,B.jsx)(D,{titulo:`Trigger`,nota:`Medidas leídas del botón dibujado. El menú mide 248px de ancho.`,children:(0,B.jsxs)(w,{encabezado:[`Size`,`Sample`,`Height`,`Padding`,`Text`,`Icon`,`Radius`],minimo:720,children:[(0,B.jsx)(R,{size:`md`,count:0}),(0,B.jsx)(R,{size:`md`,count:2}),(0,B.jsx)(R,{size:`sm`,count:0})]})})]})},Q=[`Playground`,`Parts`,`States`,`Open`,`Specs`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Trigger" nota="El mismo botón en todas las pantallas. Sin filtros, blanco; con filtros aplicados, azul con la cantidad.">
        <Muestras>
          <ConRotulo rotulo="md · none applied"><FilterTrigger /></ConRotulo>
          <ConRotulo rotulo="md · 2 applied"><FilterTrigger count={2} /></ConRotulo>
          <ConRotulo rotulo="sm · in card headers"><FilterTrigger size="sm" /></ConRotulo>
          <ConRotulo rotulo="sm · 1 applied"><FilterTrigger size="sm" count={1} /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Option" nota="Nombre y cantidad; una categoría lleva su ícono. Sin puntos de color.">
        <div className="flex w-[240px] flex-col gap-1 rounded-lg border border-line p-1 text-[13px]">
          {[ESTADOS[0]!, TIPOS[3]!, {
          value: 'Operatory 1',
          count: 3
        }, {
          value: 'No results',
          count: 0
        }].map(o => <div key={o.value} className="flex items-center gap-2 rounded-md px-2 py-1"><FilterOptionLabel o={o} /></div>)}
        </div>
      </Bloque>
    </Lienzo>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
      <tr><td className="font-semibold">Default</td><td><FilterTrigger /></td><td className="text-ink-medium">Sin filtros: se ve todo (o el valor por defecto, como Active en la Problem List).</td></tr>
      <tr><td className="font-semibold">Active</td><td><FilterTrigger count={2} /></td><td className="text-ink-medium">Hay filtros aplicados: azul con cuántos. Clear all los saca.</td></tr>
      <tr><td className="font-semibold">Disabled</td><td><FilterTrigger disabled /></td><td className="text-ink-medium">La tabla está cargando o es de sólo lectura.</td></tr>
    </Tabla>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'with search'
  },
  render: args => <Demo {...args} />,
  play: async c => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      name: /filter workflows/i
    }));
    await esperar(/code or description/i)(c);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Placement" nota={'Siempre a la izquierda, con el buscador; sin buscador abre la barra; con fecha, primero el Filter. En la otra punta, la acción principal o los controles de vista. Menú con align="start". Excepciones: el encabezado de una card o panel (sm, a la derecha del título, align="end") y el buscador de ancho completo de un drawer (#306).'}>
        <Ubicaciones />
      </Bloque>
      <Bloque titulo="In a toolbar" nota="El buscador primero, después Filter y las demás herramientas con el mismo botón (Columns). Así se ve la barra del Ledger.">
        <div className="flex h-48 flex-wrap items-start gap-3">
          <input aria-label="Search" placeholder="Search by code, description or provider" className="h-9 w-[260px] rounded-md border border-line bg-white px-3 text-[13px] placeholder:text-ink-muted" />
          <SearchButton onClick={() => {}} className="h-9" />
          <FilterTrigger />
          <ColumnPicker columnas={[{
          id: 'fecha',
          label: 'Date',
          bloqueada: true
        }, {
          id: 'monto',
          label: 'Amount'
        }]} ocultas={[]} onToggle={() => {}} onReset={() => {}} />
          <ColumnPicker columnas={[{
          id: 'fecha',
          label: 'Date',
          bloqueada: true
        }, {
          id: 'monto',
          label: 'Amount'
        }]} ocultas={['monto']} onToggle={() => {}} onReset={() => {}} />
        </div>
      </Bloque>
      <Bloque titulo="Trigger" nota="Medidas leídas del botón dibujado. El menú mide 248px de ancho.">
        <Tabla encabezado={['Size', 'Sample', 'Height', 'Padding', 'Text', 'Icon', 'Radius']} minimo={720}>
          <Medida size="md" count={0} />
          <Medida size="md" count={2} />
          <Medida size="sm" count={0} />
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as Open,J as Parts,q as Playground,Z as Specs,Y as States,Q as __namedExportsOrder,U as default};