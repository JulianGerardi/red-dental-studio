import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,d as i,f as a,i as o,l as s,s as c,t as l,u}from"./kit-BQI-nggt.js";import{n as d,t as f}from"./employees-tZGNx4VW.js";import{n as p,t as m}from"./LinkExistingPerson-Q3Gl-WHd.js";function h({vincular:e=!0,elegido:t=!1}){let[n,r]=(0,g.useState)(e),[i,a]=(0,g.useState)(t?v:null);return(0,_.jsx)(m,{vincular:n,onVincular:r,vinculado:i,onSeleccionar:a})}var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{g=t(),d(),p(),a(),_=n(),v=f.find(e=>e.esProvider),y={title:`Modules/Settings/LinkExistingPerson`,parameters:{layout:`padded`,docs:{decisionsFrom:`components/settings/LinkExistingPerson.tsx`,description:{component:["**Link existing person** del drawer New employee (`LinkExistingPerson`): vincula el empleado nuevo a un provider que ya existe, en vez de cargar sus datos de nuevo.",``,"- **El buscador de personas de la app** (`PersonSearchField`, #288): resultados y persona elegida con `PersonaFila`, DOB y email como chips; la elegida en `TARJETA_SELECCIONADA` con su ✕, igual que el guardián de New patient.","- Se fue *Reset selection*: repetía la ✕. Toda persona que se busca va con `PersonSearchField` + `chipsPersona`.","- Sólo providers, y nunca el propio empleado (`excluirId`).",``,`**Probalo:** en *Playground* prendé la casilla, buscá un nombre y elegí; la ✕ lo saca.`].join(`
`)}}},args:{vincular:!0,elegido:!1},argTypes:{vincular:{control:`boolean`,description:`La casilla "Link to an existing person".`},elegido:{control:`boolean`,description:`Arranca con un provider elegido.`}},decorators:[e=>(0,_.jsx)(`div`,{className:`min-h-72 w-[420px] max-w-full`,children:(0,_.jsx)(e,{})})]},b={controls:{disable:!0}},x={render:e=>(0,_.jsx)(h,{...e},JSON.stringify(e))},S={parameters:b,render:()=>(0,_.jsxs)(o,{children:[(0,_.jsx)(l,{children:(0,_.jsx)(`div`,{className:`w-[420px]`,children:(0,_.jsx)(h,{elegido:!0})})}),(0,_.jsx)(u,{partes:[[`Checkbox`,`Prende el vínculo; al apagarlo se borra lo elegido.`,`LinkPersonCheckbox · ui/checkbox`],[`Search`,`Busca entre los providers; sin coincidencias, "No provider matches that search."`,`PersonSearchField`],[`Result`,`Nombre y los chips de DOB y email.`,`PersonaFila · chipsPersona`],[`Selected person`,`La elegida en la card de lo seleccionado, con su ✕ (hover blanco).`,`TARJETA_SELECCIONADA`]]})]})},C={parameters:b,render:()=>(0,_.jsx)(o,{children:(0,_.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,_.jsx)(r,{titulo:`Off`,nota:`Sin vínculo: sólo la casilla.`,ancho:420,children:(0,_.jsx)(h,{vincular:!1})}),(0,_.jsx)(r,{titulo:`Empty search`,nota:`La casilla prendida, nada elegido todavía.`,ancho:420,children:(0,_.jsx)(h,{})}),(0,_.jsx)(r,{titulo:`Selected`,nota:`Con TARJETA_SELECCIONADA, sin anillo azul.`,ancho:420,children:(0,_.jsx)(h,{elegido:!0})})]})})},w={parameters:b,render:()=>(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{piezas:[{nombre:`Selected person`,selector:`input ~ *, [class*="rounded"]`,children:(0,_.jsx)(`div`,{className:`w-[420px]`,children:(0,_.jsx)(h,{elegido:!0})})}]}),(0,_.jsx)(o,{children:(0,_.jsx)(l,{titulo:`Colors`,children:(0,_.jsxs)(s,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Selected card`}),(0,_.jsxs)(`td`,{children:[`TARJETA_SELECCIONADA · `,(0,_.jsx)(i,{nombre:`info-bg`})]})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`✕ hover`}),(0,_.jsx)(`td`,{children:(0,_.jsx)(i,{nombre:`surface`})})]})]})})})]})},T=[`Playground`,`Parts`,`States`,`Specs`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: a => <Demo key={JSON.stringify(a)} {...a} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque><div className="w-[420px]"><Demo elegido /></div></Bloque>
      <TablaPartes partes={[['Checkbox', 'Prende el vínculo; al apagarlo se borra lo elegido.', 'LinkPersonCheckbox · ui/checkbox'], ['Search', 'Busca entre los providers; sin coincidencias, "No provider matches that search."', 'PersonSearchField'], ['Result', 'Nombre y los chips de DOB y email.', 'PersonaFila · chipsPersona'], ['Selected person', 'La elegida en la card de lo seleccionado, con su ✕ (hover blanco).', 'TARJETA_SELECCIONADA']]} />
    </Lienzo>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Off" nota="Sin vínculo: sólo la casilla." ancho={420}><Demo vincular={false} /></Muestra>
        <Muestra titulo="Empty search" nota="La casilla prendida, nada elegido todavía." ancho={420}><Demo /></Muestra>
        <Muestra titulo="Selected" nota="Con TARJETA_SELECCIONADA, sin anillo azul." ancho={420}><Demo elegido /></Muestra>
      </div>
    </Lienzo>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={[{
      nombre: 'Selected person',
      selector: 'input ~ *, [class*="rounded"]',
      children: <div className="w-[420px]"><Demo elegido /></div>
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Selected card</td><td>TARJETA_SELECCIONADA · <Token nombre="info-bg" /></td></tr>
            <tr><td className="font-semibold">✕ hover</td><td><Token nombre="surface" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as Parts,x as Playground,w as Specs,C as States,T as __namedExportsOrder,y as default};