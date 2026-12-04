import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{g as r,v as i}from"./data-table-BiTtMjHU.js";import{v as a,x as o}from"./form-DNXoO9Xg.js";import{g as s,o as c}from"./ledger-CZ3NwwJq.js";import{f as l,i as u,n as d,o as f,t as p,u as m}from"./kit-BQI-nggt.js";import{s as h,u as g}from"./ledgerAplicacion-FTMyHsui.js";import{a as _,c as v,i as y,r as b,s as x,t as S}from"./formulario-BrZ5SnIR.js";import{a as C,n as w}from"./Ledger-D3LqaLwz.js";function T(){let[e,t]=(0,E.useState)(k[0].clave),[n,r]=(0,E.useState)(new Date);return(0,D.jsx)(b,{titulo:`Payment information`,children:(0,D.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,D.jsx)(S,{value:n,onChange:r}),(0,D.jsx)(x,{opciones:k,value:e,onChange:t}),(0,D.jsx)(a,{label:`Amount`,required:!0,placeholder:`$0.00`,numero:!0})]})})}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{E=t(),o(),l(),s(),h(),C(),v(),_(),i(),D=n(),O={title:`Modules/Ledger/Ledger drawers parts`,parameters:{layout:`padded`,docs:{jira:[`CON-3738`,`CON-4147`,`CON-3732`],description:{component:["Las piezas que comparten los tres drawers del Ledger y de Billing (*New patient payment (-)*, *Credit adjustment (-)* y *Enter charge (+) adjustment*), como red.dev: los tres botones de la fila del título (`AccionesLedger`), el armado del drawer (`ShellLedger`, con o sin pasos), la card de datos (`SeccionLedger`), *Transaction date* (`CampoFecha`) y *Apply payment to* (`ApplyToSelect`: cada opción con su nombre y quién es; elegir otra recarga los cargos abiertos, CON-3738).",``,"`PillTipo` es la pill de *Type* de las tablas del Ledger y de Billing; en una celda de tabla va en md (auditoría del 2026-11-28).",``,`**Probalo:** en *Playground* cambiá a quién se aplica el pago y la fecha.`].join(`
`)}}}},k=g(`John Smith`,[`Emma Smith`,`Liam Smith`]),A=()=>{},j={render:()=>(0,D.jsx)(`div`,{className:`max-w-[640px]`,children:(0,D.jsx)(T,{})})},M={render:()=>(0,D.jsxs)(u,{children:[(0,D.jsx)(p,{titulo:`Parts`,children:(0,D.jsx)(m,{partes:[[`Acciones`,`Patient payment (-), Credit adjustment (-) y Charge adjustment (+), en la fila del título.`,`AccionesLedger`],[`Drawer`,`Título, pasos (Payment / Apply) o todo junto, y el pie del sistema.`,`ShellLedger`],[`Card de datos`,`El título de red.dev (Payment information), sin ícono ni plegado.`,`SeccionLedger`],[`Fecha`,`Transaction date, la de hoy de entrada.`,`CampoFecha`],[`Aplicar a`,`Whole household, Self o un dependiente, con quién es debajo.`,`ApplyToSelect`],[`Type`,`La pill del tipo de movimiento en las tablas.`,`PillTipo`]]})}),(0,D.jsx)(p,{titulo:`Title actions`,children:(0,D.jsx)(w,{onAccion:A})}),(0,D.jsx)(p,{titulo:`Type pills`,children:(0,D.jsx)(f,{children:[...new Map(c.map(e=>[e.tipo+(e.monto>0),e])).values()].slice(0,6).map(e=>(0,D.jsx)(d,{rotulo:e.tipo,children:(0,D.jsx)(r,{m:e})},e.id))})})]})},N={render:()=>(0,D.jsx)(u,{children:(0,D.jsx)(p,{titulo:`States`,children:(0,D.jsxs)(f,{children:[(0,D.jsx)(d,{rotulo:`Date required`,children:(0,D.jsx)(`div`,{className:`w-[260px]`,children:(0,D.jsx)(S,{value:null,onChange:A,error:`This field is required.`})})}),(0,D.jsx)(d,{rotulo:`Apply to with error`,children:(0,D.jsx)(`div`,{className:`w-[260px]`,children:(0,D.jsx)(x,{opciones:k,value:``,onChange:A,error:`This field is required.`})})})]})})})},P={name:`ShellLedger (two steps)`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,D.jsx)(y,{titulo:`Credit adjustment (-)`,pasos:[`Credit`,`Apply`],primero:(0,D.jsx)(T,{}),segundo:(0,D.jsx)(`p`,{className:`text-[13px] text-ink-muted`,children:`Open charges table.`}),onGuardar:A,onCancelar:A})},F=[`Playground`,`Parts`,`States`,`Drawer`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-[640px]"><Datos /></div>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Acciones', 'Patient payment (-), Credit adjustment (-) y Charge adjustment (+), en la fila del título.', 'AccionesLedger'], ['Drawer', 'Título, pasos (Payment / Apply) o todo junto, y el pie del sistema.', 'ShellLedger'], ['Card de datos', 'El título de red.dev (Payment information), sin ícono ni plegado.', 'SeccionLedger'], ['Fecha', 'Transaction date, la de hoy de entrada.', 'CampoFecha'], ['Aplicar a', 'Whole household, Self o un dependiente, con quién es debajo.', 'ApplyToSelect'], ['Type', 'La pill del tipo de movimiento en las tablas.', 'PillTipo']]} />
      </Bloque>
      <Bloque titulo="Title actions"><AccionesLedger onAccion={nada} /></Bloque>
      <Bloque titulo="Type pills">
        <Muestras>{[...new Map(MOVIMIENTOS.map(m => [m.tipo + (m.monto > 0), m])).values()].slice(0, 6).map(m => <ConRotulo key={m.id} rotulo={m.tipo}><PillTipo m={m} /></ConRotulo>)}</Muestras>
      </Bloque>
    </Lienzo>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Date required"><div className="w-[260px]"><CampoFecha value={null} onChange={nada} error="This field is required." /></div></ConRotulo>
          <ConRotulo rotulo="Apply to with error"><div className="w-[260px]"><ApplyToSelect opciones={OPCIONES} value="" onChange={nada} error="This field is required." /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'ShellLedger (two steps)',
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 720
      }
    }
  },
  render: () => <ShellLedger titulo="Credit adjustment (-)" pasos={['Credit', 'Apply']} primero={<Datos />} segundo={<p className="text-[13px] text-ink-muted">Open charges table.</p>} onGuardar={nada} onCancelar={nada} />
}`,...P.parameters?.docs?.source}}}})))()}I();export{P as Drawer,M as Parts,j as Playground,N as States,F as __namedExportsOrder,O as default};