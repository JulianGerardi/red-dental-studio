import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{np as n,rp as r}from"./iframe-Bni12fNG.js";import{d as i,f as a,i as o,l as s,t as c,u as l}from"./kit-Di92TvVK.js";import{r as u,t as d}from"./Login-CL5mKLQ1.js";var f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{u(),r(),a(),f=t(),p={Login:`screens--login`,"Forgot password":`screens--forgot-password`},m={title:`Screens/Parts/Login`,parameters:{layout:`padded`,docs:{devices:{disable:!0},description:{component:[`**Login y Forgot password**, las dos pantallas de entrada: el formulario a la derecha y, en escritorio, un panel de color a la izquierda.`,``,"- **El panel sólo desde `lg` (1024px).** En celular y tablet se va y el formulario ocupa todo el ancho, centrado. Forgot password lo tenía siempre y dejaba el formulario en dos tercios del celular; desde #307 va como Login.","- **Login:** panel celeste con el Dashboard de la app quieto (Stat strip + Appointments) y un aviso que cambia cada 3,8s: check in, diente cargado, pago. **Forgot password:** el fondo `auth-mesh`, sin dashboard.",`- El mismo título (26px Bold), la marca redonda de la clínica y el pie en las dos.`,``,`**Probalo:** en *Playground* elegí la pantalla desde *Controls* y pasá por Phone, Tablet y Desktop.`].join(`
`)}}},args:{pantalla:`Forgot password`},argTypes:{pantalla:{control:`inline-radio`,options:Object.keys(p),description:`Qué pantalla de entrada se ve.`}}},h={controls:{disable:!0}},g={render:e=>(0,f.jsx)(n,{storyId:p[e.pantalla],alto:760},e.pantalla)},_={parameters:h,render:()=>(0,f.jsxs)(o,{children:[(0,f.jsx)(l,{partes:[[`Side panel`,`Color de la marca a la izquierda. Login: el pitch, el Dashboard y el aviso que rota. Forgot password: sólo el fondo. Oculto debajo de 1024px.`,`Login · ForgotPassword (hidden lg:flex / lg:block)`],[`Brand mark`,`La marca de la clínica, redonda: no es una persona, no va con Avatar.`,`—`],[`Title and help`,`26px Bold y la bajada gris.`,`—`],[`Form`,`Field y el botón primario a todo el ancho de la columna (448px como mucho).`,`ui/field · ui/button`],[`Footer`,`Back to login (Forgot password) y el copyright.`,`—`]]}),(0,f.jsx)(c,{titulo:`Login panel`,nota:`El Dashboard quieto (500px como mucho) y el aviso de cada slide: check in, diente cargado, pago.`,children:(0,f.jsx)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[0,1,2].map(e=>(0,f.jsx)(y,{slide:e},e))})})]})},v={parameters:h,render:()=>(0,f.jsxs)(o,{children:[(0,f.jsx)(c,{titulo:`Forgot password`,nota:`Phone y Tablet: sin panel, el formulario centrado a todo el ancho. Desktop: el panel a la izquierda (40%).`,children:(0,f.jsx)(n,{storyId:p[`Forgot password`],alto:760})}),(0,f.jsx)(c,{titulo:`Login`,nota:`La misma regla: el panel celeste con el Dashboard sólo en Desktop (46%).`,children:(0,f.jsx)(n,{storyId:p.Login,alto:760})})]})},y=({slide:e})=>(0,f.jsx)(`div`,{className:`flex h-[520px] w-[560px] bg-[linear-gradient(160deg,var(--color-info-subtle)_0%,var(--color-info-strong-bg)_100%)] p-8`,children:(0,f.jsx)(d,{slide:e})}),b={parameters:h,render:()=>(0,f.jsx)(y,{slide:0})},x={parameters:h,render:()=>(0,f.jsx)(y,{slide:1})},S={parameters:h,render:()=>(0,f.jsx)(y,{slide:2})},C={parameters:h,render:()=>(0,f.jsxs)(o,{children:[(0,f.jsx)(c,{titulo:`Layout`,children:(0,f.jsxs)(s,{encabezado:[`Item`,`Value`],minimo:480,children:[(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Side panel`}),(0,f.jsx)(`td`,{children:`Desde 1024px (lg). Login 46%, Forgot password 40%; alto de pantalla.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Form column`}),(0,f.jsx)(`td`,{children:`El resto del ancho; contenido de 448px como mucho, centrado. Padding 32×48.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Login dashboard`}),(0,f.jsx)(`td`,{children:`500px como mucho, centrado; 4 turnos; aviso cada 3,8s.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Brand mark`}),(0,f.jsx)(`td`,{children:`60×60, redonda.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Title`}),(0,f.jsx)(`td`,{children:`26px Bold, leading tight.`})]})]})}),(0,f.jsx)(c,{titulo:`Colors`,children:(0,f.jsxs)(s,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Login panel`}),(0,f.jsxs)(`td`,{children:[(0,f.jsx)(i,{nombre:`info-subtle`}),` → `,(0,f.jsx)(i,{nombre:`info-strong-bg`})]})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Brand mark`}),(0,f.jsx)(`td`,{children:(0,f.jsx)(i,{nombre:`dash-blue`})})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Title`}),(0,f.jsx)(`td`,{children:(0,f.jsx)(i,{nombre:`ink`})})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Help · Back to login`}),(0,f.jsx)(`td`,{children:(0,f.jsx)(i,{nombre:`ink-muted`})})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{className:`font-semibold`,children:`Footer`}),(0,f.jsx)(`td`,{children:(0,f.jsx)(i,{nombre:`ink-faint`})})]})]})})]})},w=[`Playground`,`Parts`,`States`,`CheckIn`,`ToothCharted`,`PaymentPosted`,`Specs`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: a => <Dispositivos key={a.pantalla} storyId={HISTORIAS[a.pantalla]} alto={760} />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <TablaPartes partes={[['Side panel', 'Color de la marca a la izquierda. Login: el pitch, el Dashboard y el aviso que rota. Forgot password: sólo el fondo. Oculto debajo de 1024px.', 'Login · ForgotPassword (hidden lg:flex / lg:block)'], ['Brand mark', 'La marca de la clínica, redonda: no es una persona, no va con Avatar.', '—'], ['Title and help', '26px Bold y la bajada gris.', '—'], ['Form', 'Field y el botón primario a todo el ancho de la columna (448px como mucho).', 'ui/field · ui/button'], ['Footer', 'Back to login (Forgot password) y el copyright.', '—']]} />
      <Bloque titulo="Login panel" nota="El Dashboard quieto (500px como mucho) y el aviso de cada slide: check in, diente cargado, pago.">
        <div className="flex flex-wrap items-start gap-6">
          {[0, 1, 2].map(n => <Vitrina key={n} slide={n} />)}
        </div>
      </Bloque>
    </Lienzo>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Forgot password" nota="Phone y Tablet: sin panel, el formulario centrado a todo el ancho. Desktop: el panel a la izquierda (40%).">
        <Dispositivos storyId={HISTORIAS['Forgot password']} alto={760} />
      </Bloque>
      <Bloque titulo="Login" nota="La misma regla: el panel celeste con el Dashboard sólo en Desktop (46%).">
        <Dispositivos storyId={HISTORIAS.Login} alto={760} />
      </Bloque>
    </Lienzo>
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Vitrina slide={0} />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Vitrina slide={1} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Vitrina slide={2} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Layout">
        <Tabla encabezado={['Item', 'Value']} minimo={480}>
          <tr><td className="font-semibold">Side panel</td><td>Desde 1024px (lg). Login 46%, Forgot password 40%; alto de pantalla.</td></tr>
          <tr><td className="font-semibold">Form column</td><td>El resto del ancho; contenido de 448px como mucho, centrado. Padding 32×48.</td></tr>
          <tr><td className="font-semibold">Login dashboard</td><td>500px como mucho, centrado; 4 turnos; aviso cada 3,8s.</td></tr>
          <tr><td className="font-semibold">Brand mark</td><td>60×60, redonda.</td></tr>
          <tr><td className="font-semibold">Title</td><td>26px Bold, leading tight.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={360}>
          <tr><td className="font-semibold">Login panel</td><td><Token nombre="info-subtle" /> → <Token nombre="info-strong-bg" /></td></tr>
          <tr><td className="font-semibold">Brand mark</td><td><Token nombre="dash-blue" /></td></tr>
          <tr><td className="font-semibold">Title</td><td><Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Help · Back to login</td><td><Token nombre="ink-muted" /></td></tr>
          <tr><td className="font-semibold">Footer</td><td><Token nombre="ink-faint" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as CheckIn,_ as Parts,S as PaymentPosted,g as Playground,C as Specs,v as States,x as ToothCharted,w as __namedExportsOrder,m as default};