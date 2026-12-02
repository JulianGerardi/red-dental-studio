import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{mp as n,pp as r}from"./iframe-BAq5W3mJ.js";import{d as i,f as a,i as o,l as s,t as c,u as l}from"./kit-Di92TvVK.js";import{a as u,i as d,o as f,r as p}from"./Login-0ffhkAjJ.js";var m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{f(),n(),a(),m=t(),h={Login:`screens--login`,"Forgot password":`screens--forgot-password`},g={title:`Screens/Parts/Login`,parameters:{layout:`padded`,docs:{devices:{disable:!0},description:{component:[`**Login y Forgot password**, las dos pantallas de entrada: el formulario a la derecha y, en escritorio, un panel de color a la izquierda.`,``,"- **El panel sólo desde `lg` (1024px).** En celular y tablet se va y el formulario ocupa todo el ancho, centrado. Forgot password lo tenía siempre y dejaba el formulario en dos tercios del celular; desde #307 va como Login.","- **Login:** panel azul con los tres widgets que rotan (agenda, ledger, odontograma). **Forgot password:** el fondo `auth-mesh`, sin widgets.",`- El mismo título (26px Bold), la marca redonda de la clínica y el pie en las dos.`,``,`**Probalo:** en *Playground* elegí la pantalla desde *Controls* y pasá por Phone, Tablet y Desktop.`].join(`
`)}}},args:{pantalla:`Forgot password`},argTypes:{pantalla:{control:`inline-radio`,options:Object.keys(h),description:`Qué pantalla de entrada se ve.`}}},_={controls:{disable:!0}},v={render:e=>(0,m.jsx)(r,{storyId:h[e.pantalla],alto:760},e.pantalla)},y={parameters:_,render:()=>(0,m.jsxs)(o,{children:[(0,m.jsx)(l,{partes:[[`Side panel`,`Color de la marca a la izquierda. Login: el pitch y un widget que rota. Forgot password: sólo el fondo. Oculto debajo de 1024px.`,`Login · ForgotPassword (hidden lg:flex / lg:block)`],[`Brand mark`,`La marca de la clínica, redonda: no es una persona, no va con Avatar.`,`—`],[`Title and help`,`26px Bold y la bajada gris.`,`—`],[`Form`,`Field y el botón primario a todo el ancho de la columna (448px como mucho).`,`ui/field · ui/button`],[`Footer`,`Back to login (Forgot password) y el copyright.`,`—`]]}),(0,m.jsx)(c,{titulo:`Login widgets`,nota:`Los tres widgets animados del panel de Login, de a uno por slide.`,children:(0,m.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(p,{})}),(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(d,{})}),(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(u,{})})]})})]})},b={parameters:_,render:()=>(0,m.jsxs)(o,{children:[(0,m.jsx)(c,{titulo:`Forgot password`,nota:`Phone y Tablet: sin panel, el formulario centrado a todo el ancho. Desktop: el panel a la izquierda (40%).`,children:(0,m.jsx)(r,{storyId:h[`Forgot password`],alto:760})}),(0,m.jsx)(c,{titulo:`Login`,nota:`La misma regla: el panel azul con los widgets sólo en Desktop (46%).`,children:(0,m.jsx)(r,{storyId:h.Login,alto:760})})]})},x={parameters:_,render:()=>(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(p,{})})},S={parameters:_,render:()=>(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(d,{})})},C={parameters:_,render:()=>(0,m.jsx)(`div`,{className:`w-[360px]`,children:(0,m.jsx)(u,{})})},w={parameters:_,render:()=>(0,m.jsxs)(o,{children:[(0,m.jsx)(c,{titulo:`Layout`,children:(0,m.jsxs)(s,{encabezado:[`Item`,`Value`],minimo:480,children:[(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Side panel`}),(0,m.jsx)(`td`,{children:`Desde 1024px (lg). Login 46%, Forgot password 40%; alto de pantalla.`})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Form column`}),(0,m.jsx)(`td`,{children:`El resto del ancho; contenido de 448px como mucho, centrado. Padding 32×48.`})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Brand mark`}),(0,m.jsx)(`td`,{children:`60×60, redonda.`})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Title`}),(0,m.jsx)(`td`,{children:`26px Bold, leading tight.`})]})]})}),(0,m.jsx)(c,{titulo:`Colors`,children:(0,m.jsxs)(s,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Brand mark`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(i,{nombre:`dash-blue`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Title`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(i,{nombre:`ink`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Help · Back to login`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(i,{nombre:`ink-muted`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Footer`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(i,{nombre:`ink-faint`})})]})]})})]})},T=[`Playground`,`Parts`,`States`,`AgendaWidget`,`LedgerWidget`,`OdontogramWidget`,`Specs`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: a => <Dispositivos key={a.pantalla} storyId={HISTORIAS[a.pantalla]} alto={760} />
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <TablaPartes partes={[['Side panel', 'Color de la marca a la izquierda. Login: el pitch y un widget que rota. Forgot password: sólo el fondo. Oculto debajo de 1024px.', 'Login · ForgotPassword (hidden lg:flex / lg:block)'], ['Brand mark', 'La marca de la clínica, redonda: no es una persona, no va con Avatar.', '—'], ['Title and help', '26px Bold y la bajada gris.', '—'], ['Form', 'Field y el botón primario a todo el ancho de la columna (448px como mucho).', 'ui/field · ui/button'], ['Footer', 'Back to login (Forgot password) y el copyright.', '—']]} />
      <Bloque titulo="Login widgets" nota="Los tres widgets animados del panel de Login, de a uno por slide.">
        <div className="flex flex-wrap items-start gap-6">
          <div className="w-[360px]"><PanelAgenda /></div>
          <div className="w-[360px]"><PanelLedger /></div>
          <div className="w-[360px]"><PanelOdontograma /></div>
        </div>
      </Bloque>
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Forgot password" nota="Phone y Tablet: sin panel, el formulario centrado a todo el ancho. Desktop: el panel a la izquierda (40%).">
        <Dispositivos storyId={HISTORIAS['Forgot password']} alto={760} />
      </Bloque>
      <Bloque titulo="Login" nota="La misma regla: el panel azul con los widgets sólo en Desktop (46%).">
        <Dispositivos storyId={HISTORIAS.Login} alto={760} />
      </Bloque>
    </Lienzo>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <div className="w-[360px]"><PanelAgenda /></div>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <div className="w-[360px]"><PanelLedger /></div>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <div className="w-[360px]"><PanelOdontograma /></div>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Layout">
        <Tabla encabezado={['Item', 'Value']} minimo={480}>
          <tr><td className="font-semibold">Side panel</td><td>Desde 1024px (lg). Login 46%, Forgot password 40%; alto de pantalla.</td></tr>
          <tr><td className="font-semibold">Form column</td><td>El resto del ancho; contenido de 448px como mucho, centrado. Padding 32×48.</td></tr>
          <tr><td className="font-semibold">Brand mark</td><td>60×60, redonda.</td></tr>
          <tr><td className="font-semibold">Title</td><td>26px Bold, leading tight.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={360}>
          <tr><td className="font-semibold">Brand mark</td><td><Token nombre="dash-blue" /></td></tr>
          <tr><td className="font-semibold">Title</td><td><Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Help · Back to login</td><td><Token nombre="ink-muted" /></td></tr>
          <tr><td className="font-semibold">Footer</td><td><Token nombre="ink-faint" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}}})))()}E();export{x as AgendaWidget,S as LedgerWidget,C as OdontogramWidget,y as Parts,v as Playground,w as Specs,b as States,T as __namedExportsOrder,g as default};