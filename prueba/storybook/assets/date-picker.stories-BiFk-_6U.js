import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./chevron-left-C7VWnWpO.js";import{_ as a,i as o,n as s,r as c,t as l,u,v as d}from"./date-picker-DRpTvE7L.js";import{a as f,i as p}from"./iframe-BAq5W3mJ.js";import{a as m,d as h,f as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,t as w,u as T}from"./kit-Di92TvVK.js";import{i as E,n as D,o as O,r as k}from"./play-Dr1R_I1D.js";import{a as A,n as j}from"./date-filter-DUgG-9PY.js";function M({variant:e,value:t,markedDays:n,error:r}){let[i,a]=(0,L.useState)(t===`chosen`?B:null);return(0,R.jsx)(`div`,{className:`h-[400px] w-64`,children:(0,R.jsx)(s,{variant:e,value:i,onChange:a,marked:n?V:[],error:r,className:e===`field`?`h-9 w-full`:void 0})})}function N({elegido:e=B,max:t,yearNav:n=!0,verMes:r=e}){let[i,a]=(0,L.useState)(new Date(r.getFullYear(),r.getMonth(),1)),[o,s]=(0,L.useState)(e);return(0,R.jsx)(U,{children:(0,R.jsx)(c,{month:i,onMonthChange:a,from:o,to:o,onPick:s,marked:V,max:t,yearNav:n})})}function P(){let e=(0,L.useRef)(null),[t,n]=(0,L.useState)([]);return(0,L.useLayoutEffect)(()=>{n(Y.map(([,t])=>{let n=e.current?.querySelector(t);return n?S(n):null}))},[]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{ref:e,children:(0,R.jsx)(N,{})}),(0,R.jsx)(v,{encabezado:[`Part`,`Width`,`Height`,`Text`,`Radius`],minimo:560,children:Y.map(([e],n)=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:e}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:t[n]?.ancho??`—`}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:t[n]?.alto??`—`}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:t[n]?`${t[n].texto} · ${t[n].peso}`:`—`}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:t[n]?.radio??`—`})]},e))})]})}function F({nombre:e,children:t}){let{ref:n,m:r}=y(`button`);return(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold whitespace-nowrap`,children:e}),(0,R.jsx)(`td`,{children:(0,R.jsx)(`div`,{ref:n,className:`inline-flex`,children:t})}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:r?.alto}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:r?.padding}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:r?`${r.texto} · ${r.peso}`:``}),(0,R.jsx)(`td`,{className:`tabular-nums`,children:r?.radio})]})}function I(){let[e,t]=(0,L.useState)(new Date(1990,0,1));return(0,R.jsxs)(`span`,{className:`flex items-center gap-3 text-[13px] text-ink`,children:[(0,R.jsx)(l,{month:e,onMonthChange:t,tope:new Date}),` `,e.toLocaleDateString(`en-US`,{month:`long`,year:`numeric`})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(),r(),d(),u(),A(),f(),g(),k(),R=n(),z={title:`Components/Forms and input/DatePicker`,parameters:{layout:`padded`,docs:{description:{component:["Elegir **un día** (`@/components/ui/date-picker`). Para filtrar una lista por un día o un rango está *Components / Forms and input / Date filter*, que usa el mismo campo y el mismo calendario (`MonthCalendar`).",``,'**Dos looks:** *field* en formularios y drawers (dd-mm-aaaa, como el Figma; texto regular y foco con borde azul, como los demás campos; 36px con `className="h-9 w-full"`) · *toolbar* en la barra de una pantalla (Dashboard): "Feb 28, 2026", medium, hover gris y anillo de foco, el mismo campo que el Date filter; su icono es el Calendar lineal, el mismo de Today y del saludo del Topbar.',``,`**El calendario:** el elegido en azul lleno, hoy en azul y negrita, punto en los días con contenido, saltos de mes y de año. Se abre en un popover de Radix: devuelve el foco al cerrar, Escape lo cierra y se da vuelta si no entra.`,``,`**Probalo:** en *Playground* abrí el campo y elegí un día; desde *Controls* cambiá el look, arrancá vacío o con fecha, sacá los puntos o mostralo con error.`].join(`
`)}}},args:{variant:`field`,value:`chosen`,markedDays:!0,error:!1},argTypes:{variant:{control:`inline-radio`,options:[`field`,`toolbar`],description:`field: formulario (dd-mm-aaaa) · toolbar: barra de una pantalla ("Feb 28, 2026").`},value:{control:`inline-radio`,options:[`empty`,`chosen`],description:`Sin fecha (placeholder) o con un día elegido.`},markedDays:{control:`boolean`,description:`Punto en los días con contenido (en el Dashboard, los días con turnos).`},error:{control:`boolean`,description:`Campo obligatorio sin fecha: borde rojo.`}}},B=new Date(2026,1,28),V=[2,5,9,12,16,19,23,26].map(e=>new Date(2026,1,e)),H={render:e=>(0,R.jsx)(M,{...e},JSON.stringify(e))},U=({children:e})=>(0,R.jsx)(`div`,{className:`w-fit max-w-full rounded-lg bg-popover p-3 shadow-md ring-1 ring-foreground/10`,children:e}),W=({variant:e=`field`,inicial:t=B,error:n,ancho:r})=>{let[i,a]=(0,L.useState)(t);return(0,R.jsx)(s,{variant:e,value:i,onChange:a,error:n,className:r?`h-9 w-[220px]`:void 0})},G=[[`Field`,`Muestra el día elegido (o el placeholder) y abre el calendario. field: dd-mm-aaaa; toolbar: "Feb 28, 2026".`,`DatePicker`],[`Year · month arrows`,`Saltan un año o un mes. Se esconden si hay un tope (max) y no hay nada adelante.`,`NavBtn`],[`Month`,`Mes y año a la vista; se anuncia al cambiar.`,`MonthCalendar`],[`Weekdays`,`Su a Sa, apagados.`,`MonthCalendar`],[`Day`,`Elegido en azul lleno; hoy en azul y negrita; punto si tiene contenido; los de otro mes, apagados. Tocarlo elige y cierra.`,`MonthCalendar`]],K={parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(_,{children:[(0,R.jsx)(w,{titulo:`Field`,nota:`El mismo campo en los dos looks; cambia el formato, el peso de la letra y el foco.`,children:(0,R.jsxs)(x,{children:[(0,R.jsx)(b,{rotulo:`field · in a form (36px)`,children:(0,R.jsx)(W,{ancho:!0})}),(0,R.jsx)(b,{rotulo:`toolbar · Dashboard (32px)`,children:(0,R.jsx)(W,{variant:`toolbar`})})]})}),(0,R.jsxs)(w,{titulo:`Calendar`,nota:`MonthCalendar: el mismo del Date filter.`,children:[(0,R.jsx)(N,{}),(0,R.jsxs)(x,{children:[(0,R.jsx)(b,{rotulo:`Year arrow`,children:(0,R.jsx)(o,{onClick:()=>{},label:`Previous year`,children:(0,R.jsx)(a,{className:`size-4`})})}),(0,R.jsx)(b,{rotulo:`Month arrow`,children:(0,R.jsx)(o,{onClick:()=>{},label:`Previous month`,children:(0,R.jsx)(i,{className:`size-4`})})})]})]}),(0,R.jsx)(T,{partes:G})]})},q={parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(_,{children:[(0,R.jsx)(w,{titulo:`field`,children:(0,R.jsxs)(v,{encabezado:[`State`,`Sample`,`What it means`],minimo:720,children:[(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Empty`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{inicial:null,ancho:!0})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Placeholder apagado.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Chosen`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{ancho:!0})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`El día en dd-mm-aaaa.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Hover`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(C,{selector:`button`,estado:`hover`,children:(0,R.jsx)(W,{ancho:!0})})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Borde más oscuro, como los demás campos.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Keyboard focus`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(C,{selector:`button`,estado:`focus-visible`,children:(0,R.jsx)(W,{ancho:!0})})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Borde azul, como los demás campos. Enter o Espacio lo abre.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Error`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{inicial:null,error:!0,ancho:!0})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Obligatorio sin fecha: borde rojo.`})]})]})}),(0,R.jsx)(w,{titulo:`toolbar`,children:(0,R.jsxs)(v,{encabezado:[`State`,`Sample`,`What it means`],minimo:720,children:[(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Chosen`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{variant:`toolbar`})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`"Feb 28, 2026", medium. En una barra siempre hay un día.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Hover`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(C,{selector:`button`,estado:`hover`,children:(0,R.jsx)(W,{variant:`toolbar`})})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Fondo gris, como el Date filter y Filter.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Keyboard focus`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(C,{selector:`button`,estado:`focus-visible`,children:(0,R.jsx)(W,{variant:`toolbar`})})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Anillo azul, como los botones.`})]})]})}),(0,R.jsx)(w,{titulo:`Calendar`,children:(0,R.jsxs)(`div`,{className:`flex flex-wrap gap-6`,children:[(0,R.jsx)(m,{titulo:`Chosen day · marked days`,nota:`El elegido en azul lleno; punto en los días con contenido.`,children:(0,R.jsx)(N,{})}),(0,R.jsx)(m,{titulo:`Today`,nota:`Hoy, sin elegir, en azul y negrita (antes era un fondo celeste: ahora el celeste es el medio de un rango).`,children:(0,R.jsx)(N,{elegido:new Date(new Date().getFullYear(),new Date().getMonth()-1,15),verMes:new Date})}),(0,R.jsx)(m,{titulo:`With a max (Date filter)`,nota:`Los días después del tope, deshabilitados; sin flecha hacia adelante.`,children:(0,R.jsx)(N,{elegido:new Date,max:new Date,yearNav:!1})})]})})]})},J={render:e=>(0,R.jsx)(M,{...e}),play:O(E(/28-02-2026/),D(/February 2026/))},Y=[[`Arrow`,`button[aria-label="Previous month"]`],[`Month`,`span[aria-live]`],[`Weekday`,`.grid > span`],[`Day`,`.grid > button`]],X={parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(_,{children:[(0,R.jsx)(w,{titulo:`Which one goes where`,children:(0,R.jsxs)(v,{encabezado:[`Piece`,`Sample`,`Where`],minimo:720,children:[(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`DatePicker · field`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{ancho:!0})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Formularios y drawers: Ledger, Post payment, New appointment, Exceptions, Birthdate.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`DatePicker · toolbar`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(W,{variant:`toolbar`})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`El look del campo; las pantallas usan la DateNav, que lo trae con ‹ Today ›.`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`DateNav`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(p,{value:null,onChange:()=>{},vacio:`All dates`,onClear:()=>{},label:`Filter by date`})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`La fecha de una pantalla (Dashboard, Scheduling) y el filtro de fecha de listas y tablas (Notifications por día o rango; Lab order, Prescription y Referral por mes).`})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`DateFilter`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(j,{value:null,onChange:()=>{}})}),(0,R.jsx)(`td`,{className:`text-ink-medium`,children:`Sin uso en la app desde el 2026-12-02 (Notifications pasó a DateNav). No usarlo.`})]})]})}),(0,R.jsx)(w,{titulo:`Field`,nota:`Medidas leídas del campo dibujado.`,children:(0,R.jsxs)(v,{encabezado:[`Look`,`Sample`,`Height`,`Padding`,`Text`,`Radius`],minimo:720,children:[(0,R.jsx)(F,{nombre:`field (form)`,children:(0,R.jsx)(W,{ancho:!0})}),(0,R.jsx)(F,{nombre:`toolbar`,children:(0,R.jsx)(W,{variant:`toolbar`})})]})}),(0,R.jsx)(w,{titulo:`Calendar`,nota:`Medidas leídas del calendario de arriba.`,children:(0,R.jsx)(P,{})}),(0,R.jsx)(w,{titulo:`Colors`,nota:`Tokens de date-picker.tsx; su valor está en src/index.css.`,children:(0,R.jsxs)(v,{encabezado:[`Part`,`Token`],minimo:480,children:[(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Field`}),(0,R.jsxs)(`td`,{children:[(0,R.jsx)(h,{nombre:`line`}),` border · `,(0,R.jsx)(h,{nombre:`ink`}),` text · placeholder `,(0,R.jsx)(h,{nombre:`ink-faint`})]})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Open · focus`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(h,{nombre:`dash-blue`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Error`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(h,{nombre:`field-error`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Chosen day`}),(0,R.jsxs)(`td`,{children:[(0,R.jsx)(h,{nombre:`primary`}),` · text `,(0,R.jsx)(h,{nombre:`primary-foreground`})]})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Hover day`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(h,{nombre:`accent`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Today · dot`}),(0,R.jsxs)(`td`,{children:[(0,R.jsx)(h,{nombre:`dash-blue`}),` · dot `,(0,R.jsx)(h,{nombre:`primary`})]})]})]})}),(0,R.jsx)(w,{titulo:`Rules`,children:(0,R.jsxs)(`ul`,{className:`flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium`,children:[(0,R.jsx)(`li`,{children:`One calendar for the whole app: MonthCalendar, in DatePicker and Date filter. Never a calendar by hand.`}),(0,R.jsx)(`li`,{children:`In a form, field (dd-mm-aaaa, 36px). On a screen toolbar, toolbar ("Feb 28, 2026", 32px).`}),(0,R.jsx)(`li`,{children:`The popover is Radix: Escape closes it, focus goes back to the field and it flips when there is no room.`}),(0,R.jsx)(`li`,{children:`Today in blue bold; the chosen day in solid blue; dots for days with content.`}),(0,R.jsx)(`li`,{children:`Colors always from tokens.`})]})})]})},Z={parameters:{controls:{disable:!0}},render:()=>(0,R.jsx)(I,{})},Q=[`Playground`,`Parts`,`States`,`Open`,`Specs`,`EditableYear`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <Demo key={JSON.stringify(args)} {...args} />
}`,...H.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Field" nota="El mismo campo en los dos looks; cambia el formato, el peso de la letra y el foco.">
        <Muestras>
          <ConRotulo rotulo="field · in a form (36px)"><Campo ancho /></ConRotulo>
          <ConRotulo rotulo="toolbar · Dashboard (32px)"><Campo variant="toolbar" /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Calendar" nota="MonthCalendar: el mismo del Date filter.">
        <Mes />
        <Muestras>
          <ConRotulo rotulo="Year arrow"><NavBtn onClick={() => {}} label="Previous year"><ChevronsLeft className="size-4" /></NavBtn></ConRotulo>
          <ConRotulo rotulo="Month arrow"><NavBtn onClick={() => {}} label="Previous month"><ChevronLeft className="size-4" /></NavBtn></ConRotulo>
        </Muestras>
      </Bloque>
      <TablaPartes partes={PARTES} />
    </Lienzo>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="field">
        <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
          <tr><td className="font-semibold">Empty</td><td><Campo inicial={null} ancho /></td><td className="text-ink-medium">Placeholder apagado.</td></tr>
          <tr><td className="font-semibold">Chosen</td><td><Campo ancho /></td><td className="text-ink-medium">El día en dd-mm-aaaa.</td></tr>
          <tr><td className="font-semibold">Hover</td><td><Forzar selector="button" estado="hover"><Campo ancho /></Forzar></td><td className="text-ink-medium">Borde más oscuro, como los demás campos.</td></tr>
          <tr><td className="font-semibold">Keyboard focus</td><td><Forzar selector="button" estado="focus-visible"><Campo ancho /></Forzar></td><td className="text-ink-medium">Borde azul, como los demás campos. Enter o Espacio lo abre.</td></tr>
          <tr><td className="font-semibold">Error</td><td><Campo inicial={null} error ancho /></td><td className="text-ink-medium">Obligatorio sin fecha: borde rojo.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="toolbar">
        <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
          <tr><td className="font-semibold">Chosen</td><td><Campo variant="toolbar" /></td><td className="text-ink-medium">"Feb 28, 2026", medium. En una barra siempre hay un día.</td></tr>
          <tr><td className="font-semibold">Hover</td><td><Forzar selector="button" estado="hover"><Campo variant="toolbar" /></Forzar></td><td className="text-ink-medium">Fondo gris, como el Date filter y Filter.</td></tr>
          <tr><td className="font-semibold">Keyboard focus</td><td><Forzar selector="button" estado="focus-visible"><Campo variant="toolbar" /></Forzar></td><td className="text-ink-medium">Anillo azul, como los botones.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Calendar">
        <div className="flex flex-wrap gap-6">
          <Muestra titulo="Chosen day · marked days" nota="El elegido en azul lleno; punto en los días con contenido.">
            <Mes />
          </Muestra>
          <Muestra titulo="Today" nota="Hoy, sin elegir, en azul y negrita (antes era un fondo celeste: ahora el celeste es el medio de un rango).">
            <Mes elegido={new Date(new Date().getFullYear(), new Date().getMonth() - 1, 15)} verMes={new Date()} />
          </Muestra>
          <Muestra titulo="With a max (Date filter)" nota="Los días después del tope, deshabilitados; sin flecha hacia adelante.">
            <Mes elegido={new Date()} max={new Date()} yearNav={false} />
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />,
  play: secuencia(pulsar(/28-02-2026/), esperar(/February 2026/))
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Which one goes where">
        <Tabla encabezado={['Piece', 'Sample', 'Where']} minimo={720}>
          <tr><td className="font-semibold">DatePicker · field</td><td><Campo ancho /></td><td className="text-ink-medium">Formularios y drawers: Ledger, Post payment, New appointment, Exceptions, Birthdate.</td></tr>
          <tr><td className="font-semibold">DatePicker · toolbar</td><td><Campo variant="toolbar" /></td><td className="text-ink-medium">El look del campo; las pantallas usan la DateNav, que lo trae con ‹ Today ›.</td></tr>
          <tr><td className="font-semibold">DateNav</td><td><DateNav value={null} onChange={() => {}} vacio="All dates" onClear={() => {}} label="Filter by date" /></td><td className="text-ink-medium">La fecha de una pantalla (Dashboard, Scheduling) y el filtro de fecha de listas y tablas (Notifications por día o rango; Lab order, Prescription y Referral por mes).</td></tr>
          <tr><td className="font-semibold">DateFilter</td><td><DateFilter value={null} onChange={() => {}} /></td><td className="text-ink-medium">Sin uso en la app desde el 2026-12-02 (Notifications pasó a DateNav). No usarlo.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Field" nota="Medidas leídas del campo dibujado.">
        <Tabla encabezado={['Look', 'Sample', 'Height', 'Padding', 'Text', 'Radius']} minimo={720}>
          <MedidaCampo nombre="field (form)"><Campo ancho /></MedidaCampo>
          <MedidaCampo nombre="toolbar"><Campo variant="toolbar" /></MedidaCampo>
        </Tabla>
      </Bloque>
      <Bloque titulo="Calendar" nota="Medidas leídas del calendario de arriba.">
        <MedirMes />
      </Bloque>
      <Bloque titulo="Colors" nota="Tokens de date-picker.tsx; su valor está en src/index.css.">
        <Tabla encabezado={['Part', 'Token']} minimo={480}>
          <tr><td className="font-semibold">Field</td><td><Token nombre="line" /> border · <Token nombre="ink" /> text · placeholder <Token nombre="ink-faint" /></td></tr>
          <tr><td className="font-semibold">Open · focus</td><td><Token nombre="dash-blue" /></td></tr>
          <tr><td className="font-semibold">Error</td><td><Token nombre="field-error" /></td></tr>
          <tr><td className="font-semibold">Chosen day</td><td><Token nombre="primary" /> · text <Token nombre="primary-foreground" /></td></tr>
          <tr><td className="font-semibold">Hover day</td><td><Token nombre="accent" /></td></tr>
          <tr><td className="font-semibold">Today · dot</td><td><Token nombre="dash-blue" /> · dot <Token nombre="primary" /></td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Rules">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
          <li>One calendar for the whole app: MonthCalendar, in DatePicker and Date filter. Never a calendar by hand.</li>
          <li>In a form, field (dd-mm-aaaa, 36px). On a screen toolbar, toolbar ("Feb 28, 2026", 32px).</li>
          <li>The popover is Radix: Escape closes it, focus goes back to the field and it flips when there is no room.</li>
          <li>Today in blue bold; the chosen day in solid blue; dots for days with content.</li>
          <li>Colors always from tokens.</li>
        </ul>
      </Bloque>
    </Lienzo>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <AnioDemo />
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as EditableYear,J as Open,K as Parts,H as Playground,X as Specs,q as States,Q as __namedExportsOrder,z as default};