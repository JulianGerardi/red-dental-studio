import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,r as i,t as a}from"./chip-BcA82V5K.js";import{i as o,r as s}from"./pill-D-BXXKGp.js";import{d as c,f as l,i as u,l as d,n as f,o as p,t as m,u as h}from"./kit-BQI-nggt.js";function g(){let[e,t]=(0,v.useState)([`D0140 - Limited oral evaluation – problem focused`,`D1110 - Prophylaxis – adult`,`D2740 - Crown – porcelain/ceramic`]);return(0,y.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[e.map(n=>(0,y.jsx)(a,{removeLabel:`Remove ${n.split(` `)[0]}`,onRemove:()=>t(e.filter(e=>e!==n)),children:n},n)),e.length===0&&(0,y.jsx)(`span`,{className:`text-[13px] text-ink-faint`,children:`No procedures added.`})]})}function _(){let e=[`Amoxicillin 500 mg`,`Ibuprofen 600 mg`,`Chlorhexidine 0.12%`],[t,n]=(0,v.useState)(!1),i=t?e:e.slice(0,1);return(0,y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[i.map(e=>(0,y.jsx)(a,{children:e},e)),!t&&(0,y.jsx)(r,{n:e.length-1,label:`Show ${e.length-1} more medications`,onClick:()=>n(!0)})]})}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{v=t(),i(),o(),l(),y=n(),b={title:`Components/Status indicators/Chips`,component:a,parameters:{layout:`padded`,docs:{decisionsFrom:`components/ui/chip.tsx`,description:{component:["Algo **elegido que se puede sacar**: los códigos CDT de una excepción o de un consentimiento, un filtro aplicado. Celeste (`dash-count-bg`) con texto azul y la ✕ a la derecha.",``,`No es un estado (eso es *Pills*, con borde y color semántico) ni una cuenta (*Counts*). Reemplaza los chips que cada pantalla dibujaba a mano: Manage Exceptions, Consents, los filtros de Treatment, *Selected area* de New Procedure y de Radiography y las franjas de Working Hours.`,``,`**La ✕ siempre a la derecha:** se lee primero qué es y después la acción, es la convención de Gmail, Jira o Material, evita borrar sin querer al tocar el comienzo del chip y coincide con el cerrar de drawers y toasts.`,``,`**Probalo:** en *Playground* cambiá el texto, sacá la ✕ o deshabilitalo desde *Controls*.`].join(`
`)}}},args:{children:`D0140 - Limited oral evaluation – problem focused`,removeLabel:`Remove D0140`,disabled:!1},argTypes:{children:{control:`text`,description:`Lo elegido. Si no entra, termina en “…”.`},removeLabel:{control:`text`,description:`aria-label de la ✕.`},disabled:{control:`boolean`,description:`Se ve al 60% y la ✕ no responde.`},onRemove:{table:{disable:!0}},className:{table:{disable:!0}}}},x={render:e=>(0,y.jsx)(a,{...e,onRemove:()=>{}})},S={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(u,{children:[(0,y.jsx)(m,{titulo:`Parts`,children:(0,y.jsx)(h,{partes:[[`Texto`,`Lo elegido, 12px Medium azul; se corta con “…” si no entra.`,`span`],[`✕`,`Saca el chip; lleva su aria-label (Remove D0140). Sin onRemove no aparece.`,`button`],[`Fondo`,`Celeste, sin borde: lo distingue de una Pill de estado.`,`span`]]})}),(0,y.jsx)(m,{titulo:`Chip vs Pill`,children:(0,y.jsxs)(p,{children:[(0,y.jsx)(f,{rotulo:`Chip: elegido, se saca`,children:(0,y.jsx)(a,{onRemove:()=>{},removeLabel:`Remove D0140`,children:`D0140`})}),(0,y.jsx)(f,{rotulo:`Pill: estado`,children:(0,y.jsx)(s,{tone:`info`,children:`Age limitation`})})]})})]})},C={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(u,{children:[(0,y.jsx)(m,{titulo:`States`,children:(0,y.jsxs)(p,{children:[(0,y.jsx)(f,{rotulo:`Default`,children:(0,y.jsx)(a,{onRemove:()=>{},removeLabel:`Remove D1110`,children:`D1110 - Prophylaxis – adult`})}),(0,y.jsx)(f,{rotulo:`Read only (sin ✕)`,children:(0,y.jsx)(a,{children:`D1110`})}),(0,y.jsx)(f,{rotulo:`Disabled`,children:(0,y.jsx)(a,{disabled:!0,onRemove:()=>{},removeLabel:`Remove D1110`,children:`D1110 - Prophylaxis – adult`})}),(0,y.jsx)(f,{rotulo:`Long text`,children:(0,y.jsx)(`div`,{className:`w-56`,children:(0,y.jsx)(a,{onRemove:()=>{},removeLabel:`Remove D0150`,children:`D0150 - Comprehensive oral evaluation – new or established patient`})})})]})}),(0,y.jsx)(m,{titulo:`In a list`,nota:`Como en Manage Exceptions › Select Procedure: tocá la ✕ para sacar uno.`,children:(0,y.jsx)(g,{})})]})},w={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(u,{children:[(0,y.jsx)(m,{titulo:`Measures`,children:(0,y.jsxs)(d,{encabezado:[`Piece`,`Value`],children:[(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Alto`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:`24px (h-6), radio completo`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Padding`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:`10px a la izquierda; 4px a la derecha con ✕, 10px sin ella`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Texto`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:`12px Medium`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`✕`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:`área 16px, ícono 12px; hover blanco`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Entre chips`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:`gap 6–8px, flex-wrap`})]})]})}),(0,y.jsx)(m,{titulo:`Colors`,children:(0,y.jsxs)(d,{encabezado:[`Piece`,`Token`],children:[(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Fondo`}),(0,y.jsx)(`td`,{children:(0,y.jsx)(c,{nombre:`dash-count-bg`})})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Texto y ✕`}),(0,y.jsx)(`td`,{children:(0,y.jsx)(c,{nombre:`dash-blue`})})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Hover de la ✕`}),(0,y.jsx)(`td`,{children:(0,y.jsx)(c,{nombre:`white`})})]})]})})]})},T={name:`ChipMas (+N)`,parameters:{controls:{disable:!0}},render:()=>(0,y.jsx)(u,{children:(0,y.jsx)(m,{titulo:`+N`,nota:`Mismo alto y color que un chip, sin ✕. Siempre despliega lo que esconde (ningún +N es una etiqueta muerta): medicaciones de Prescription y franjas de Working hours.`,children:(0,y.jsxs)(p,{children:[(0,y.jsx)(f,{rotulo:`Closed → tocá +2`,children:(0,y.jsx)(_,{})}),(0,y.jsx)(f,{rotulo:`Alone`,children:(0,y.jsx)(r,{n:5,label:`Show 5 more hours on Monday`})})]})})})},E=[`Playground`,`Parts`,`States`,`Specs`,`More`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <Chip {...args} onRemove={() => {}} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Texto', 'Lo elegido, 12px Medium azul; se corta con “…” si no entra.', 'span'], ['✕', 'Saca el chip; lleva su aria-label (Remove D0140). Sin onRemove no aparece.', 'button'], ['Fondo', 'Celeste, sin borde: lo distingue de una Pill de estado.', 'span']]} />
      </Bloque>
      <Bloque titulo="Chip vs Pill">
        <Muestras>
          <ConRotulo rotulo="Chip: elegido, se saca"><Chip onRemove={() => {}} removeLabel="Remove D0140">D0140</Chip></ConRotulo>
          <ConRotulo rotulo="Pill: estado"><Pill tone="info">Age limitation</Pill></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Default"><Chip onRemove={() => {}} removeLabel="Remove D1110">D1110 - Prophylaxis – adult</Chip></ConRotulo>
          <ConRotulo rotulo="Read only (sin ✕)"><Chip>D1110</Chip></ConRotulo>
          <ConRotulo rotulo="Disabled"><Chip disabled onRemove={() => {}} removeLabel="Remove D1110">D1110 - Prophylaxis – adult</Chip></ConRotulo>
          <ConRotulo rotulo="Long text"><div className="w-56"><Chip onRemove={() => {}} removeLabel="Remove D0150">D0150 - Comprehensive oral evaluation – new or established patient</Chip></div></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="In a list" nota="Como en Manage Exceptions › Select Procedure: tocá la ✕ para sacar uno.">
        <Lista />
      </Bloque>
    </Lienzo>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Measures">
        <Tabla encabezado={['Piece', 'Value']}>
          <tr><td className="font-semibold">Alto</td><td className="tabular-nums">24px (h-6), radio completo</td></tr>
          <tr><td className="font-semibold">Padding</td><td className="tabular-nums">10px a la izquierda; 4px a la derecha con ✕, 10px sin ella</td></tr>
          <tr><td className="font-semibold">Texto</td><td className="tabular-nums">12px Medium</td></tr>
          <tr><td className="font-semibold">✕</td><td className="tabular-nums">área 16px, ícono 12px; hover blanco</td></tr>
          <tr><td className="font-semibold">Entre chips</td><td className="tabular-nums">gap 6–8px, flex-wrap</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Piece', 'Token']}>
          <tr><td className="font-semibold">Fondo</td><td><Token nombre="dash-count-bg" /></td></tr>
          <tr><td className="font-semibold">Texto y ✕</td><td><Token nombre="dash-blue" /></td></tr>
          <tr><td className="font-semibold">Hover de la ✕</td><td><Token nombre="white" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'ChipMas (+N)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="+N" nota="Mismo alto y color que un chip, sin ✕. Siempre despliega lo que esconde (ningún +N es una etiqueta muerta): medicaciones de Prescription y franjas de Working hours.">
        <Muestras>
          <ConRotulo rotulo="Closed → tocá +2"><ConMas /></ConRotulo>
          <ConRotulo rotulo="Alone"><ChipMas n={5} label="Show 5 more hours on Monday" /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as More,S as Parts,x as Playground,w as Specs,C as States,E as __namedExportsOrder,b as default};