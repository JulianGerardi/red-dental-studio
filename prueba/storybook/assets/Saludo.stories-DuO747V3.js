import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{Q as n,Z as r}from"./iframe-C5W3gC_9.js";import{a as i,d as a,f as o,i as s,l as c,m as l,t as u,u as d}from"./kit-Di92TvVK.js";function f(){let{ref:e,m:t}=l(`p`);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{ref:e,children:(0,p.jsx)(_,{children:(0,p.jsx)(r,{fecha:m})})}),(0,p.jsx)(c,{encabezado:[`Part`,`Text`,`Gap`],minimo:420,children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Greeting`}),(0,p.jsxs)(`td`,{className:`tabular-nums`,children:[t?.texto,` · `,t?.peso]}),(0,p.jsx)(`td`,{className:`tabular-nums`,children:t?.gap})]})})]})}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),p=t(),m=new Date(2026,1,28),h={title:`Modules/Layout/Greeting`,parameters:{layout:`padded`,docs:{description:{component:['El saludo del Topbar (`@/components/layout/Saludo`, Julián, 2026-10-13): **"Hi! Dentist Sarah" se escribe letra por letra**, se borra y en su lugar se escribe **la fecha del día** ("Saturday - February 28, 2026"), con el calendario en vez de la mano.',``,`**Cuándo se anima:** una vez por sesión del navegador; al recargar o volver a entrar en la misma pestaña va la fecha directo. Con *reducir movimiento* activado, también la fecha directo. El lector de pantalla lee saludo y fecha juntos, nunca letra por letra. Se ve desde 1024px, como el saludo de antes.`,``,`**Probalo:** en *Playground* elegí la animación o cada estado fijo desde *Controls*; "Replay" la vuelve a escribir.`].join(`
`)}}},args:{mode:`Animated`},argTypes:{mode:{control:`inline-radio`,options:[`Animated`,`Greeting`,`Date`],description:`La animación completa o un estado fijo.`}}},g={controls:{disable:!0}},_=({children:e})=>(0,p.jsx)(`div`,{className:`flex h-16 items-center rounded-lg bg-white px-4 shadow-panel`,children:e}),v={render:()=>(0,p.jsx)(_,{children:(0,p.jsx)(r,{fecha:m})})},y={parameters:g,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(u,{nota:`Primero el saludo con la mano; después la fecha con el calendario.`,children:(0,p.jsx)(_,{children:(0,p.jsx)(r,{fecha:m})})}),(0,p.jsx)(d,{partes:[[`Icon`,`La mano 👋 con el saludo; el calendario 📅 con la fecha, que entra con un giro corto. Los dos son emoji (3D).`,`Saludo`],[`Text`,`16px Regular negro, en una línea. El saludo es el del Figma; la fecha, "Weekday - Month D, YYYY".`,`SALUDO · fechaDelDia`],[`Caret`,`Barra azul de 2px que titila mientras se escribe; se va al terminar.`,`saludo-cursor`],[`Reserved width`,`Una copia invisible del texto más largo: la barra de arriba no se corre mientras se escribe.`,`grid`],[`Screen reader text`,`Saludo y fecha en un texto oculto; la parte animada va con aria-hidden.`,`sr-only`]]})]})},b={parameters:g,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:(0,p.jsx)(i,{titulo:`Date (end)`,nota:`Así queda, y así se ve directo al volver en la misma sesión o con reducir movimiento.`,children:(0,p.jsx)(_,{children:(0,p.jsx)(r,{fecha:m})})})}),(0,p.jsx)(i,{titulo:`Longest date`,nota:`El día y el mes más largos (unos 300px): entra igual en una línea; el Topbar lo muestra desde 1024px.`,children:(0,p.jsx)(_,{children:(0,p.jsx)(r,{fecha:new Date(2026,8,30)})})})]})},x={parameters:g,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(u,{titulo:`Size`,nota:`Leído del saludo dibujado.`,children:(0,p.jsx)(f,{})}),(0,p.jsx)(u,{titulo:`Colors`,children:(0,p.jsxs)(c,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Text`}),(0,p.jsx)(`td`,{children:`black`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Calendar icon and caret`}),(0,p.jsx)(`td`,{children:(0,p.jsx)(a,{nombre:`dash-blue`})})]})]})})]})},S=[`Playground`,`Parts`,`States`,`Specs`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Barra><Saludo fecha={DIA} /></Barra>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="Primero el saludo con la mano; después la fecha con el calendario.">
        <Barra><Saludo fecha={DIA} /></Barra>
      </Bloque>
      <TablaPartes partes={[['Icon', 'La mano 👋 con el saludo; el calendario 📅 con la fecha, que entra con un giro corto. Los dos son emoji (3D).', 'Saludo'], ['Text', '16px Regular negro, en una línea. El saludo es el del Figma; la fecha, "Weekday - Month D, YYYY".', 'SALUDO · fechaDelDia'], ['Caret', 'Barra azul de 2px que titila mientras se escribe; se va al terminar.', 'saludo-cursor'], ['Reserved width', 'Una copia invisible del texto más largo: la barra de arriba no se corre mientras se escribe.', 'grid'], ['Screen reader text', 'Saludo y fecha en un texto oculto; la parte animada va con aria-hidden.', 'sr-only']]} />
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="grid gap-6 md:grid-cols-2">
        <Muestra titulo="Date (end)" nota="Así queda, y así se ve directo al volver en la misma sesión o con reducir movimiento.">
          <Barra><Saludo fecha={DIA} /></Barra>
        </Muestra>
      </div>
      <Muestra titulo="Longest date" nota="El día y el mes más largos (unos 300px): entra igual en una línea; el Topbar lo muestra desde 1024px.">
        <Barra><Saludo fecha={new Date(2026, 8, 30)} /></Barra>
      </Muestra>
    </Lienzo>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Size" nota="Leído del saludo dibujado.">
        <MedidaTexto />
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={420}>
          <tr><td className="font-semibold">Text</td><td>black</td></tr>
          <tr><td className="font-semibold">Calendar icon and caret</td><td><Token nombre="dash-blue" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Parts,v as Playground,x as Specs,b as States,S as __namedExportsOrder,h as default};