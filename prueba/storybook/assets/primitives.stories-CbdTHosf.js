import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,r as i,t as a}from"./primitives-BvziubNQ.js";import{f as o,i as s,l as c,n as l,s as u,t as d,u as f}from"./kit-BQI-nggt.js";function p({label:e,on:t,inline:n,disabled:i,conTitulo:o}){let[s,c]=(0,m.useState)(t),[l,u]=(0,m.useState)(t);return l!==t&&(u(t),c(t)),(0,h.jsx)(a,{title:o?`Preferences`:void 0,className:`w-[360px]`,children:(0,h.jsx)(r,{label:e,on:s,onChange:c,inline:n,disabled:i})})}var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{m=t(),i(),o(),h=n(),g={title:`Modules/Settings/Card and Toggle`,parameters:{layout:`padded`,docs:{description:{component:["`Card` es la card de Settings (título opcional y cuerpo). `Toggle` es el switch con rótulo de Settings y de las fichas, sobre `ui/switch`.",``,"**Toggle, dos formas (#310, 2026-12-01):** por defecto, rótulo arriba y *Yes / No* al lado, para un formulario; con `inline`, rótulo a la izquierda y el switch después, sin *Yes / No*. Sin `label` y con `ariaLabel`, sólo el switch, para el borde de una fila con título. Ver *Components / Forms and input / Switch*.",``,`**Probalo:** en *Playground* cambiá el rótulo, la forma y el estado desde *Controls*.`].join(`
`)}}},args:{label:`Send appointment reminders`,on:!0,inline:!1,disabled:!1,conTitulo:!0},argTypes:{label:{control:`text`,description:`Qué prende o apaga.`},on:{control:`boolean`,description:`Cómo arranca. Se puede tocar.`},inline:{control:`boolean`,description:`Rótulo a la izquierda, sin Yes / No (fuera de un formulario).`},disabled:{control:`boolean`},conTitulo:{control:`boolean`,name:`card title`,description:`La card con o sin título.`}}},_={render:e=>(0,h.jsx)(p,{...e})},v={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(s,{children:[(0,h.jsx)(d,{titulo:`Card`,nota:`Título opcional arriba y el contenido debajo.`,children:(0,h.jsxs)(`div`,{className:`flex flex-wrap gap-4`,children:[(0,h.jsx)(a,{title:`Preferences`,className:`w-[280px]`,children:`With a title.`}),(0,h.jsx)(a,{className:`w-[280px]`,children:`Plain card body.`})]})}),(0,h.jsx)(f,{partes:[[`Card title`,`Nombra el grupo de ajustes. Opcional.`,`Card title`],[`Label`,`Arriba (formulario) o a la izquierda (inline).`,`Toggle label`],[`Switch`,`El control; toca toda la fila del rótulo.`,`ui/switch`],[`Yes / No`,`Sólo con el rótulo arriba.`,`Toggle`]]})]})},y={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(c,{encabezado:[`State`,`Form`,`Inline`],minimo:640,children:[(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`On`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{label:`Send reminders`,on:!0,onChange:()=>{}})}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{inline:!0,label:`Send reminders`,on:!0,onChange:()=>{}})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Off`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{label:`Send reminders`,on:!1,onChange:()=>{}})}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{inline:!0,label:`Send reminders`,on:!1,onChange:()=>{}})})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Disabled`}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{label:`Send reminders`,on:!0,onChange:()=>{},disabled:!0})}),(0,h.jsx)(`td`,{children:(0,h.jsx)(r,{inline:!0,label:`Send reminders`,on:!0,onChange:()=>{},disabled:!0})})]})]})},b={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(s,{children:[(0,h.jsx)(d,{titulo:`Placement`,nota:`En un formulario, la forma por defecto; en una fila u opción suelta, inline; al borde de una fila con título y bajada, sólo el switch con ariaLabel (#310).`,children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-5`,children:[(0,h.jsx)(l,{rotulo:`Form · label above, Yes / No`,children:(0,h.jsx)(r,{label:`Is active`,on:!0,onChange:()=>{}})}),(0,h.jsx)(l,{rotulo:`inline · label first`,children:(0,h.jsx)(r,{inline:!0,label:`Is clinical practitioner`,on:!0,onChange:()=>{}})}),(0,h.jsx)(l,{rotulo:`ariaLabel only · at the row's edge`,children:(0,h.jsx)(r,{on:!0,onChange:()=>{},ariaLabel:`Use this location as a billing provider`})})]})}),(0,h.jsx)(u,{piezas:[{nombre:`Form label`,selector:`span`,children:(0,h.jsx)(r,{label:`Is active`,on:!0,onChange:()=>{}})},{nombre:`Switch`,selector:`button`,children:(0,h.jsx)(r,{label:`Is active`,on:!0,onChange:()=>{}})},{nombre:`Yes / No`,selector:`label > span`,children:(0,h.jsx)(r,{label:`Is active`,on:!0,onChange:()=>{}})},{nombre:`Inline label`,selector:`span`,children:(0,h.jsx)(r,{inline:!0,label:`Is clinical practitioner`,on:!0,onChange:()=>{}})}]})]})},x=[`Playground`,`Parts`,`States`,`Specs`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Card" nota="Título opcional arriba y el contenido debajo.">
        <div className="flex flex-wrap gap-4">
          <Card title="Preferences" className="w-[280px]">With a title.</Card>
          <Card className="w-[280px]">Plain card body.</Card>
        </div>
      </Bloque>
      <TablaPartes partes={[['Card title', 'Nombra el grupo de ajustes. Opcional.', 'Card title'], ['Label', 'Arriba (formulario) o a la izquierda (inline).', 'Toggle label'], ['Switch', 'El control; toca toda la fila del rótulo.', 'ui/switch'], ['Yes / No', 'Sólo con el rótulo arriba.', 'Toggle']]} />
    </Lienzo>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Tabla encabezado={['State', 'Form', 'Inline']} minimo={640}>
      <tr><td className="font-semibold">On</td><td><Toggle label="Send reminders" on onChange={() => {}} /></td><td><Toggle inline label="Send reminders" on onChange={() => {}} /></td></tr>
      <tr><td className="font-semibold">Off</td><td><Toggle label="Send reminders" on={false} onChange={() => {}} /></td><td><Toggle inline label="Send reminders" on={false} onChange={() => {}} /></td></tr>
      <tr><td className="font-semibold">Disabled</td><td><Toggle label="Send reminders" on onChange={() => {}} disabled /></td><td><Toggle inline label="Send reminders" on onChange={() => {}} disabled /></td></tr>
    </Tabla>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Placement" nota="En un formulario, la forma por defecto; en una fila u opción suelta, inline; al borde de una fila con título y bajada, sólo el switch con ariaLabel (#310).">
        <div className="flex flex-col gap-5">
          <ConRotulo rotulo="Form · label above, Yes / No"><Toggle label="Is active" on onChange={() => {}} /></ConRotulo>
          <ConRotulo rotulo="inline · label first"><Toggle inline label="Is clinical practitioner" on onChange={() => {}} /></ConRotulo>
          <ConRotulo rotulo="ariaLabel only · at the row's edge"><Toggle on onChange={() => {}} ariaLabel="Use this location as a billing provider" /></ConRotulo>
        </div>
      </Bloque>
      <SpecsMedidas piezas={[{
      nombre: 'Form label',
      selector: 'span',
      children: <Toggle label="Is active" on onChange={() => {}} />
    }, {
      nombre: 'Switch',
      selector: 'button',
      children: <Toggle label="Is active" on onChange={() => {}} />
    }, {
      nombre: 'Yes / No',
      selector: 'label > span',
      children: <Toggle label="Is active" on onChange={() => {}} />
    }, {
      nombre: 'Inline label',
      selector: 'span',
      children: <Toggle inline label="Is clinical practitioner" on onChange={() => {}} />
    }]} />
    </Lienzo>
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Parts,_ as Playground,b as Specs,y as States,x as __namedExportsOrder,g as default};