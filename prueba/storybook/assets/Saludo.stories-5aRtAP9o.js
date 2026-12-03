import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{at as r,it as i,nt as a,rt as o}from"./iframe-DR7Ejzlu.js";import{a as s,d as c,f as l,i as u,l as d,p as f,t as p,u as m}from"./kit-BQI-nggt.js";function h(){let e=(0,g.useRef)(null),[t,n]=(0,g.useState)([]);return(0,g.useLayoutEffect)(()=>{n(E.map(([,t])=>{let n=e.current?.querySelector(t);return n?f(n):null}))},[]),(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`div`,{ref:e,children:(0,_.jsx)(S,{children:(0,_.jsx)(a,{fecha:y})})}),(0,_.jsx)(d,{encabezado:[`Part`,`Size`,`Text`,`Icon`],minimo:480,children:E.map(([e],n)=>(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:e}),(0,_.jsx)(`td`,{className:`tabular-nums`,children:n===0&&t[n]?`${t[n].ancho} × ${t[n].alto}`:`—`}),(0,_.jsx)(`td`,{className:`tabular-nums`,children:n>0&&t[n]?`${t[n].texto} · ${t[n].peso}`:`—`}),(0,_.jsx)(`td`,{className:`tabular-nums`,children:n===0?t[n]?.icono??`—`:`—`})]},e))})]})}var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{g=t(),i(),l(),_=n(),v={"Saturday, February 28, 2026":new Date(2026,1,28),"Monday, November 30, 2026":new Date(2026,10,30),"Wednesday, September 30, 2026 (longest)":new Date(2026,8,30)},y=v[`Saturday, February 28, 2026`],b={title:`Modules/Layout/Greeting`,parameters:{layout:`padded`,docs:{jira:[`CON-2933`],description:{component:['El saludo del Topbar (`@/components/layout/Saludo`, dashboard.md, 2026-11-30): **el calendario en su cuadrado celeste** y al lado dos renglones fijos, **"Hi! Dentist Sarah"** arriba y **la fecha del día** abajo ("Monday, November 30, 2026").',``,`- **Sin emoji ni animación:** antes se escribía letra por letra con 👋 y 📅; los emoji se veían distinto en cada sistema y la animación no dejaba leer saludo y fecha a la vez.`,"- **El ícono nombra** (la fecha), así que va en `CAJA_ICONO` de 32, como la campana (*Foundations / Icons*).",`- **Alineado con la página:** el cuadrado arranca en el mismo borde que el título de la pantalla, en todos los anchos (el Topbar lleva el mismo margen que el contenido). Se ve desde 1024px.`,``,`**Probalo:** en *Playground* elegí el día desde *Controls*.`].join(`
`)}}},args:{day:`Saturday, February 28, 2026`},argTypes:{day:{control:`select`,options:Object.keys(v),description:`El día que se muestra; en la app, hoy.`}}},x={controls:{disable:!0}},S=({children:e})=>(0,_.jsx)(`div`,{className:`flex h-16 items-center rounded-lg bg-white px-4 shadow-panel`,children:e}),C={render:({day:e})=>(0,_.jsx)(S,{children:(0,_.jsx)(a,{fecha:v[e]})})},w={parameters:x,render:()=>(0,_.jsxs)(u,{children:[(0,_.jsx)(p,{nota:`El cuadrado con el calendario y, al lado, el saludo y la fecha.`,children:(0,_.jsx)(S,{children:(0,_.jsx)(a,{fecha:y})})}),(0,_.jsx)(m,{partes:[[`Icon`,`Calendar de 16 en el cuadrado celeste de 32: el ícono que nombra la fecha, el mismo Calendar del campo de fecha.`,`CAJA_ICONO · Calendar`],[`Greeting`,`"${r(`Dentist`,`Sarah`)}", el texto del Figma con el cargo y el nombre de My profile. 14px Medium negro.`,`saludoDe`],[`Date`,`El día de hoy, "${o(y)}". 13px Regular gris.`,`fechaDelDia`]]})]})},T={parameters:x,render:()=>(0,_.jsx)(u,{children:(0,_.jsxs)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:[(0,_.jsx)(s,{titulo:`Default`,nota:`Siempre igual: no cambia al pasar el mouse, no es un botón.`,children:(0,_.jsx)(S,{children:(0,_.jsx)(a,{fecha:y})})}),(0,_.jsx)(s,{titulo:`Longest date`,nota:`El día y el mes más largos (unos 190px): entra en una línea; el Topbar lo muestra desde 1024px.`,children:(0,_.jsx)(S,{children:(0,_.jsx)(a,{fecha:v[`Wednesday, September 30, 2026 (longest)`]})})})]})})},E=[[`Icon box`,`[aria-hidden]`],[`Greeting`,`p > span:first-child`],[`Date`,`p > span:last-child`]],D={parameters:x,render:()=>(0,_.jsxs)(u,{children:[(0,_.jsx)(p,{titulo:`Size`,nota:`Leído del saludo dibujado. Entre el cuadrado y el texto, 10px.`,children:(0,_.jsx)(h,{})}),(0,_.jsx)(p,{titulo:`Colors`,children:(0,_.jsxs)(d,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Icon box`}),(0,_.jsxs)(`td`,{children:[(0,_.jsx)(c,{nombre:`info-bg`}),` · icon `,(0,_.jsx)(c,{nombre:`dash-busy-fg`})]})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Greeting`}),(0,_.jsx)(`td`,{children:(0,_.jsx)(c,{nombre:`ink`})})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Date`}),(0,_.jsx)(`td`,{children:(0,_.jsx)(c,{nombre:`ink-muted`})})]})]})})]})},O=[`Playground`,`Parts`,`States`,`Specs`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: ({
    day
  }) => <Barra><Saludo fecha={DIAS[day]} /></Barra>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="El cuadrado con el calendario y, al lado, el saludo y la fecha.">
        <Barra><Saludo fecha={DIA} /></Barra>
      </Bloque>
      <TablaPartes partes={[['Icon', 'Calendar de 16 en el cuadrado celeste de 32: el ícono que nombra la fecha, el mismo Calendar del campo de fecha.', 'CAJA_ICONO · Calendar'], ['Greeting', \`"\${saludoDe('Dentist', 'Sarah')}", el texto del Figma con el cargo y el nombre de My profile. 14px Medium negro.\`, 'saludoDe'], ['Date', \`El día de hoy, "\${fechaDelDia(DIA)}". 13px Regular gris.\`, 'fechaDelDia']]} />
    </Lienzo>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="grid gap-6 md:grid-cols-2">
        <Muestra titulo="Default" nota="Siempre igual: no cambia al pasar el mouse, no es un botón.">
          <Barra><Saludo fecha={DIA} /></Barra>
        </Muestra>
        <Muestra titulo="Longest date" nota="El día y el mes más largos (unos 190px): entra en una línea; el Topbar lo muestra desde 1024px.">
          <Barra><Saludo fecha={DIAS['Wednesday, September 30, 2026 (longest)']} /></Barra>
        </Muestra>
      </div>
    </Lienzo>
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Size" nota="Leído del saludo dibujado. Entre el cuadrado y el texto, 10px.">
        <Medidas />
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={420}>
          <tr><td className="font-semibold">Icon box</td><td><Token nombre="info-bg" /> · icon <Token nombre="dash-busy-fg" /></td></tr>
          <tr><td className="font-semibold">Greeting</td><td><Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Date</td><td><Token nombre="ink-muted" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as Parts,C as Playground,D as Specs,T as States,O as __namedExportsOrder,b as default};