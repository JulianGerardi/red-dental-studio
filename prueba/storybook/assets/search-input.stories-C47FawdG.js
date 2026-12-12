import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./search-input-8VsT048-.js";import{f as a,i as o,n as s,o as c,s as l,t as u,u as d}from"./kit-BQI-nggt.js";function f({inicial:e=``,...t}){let[n,r]=(0,p.useState)(e);return(0,m.jsx)(i,{value:n,onChange:r,"aria-label":t.placeholder??`Search`,placeholder:`Search patients by name`,...t})}var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{p=t(),a(),r(),m=n(),h={title:`Components/Forms and input/SearchInput`,parameters:{layout:`padded`,docs:{description:{component:["El buscador de una lista: lupa, el texto y, con `clearable`, la ✕ para borrar. Mismos tamaños que `Button` (sm 28 · md 32 · lg 36), 320 px por defecto. Lo usan las tablas (md), los paneles y las cards (sm: Today appointments, Recent patients, Find patient) y `SettingsSearch`.",``,`El placeholder dice qué lista: *Search patients by name*, *Search fee schedules* (ver *Content / Writing guidelines*). Filtra mientras se escribe.`,``,"**Probalo:** en *Playground* escribí, cambiá el tamaño y prendé `clearable`."].join(`
`)}}},args:{size:`md`,clearable:!0,disabled:!1,placeholder:`Search patients by name`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`sm dentro de una card, md en la barra de una tabla, lg en un formulario.`},clearable:{control:`boolean`,description:`La ✕ para borrar cuando hay texto.`},disabled:{control:`boolean`},placeholder:{control:`text`}}},g={render:e=>(0,m.jsx)(f,{...e})},_={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(o,{children:(0,m.jsx)(u,{titulo:`Parts`,children:(0,m.jsx)(d,{partes:[[`Lupa`,`A la izquierda, ink-faint; no recibe clics.`,`Search (lucide)`],[`Campo`,`Texto del tamaño del botón; borde line y foco azul.`,`input`],[`✕`,`Sólo con clearable y texto: borra y devuelve el foco.`,`button`]]})})})},v={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(o,{children:(0,m.jsx)(u,{titulo:`States`,children:(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{rotulo:`Empty`,children:(0,m.jsx)(f,{})}),(0,m.jsx)(s,{rotulo:`With text`,children:(0,m.jsx)(f,{inicial:`Sarah`,clearable:!0})}),(0,m.jsx)(s,{rotulo:`Disabled`,children:(0,m.jsx)(f,{disabled:!0})}),(0,m.jsx)(s,{rotulo:`sm (in a card)`,children:(0,m.jsx)(f,{size:`sm`,placeholder:`Search today's appointments`})}),(0,m.jsx)(s,{rotulo:`lg (in a form)`,children:(0,m.jsx)(f,{size:`lg`})})]})})})},y={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(l,{piezas:[`sm`,`md`,`lg`].map(e=>({nombre:e,selector:`input`,children:(0,m.jsx)(f,{size:e})}))})},b=[`Playground`,`Parts`,`States`,`Specs`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: a => <Vivo {...a} />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Lupa', 'A la izquierda, ink-faint; no recibe clics.', 'Search (lucide)'], ['Campo', 'Texto del tamaño del botón; borde line y foco azul.', 'input'], ['✕', 'Sólo con clearable y texto: borra y devuelve el foco.', 'button']]} />
      </Bloque>
    </Lienzo>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Empty"><Vivo /></ConRotulo>
          <ConRotulo rotulo="With text"><Vivo inicial="Sarah" clearable /></ConRotulo>
          <ConRotulo rotulo="Disabled"><Vivo disabled /></ConRotulo>
          <ConRotulo rotulo="sm (in a card)"><Vivo size="sm" placeholder="Search today's appointments" /></ConRotulo>
          <ConRotulo rotulo="lg (in a form)"><Vivo size="lg" /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SpecsMedidas piezas={(['sm', 'md', 'lg'] as const).map(s => ({
    nombre: s,
    selector: 'input',
    children: <Vivo size={s} />
  }))} />
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Parts,g as Playground,y as Specs,v as States,b as __namedExportsOrder,h as default};