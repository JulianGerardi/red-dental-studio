import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{g as r,v as i}from"./data-table-Bjagt-6Q.js";import{v as a,x as o}from"./form-CBY0axB8.js";import{g as s,o as c}from"./ledger-CZ3NwwJq.js";import{f as l,i as u,n as d,o as f,t as p,u as m}from"./kit-BQI-nggt.js";import{s as h,u as g}from"./ledgerAplicacion-FTMyHsui.js";import{a as _,c as v,i as y,r as b,s as x,t as S}from"./formulario-BQpIWjUs.js";import{n as C,t as w}from"./sede-CTrmEMuP.js";import{a as T,n as E}from"./Ledger-BnWWWNcv.js";function D(){let[e,t]=(0,O.useState)(j[0].clave),[n,r]=(0,O.useState)(new Date);return(0,k.jsx)(b,{titulo:`Payment information`,children:(0,k.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,k.jsx)(S,{value:n,onChange:r}),(0,k.jsx)(x,{opciones:j,value:e,onChange:t}),(0,k.jsx)(a,{label:`Amount`,required:!0,placeholder:`$0.00`,numero:!0})]})})}var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{O=t(),o(),l(),C(),s(),h(),T(),v(),_(),i(),k=n(),A={title:`Modules/Ledger/Ledger drawers parts`,parameters:{layout:`padded`,docs:{jira:[`CON-3738`,`CON-4147`,`CON-3732`],description:{component:["Las piezas que comparten los tres drawers del Ledger y de Billing (*New patient payment (-)*, *Credit adjustment (-)* y *Enter charge (+) adjustment*), como red.dev: los tres botones de la fila del título (`AccionesLedger`), el armado del drawer (`ShellLedger`, con o sin pasos), la card de datos (`SeccionLedger`), *Transaction date* (`CampoFecha`) y *Apply payment to* (`ApplyToSelect`: cada opción con su nombre y quién es; elegir otra recarga los cargos abiertos, CON-3738).",``,"`PillTipo` es la pill de *Type* de las tablas del Ledger y de Billing; en una celda de tabla va en md (auditoría del 2026-11-28).",``,`**Probalo:** en *Playground* cambiá a quién se aplica el pago y la fecha.`].join(`
`)}}}},j=g(`John Smith`,[`Emma Smith`,`Liam Smith`]),M=()=>{},N={render:()=>(0,k.jsx)(`div`,{className:`max-w-[640px]`,children:(0,k.jsx)(D,{})})},P={render:()=>(0,k.jsxs)(u,{children:[(0,k.jsx)(p,{titulo:`Parts`,children:(0,k.jsx)(m,{partes:[[`Acciones`,`Patient payment (-), Credit adjustment (-) y Charge adjustment (+), en la fila del título. Sin permiso de postear en la Location, los tres apagados con el motivo (CON-4218, CON-4131; ver Title actions · without permission).`,`AccionesLedger`],[`Drawer`,`Título, pasos (Payment / Apply) o todo junto, y el pie del sistema.`,`ShellLedger`],[`Card de datos`,`El título de red.dev (Payment information), sin ícono ni plegado.`,`SeccionLedger`],[`Fecha`,`Transaction date, la de hoy de entrada.`,`CampoFecha`],[`Aplicar a`,`Whole household, Self o un dependiente, con quién es debajo.`,`ApplyToSelect`],[`Type`,`La pill del tipo de movimiento en las tablas.`,`PillTipo`]]})}),(0,k.jsx)(p,{titulo:`Title actions`,children:(0,k.jsx)(E,{onAccion:M})}),(0,k.jsx)(p,{titulo:`Type pills`,children:(0,k.jsx)(f,{children:[...new Map(c.map(e=>[e.tipo+(e.monto>0),e])).values()].slice(0,6).map(e=>(0,k.jsx)(d,{rotulo:e.tipo,children:(0,k.jsx)(r,{m:e})},e.id))})})]})},F={render:()=>(0,k.jsx)(u,{children:(0,k.jsx)(p,{titulo:`States`,children:(0,k.jsxs)(f,{children:[(0,k.jsx)(d,{rotulo:`Date required`,children:(0,k.jsx)(`div`,{className:`w-[260px]`,children:(0,k.jsx)(S,{value:null,onChange:M,error:`This field is required.`})})}),(0,k.jsx)(d,{rotulo:`Apply to with error`,children:(0,k.jsx)(`div`,{className:`w-[260px]`,children:(0,k.jsx)(x,{opciones:j,value:``,onChange:M,error:`This field is required.`})})})]})})})},I={name:`Title actions · without permission`,parameters:{docs:{story:{inline:!1,iframeHeight:160}}},render:()=>(0,k.jsx)(w,{sede:`Riverside Care`,children:(0,k.jsx)(`div`,{className:`p-4`,children:(0,k.jsx)(E,{onAccion:M})})})},L={name:`ShellLedger (two steps)`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,k.jsx)(y,{titulo:`Credit adjustment (-)`,pasos:[`Credit`,`Apply`],primero:(0,k.jsx)(D,{}),segundo:(0,k.jsx)(`p`,{className:`text-[13px] text-ink-muted`,children:`Open charges table.`}),onGuardar:M,onCancelar:M})},R=[`Playground`,`Parts`,`States`,`ActionsWithoutPermission`,`Drawer`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-[640px]"><Datos /></div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Acciones', 'Patient payment (-), Credit adjustment (-) y Charge adjustment (+), en la fila del título. Sin permiso de postear en la Location, los tres apagados con el motivo (CON-4218, CON-4131; ver Title actions · without permission).', 'AccionesLedger'], ['Drawer', 'Título, pasos (Payment / Apply) o todo junto, y el pie del sistema.', 'ShellLedger'], ['Card de datos', 'El título de red.dev (Payment information), sin ícono ni plegado.', 'SeccionLedger'], ['Fecha', 'Transaction date, la de hoy de entrada.', 'CampoFecha'], ['Aplicar a', 'Whole household, Self o un dependiente, con quién es debajo.', 'ApplyToSelect'], ['Type', 'La pill del tipo de movimiento en las tablas.', 'PillTipo']]} />
      </Bloque>
      <Bloque titulo="Title actions"><AccionesLedger onAccion={nada} /></Bloque>
      <Bloque titulo="Type pills">
        <Muestras>{[...new Map(MOVIMIENTOS.map(m => [m.tipo + (m.monto > 0), m])).values()].slice(0, 6).map(m => <ConRotulo key={m.id} rotulo={m.tipo}><PillTipo m={m} /></ConRotulo>)}</Muestras>
      </Bloque>
    </Lienzo>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Date required"><div className="w-[260px]"><CampoFecha value={null} onChange={nada} error="This field is required." /></div></ConRotulo>
          <ConRotulo rotulo="Apply to with error"><div className="w-[260px]"><ApplyToSelect opciones={OPCIONES} value="" onChange={nada} error="This field is required." /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Title actions · without permission',
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 160
      }
    }
  },
  render: () => <EnSede sede="Riverside Care"><div className="p-4"><AccionesLedger onAccion={nada} /></div></EnSede>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}})))()}z();export{I as ActionsWithoutPermission,L as Drawer,P as Parts,N as Playground,F as States,R as __namedExportsOrder,A as default};