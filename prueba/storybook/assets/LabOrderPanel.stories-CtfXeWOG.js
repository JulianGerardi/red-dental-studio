import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{_t as n,gt as r,vt as i}from"./data-table-DxUKfkTH.js";import{n as a,t as o}from"./plus-Cbf0BrW0.js";import{a as s,r as c}from"./button-BXS9HYAH.js";import{i as l,r as u}from"./pill-CJNWWgOs.js";import{c as d,v as f}from"./clinical-mode-Dhvhk1Bp.js";import{a as p,r as m}from"./filter-menu-BRPJcK-M.js";import{d as h,f as g,i as _,l as v,n as y,o as b,t as x}from"./kit-BQI-nggt.js";import{i as S,n as C,o as w,r as T}from"./play-Dr1R_I1D.js";function E({orders:e,width:t}){return(0,D.jsx)(`div`,{className:`max-w-full`,style:{width:A[t]},children:(0,D.jsx)(r,{ordenes:d.slice(0,e)},`${e}-${t}`)})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{a(),s(),p(),l(),g(),T(),f(),i(),D=t(),{userEvent:O,within:k}=__STORYBOOK_MODULE_TEST__,A={desktop:1280,tablet:768,phone:390},j=async e=>{let[t]=await k(e.canvasElement).findAllByRole(`button`,{name:/actions for lab order for Olivos Laboratory/i});await O.click(t)},M={title:`Modules/Clinical/LabOrderPanel`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:760},description:{component:['La pestaña **Lab order** de Clinical Mode: `LabOrderPanel` es `RegistrosPanel` con `kind="Lab orders"`, el mismo panel de Prescription y Referral. Tabla estándar con *Filter* (Status y Provider) y *New lab order*; el ⋮ de cada fila con las acciones de su estado; el pie de todas las tablas.',``,`El detalle completo (las tres pestañas, las fichas y sus partes) está en **Modules / Clinical / Lab order, Prescription and Referral**.`,``,`**Probalo:** en *Playground* filtrá por estado, abrí el menú de una fila y entrá a una ficha; desde *Controls* cambiá cuántas órdenes hay (0 muestra el vacío) y el ancho.`].join(`
`)}}},args:{orders:d.length,width:`desktop`},argTypes:{orders:{control:{type:`range`,min:0,max:d.length,step:1},description:`Cuántas órdenes trae el panel. Con 0, el estado vacío; con más de 5 y Show en 5, la paginación.`},width:{control:`inline-radio`,options:Object.keys(A),description:`desktop 1280 · tablet 768 (la tabla scrollea adentro de su caja) · phone 390.`}}},N={render:e=>(0,D.jsx)(E,{...e})},P={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,D.jsxs)(_,{children:[(0,D.jsx)(x,{titulo:`Toolbar`,nota:`Sólo Filter y New (sin buscador ni filtro de fecha, como red.dev), en md: el nivel de página.`,children:(0,D.jsxs)(b,{children:[(0,D.jsx)(y,{rotulo:`Filter (sin aplicar / con 2 estados)`,children:(0,D.jsxs)(`span`,{className:`flex gap-2`,children:[(0,D.jsx)(m,{}),(0,D.jsx)(m,{count:2})]})}),(0,D.jsx)(y,{rotulo:`New lab order · primary md`,children:(0,D.jsxs)(c,{size:`md`,children:[(0,D.jsx)(o,{}),` New lab order`]})})]})}),(0,D.jsx)(x,{titulo:`Status pills`,nota:`ORDEN_TONO: el mismo tono en la tabla, en el punto del filtro y en el detalle de la Problem List (RecordDetail).`,children:(0,D.jsx)(b,{children:Object.entries(n).map(([e,t])=>(0,D.jsx)(y,{rotulo:t,children:(0,D.jsx)(u,{tone:t,children:e})},e))})}),(0,D.jsx)(x,{titulo:`What each part does`,children:(0,D.jsxs)(v,{encabezado:[`Part`,`What it does`,`Component`],minimo:720,children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Card`}),(0,D.jsx)(`td`,{children:`La card de la página: blanca, sombra, sin borde, 16px de aire.`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(`code`,{children:`TARJETA_PANEL`})})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Filter`}),(0,D.jsx)(`td`,{children:`Estados de la orden, de a varios, con cantidad y color; sin nada tildado se ve todo. Se borra con Clear all.`}),(0,D.jsxs)(`td`,{children:[(0,D.jsx)(`code`,{children:`DataTable filter`}),` → FilterMenu`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`New lab order`}),(0,D.jsx)(`td`,{children:`La acción principal: abre la ficha vacía en Pending.`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(`code`,{children:`Button`})})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Provider · Patient`}),(0,D.jsx)(`td`,{children:`El Avatar y el nombre, sin link.`}),(0,D.jsxs)(`td`,{children:[`como `,(0,D.jsx)(`code`,{children:`PersonCell`})]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Status`}),(0,D.jsx)(`td`,{children:`La pill del estado.`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(`code`,{children:`Pill`})})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Expiration date`}),(0,D.jsxs)(`td`,{children:[`En rojo y semibold si vence pronto (`,(0,D.jsx)(`code`,{children:`urgente`}),`).`]}),(0,D.jsx)(`td`,{children:`—`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Row menu`}),(0,D.jsx)(`td`,{children:`La botonera de Lab order (README, 2026-12-01 y 2026-12-26): Edit en Pending o View después, con View PDF segundo │ Request, Delivered, Delayed │ Reject, Cancel (rojos) │ Delete, según el estado. Cada una pide confirmar.`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(`code`,{children:`RowActionsMenu`})})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Footer`}),(0,D.jsx)(`td`,{children:`"Showing X to Y of N active prescriptions", Show 5 / 10 / 20 y las páginas.`}),(0,D.jsx)(`td`,{children:(0,D.jsx)(`code`,{children:`DataTable`})})]})]})})]})},F={name:`Filter open`,render:e=>(0,D.jsx)(E,{...e}),play:w(S(/^filter lab orders/i),C(/^Filters$/))},I={render:e=>(0,D.jsx)(E,{...e}),play:async e=>{await S(/^filter lab orders/i)(e),await O.click(await k(e.canvasElement.ownerDocument.body).findByRole(`menuitemcheckbox`,{name:/Requested/})),await C(/Showing 1 to 2 of 2 results/)(e)}},L={name:`Row menu`,render:e=>(0,D.jsx)(E,{...e}),play:async e=>{await j(e),await C(/^Request$/)(e)}},R={render:e=>(0,D.jsx)(E,{...e}),play:async e=>{await j(e),await O.click(await k(e.canvasElement.ownerDocument.body).findByRole(`menuitem`,{name:/^Cancel$/})),await S(/^Confirm$/)(e),await C(/marked as Canceled/)(e)}},z={args:{orders:0},render:e=>(0,D.jsx)(E,{...e}),play:C(/no lab orders yet/i)},B={args:{width:`phone`},render:e=>(0,D.jsx)(E,{...e})},V={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,D.jsx)(_,{children:(0,D.jsx)(x,{titulo:`States`,children:(0,D.jsxs)(v,{encabezado:[`State`,`When`,`Story`],minimo:620,children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Default`}),(0,D.jsx)(`td`,{children:`Las 9 órdenes del frame, sin filtro.`}),(0,D.jsx)(`td`,{children:`Playground`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Filter open`}),(0,D.jsx)(`td`,{children:`Los seis estados con cantidad y color, en el orden del pedido.`}),(0,D.jsx)(`td`,{children:`Filter Open`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Filtered`}),(0,D.jsx)(`td`,{children:`Filter azul con la cuenta; el pie cuenta sólo las filtradas ("Showing 1 to 2 of 2 results").`}),(0,D.jsx)(`td`,{children:`Filtered`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Row menu`}),(0,D.jsx)(`td`,{children:`Edit (en Pending) o View (después) y las acciones del estado; Cancel en rojo mientras la orden sigue abierta.`}),(0,D.jsx)(`td`,{children:`Row Menu`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Canceled`}),(0,D.jsx)(`td`,{children:`Confirmado, la orden pasa a Canceled.`}),(0,D.jsx)(`td`,{children:`Canceled`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Empty`}),(0,D.jsx)(`td`,{children:`El paciente no tiene órdenes: "No lab orders yet".`}),(0,D.jsx)(`td`,{children:`Empty`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Phone`}),(0,D.jsx)(`td`,{children:`La barra baja en filas; la tabla scrollea adentro de su caja.`}),(0,D.jsx)(`td`,{children:`Phone`})]})]})})})},H={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,D.jsx)(_,{children:(0,D.jsx)(x,{titulo:`Specs`,children:(0,D.jsxs)(v,{encabezado:[`Item`,`Value`],minimo:620,children:[(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Card`}),(0,D.jsxs)(`td`,{children:[`Radio 8 · padding 16 · `,(0,D.jsx)(h,{nombre:`white`}),` · shadow-panel, sin borde`]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Toolbar`}),(0,D.jsx)(`td`,{children:`Alto 36 · search 260 · Filter md · botones lg · 8 entre piezas · 12 hasta la tabla`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Table`}),(0,D.jsxs)(`td`,{children:[`La estándar: encabezado 44 en `,(0,D.jsx)(h,{nombre:`surface-alt`}),`, filas 56, texto 13px `,(0,D.jsx)(h,{nombre:`ink-soft`}),`, divisor `,(0,D.jsx)(h,{nombre:`line-row`})]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Columns`}),(0,D.jsx)(`td`,{children:`Provider y Patient se estiran (mín. 160) · Status 110 · Updated 110 · Created 110 · Expiration Date 120 · Actions 40`})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`People`}),(0,D.jsxs)(`td`,{children:[`Avatar de 32 (Components / Text and data display / Avatars); nombre 13px medium `,(0,D.jsx)(h,{nombre:`ink`})]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Expiring soon`}),(0,D.jsxs)(`td`,{children:[`Semibold `,(0,D.jsx)(h,{nombre:`dash-bad-fg`})]})]}),(0,D.jsxs)(`tr`,{children:[(0,D.jsx)(`td`,{className:`font-semibold`,children:`Rows per page`}),(0,D.jsx)(`td`,{children:`10 (entran las 9 del frame), con Show 5 / 10 / 20`})]})]})})})},U=[`Playground`,`Parts`,`FilterOpen`,`Filtered`,`RowMenu`,`Canceled`,`Empty`,`Phone`,`States`,`Specs`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <Panel {...args} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Toolbar" nota="Sólo Filter y New (sin buscador ni filtro de fecha, como red.dev), en md: el nivel de página.">
        <Muestras>
          <ConRotulo rotulo="Filter (sin aplicar / con 2 estados)"><span className="flex gap-2"><FilterTrigger /><FilterTrigger count={2} /></span></ConRotulo>
          <ConRotulo rotulo="New lab order · primary md"><Button size="md"><Plus /> New lab order</Button></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Status pills" nota="ORDEN_TONO: el mismo tono en la tabla, en el punto del filtro y en el detalle de la Problem List (RecordDetail).">
        <Muestras>
          {Object.entries(ORDEN_TONO).map(([e, tono]) => <ConRotulo key={e} rotulo={tono}><Pill tone={tono}>{e}</Pill></ConRotulo>)}
        </Muestras>
      </Bloque>
      <Bloque titulo="What each part does">
        <Tabla encabezado={['Part', 'What it does', 'Component']} minimo={720}>
          <tr><td className="font-semibold">Card</td><td>La card de la página: blanca, sombra, sin borde, 16px de aire.</td><td><code>TARJETA_PANEL</code></td></tr>
          <tr><td className="font-semibold">Filter</td><td>Estados de la orden, de a varios, con cantidad y color; sin nada tildado se ve todo. Se borra con Clear all.</td><td><code>DataTable filter</code> → FilterMenu</td></tr>
          <tr><td className="font-semibold">New lab order</td><td>La acción principal: abre la ficha vacía en Pending.</td><td><code>Button</code></td></tr>
          <tr><td className="font-semibold">Provider · Patient</td><td>El Avatar y el nombre, sin link.</td><td>como <code>PersonCell</code></td></tr>
          <tr><td className="font-semibold">Status</td><td>La pill del estado.</td><td><code>Pill</code></td></tr>
          <tr><td className="font-semibold">Expiration date</td><td>En rojo y semibold si vence pronto (<code>urgente</code>).</td><td>—</td></tr>
          <tr><td className="font-semibold">Row menu</td><td>La botonera de Lab order (README, 2026-12-01 y 2026-12-26): Edit en Pending o View después, con View PDF segundo │ Request, Delivered, Delayed │ Reject, Cancel (rojos) │ Delete, según el estado. Cada una pide confirmar.</td><td><code>RowActionsMenu</code></td></tr>
          <tr><td className="font-semibold">Footer</td><td>"Showing X to Y of N active prescriptions", Show 5 / 10 / 20 y las páginas.</td><td><code>DataTable</code></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Filter open',
  render: args => <Panel {...args} />,
  play: secuencia(pulsar(/^filter lab orders/i), esperar(/^Filters$/))
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <Panel {...args} />,
  play: async c => {
    await pulsar(/^filter lab orders/i)(c);
    await userEvent.click(await within(c.canvasElement.ownerDocument.body).findByRole('menuitemcheckbox', {
      name: /Requested/
    }));
    await esperar(/Showing 1 to 2 of 2 results/)(c);
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Row menu',
  render: args => <Panel {...args} />,
  play: async c => {
    await abrirOlivos(c);
    await esperar(/^Request$/)(c);
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => <Panel {...args} />,
  play: async c => {
    await abrirOlivos(c);
    await userEvent.click(await within(c.canvasElement.ownerDocument.body).findByRole('menuitem', {
      name: /^Cancel$/
    }));
    await pulsar(/^Confirm$/)(c);
    await esperar(/marked as Canceled/)(c);
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    orders: 0
  },
  render: args => <Panel {...args} />,
  play: esperar(/no lab orders yet/i)
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    width: 'phone'
  },
  render: args => <Panel {...args} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Tabla encabezado={['State', 'When', 'Story']} minimo={620}>
          <tr><td className="font-semibold">Default</td><td>Las 9 órdenes del frame, sin filtro.</td><td>Playground</td></tr>
          <tr><td className="font-semibold">Filter open</td><td>Los seis estados con cantidad y color, en el orden del pedido.</td><td>Filter Open</td></tr>
          <tr><td className="font-semibold">Filtered</td><td>Filter azul con la cuenta; el pie cuenta sólo las filtradas ("Showing 1 to 2 of 2 results").</td><td>Filtered</td></tr>
          <tr><td className="font-semibold">Row menu</td><td>Edit (en Pending) o View (después) y las acciones del estado; Cancel en rojo mientras la orden sigue abierta.</td><td>Row Menu</td></tr>
          <tr><td className="font-semibold">Canceled</td><td>Confirmado, la orden pasa a Canceled.</td><td>Canceled</td></tr>
          <tr><td className="font-semibold">Empty</td><td>El paciente no tiene órdenes: "No lab orders yet".</td><td>Empty</td></tr>
          <tr><td className="font-semibold">Phone</td><td>La barra baja en filas; la tabla scrollea adentro de su caja.</td><td>Phone</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Specs">
        <Tabla encabezado={['Item', 'Value']} minimo={620}>
          <tr><td className="font-semibold">Card</td><td>Radio 8 · padding 16 · <Token nombre="white" /> · shadow-panel, sin borde</td></tr>
          <tr><td className="font-semibold">Toolbar</td><td>Alto 36 · search 260 · Filter md · botones lg · 8 entre piezas · 12 hasta la tabla</td></tr>
          <tr><td className="font-semibold">Table</td><td>La estándar: encabezado 44 en <Token nombre="surface-alt" />, filas 56, texto 13px <Token nombre="ink-soft" />, divisor <Token nombre="line-row" /></td></tr>
          <tr><td className="font-semibold">Columns</td><td>Provider y Patient se estiran (mín. 160) · Status 110 · Updated 110 · Created 110 · Expiration Date 120 · Actions 40</td></tr>
          <tr><td className="font-semibold">People</td><td>Avatar de 32 (Components / Text and data display / Avatars); nombre 13px medium <Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Expiring soon</td><td>Semibold <Token nombre="dash-bad-fg" /></td></tr>
          <tr><td className="font-semibold">Rows per page</td><td>10 (entran las 9 del frame), con Show 5 / 10 / 20</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...H.parameters?.docs?.source}}}})))()}W();export{R as Canceled,z as Empty,F as FilterOpen,I as Filtered,P as Parts,B as Phone,N as Playground,L as RowMenu,H as Specs,V as States,U as __namedExportsOrder,M as default};