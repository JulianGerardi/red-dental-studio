import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./pill-D-BXXKGp.js";import{n as i,t as a}from"./fecha-FEHJBY1F.js";import{a as o,d as s,f as c,i as l,l as u,s as d,t as f,u as p}from"./kit-Di92TvVK.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),n(),c(),m=t(),h={title:`Components/Text and data display/Date`,component:a,parameters:{layout:`padded`,docs:{decisionsFrom:`components/ui/fecha.tsx`,description:{component:["La **fecha de un registro** al lado de su pill (`@/components/ui/fecha`): findings, condiciones de un caso de Treatment plan. Gris, con el calendario, en MM/DD/YYYY.",``,`- **Es un dato, no un link:** no va en azul ni subrayada. Julián la eligió entre tres opciones (clinical-mode.md, 2026-11-30).`,"- **`rotulo`** dice qué fecha es (*Created on* por defecto): lo leen el tooltip y el lector de pantalla. El `<time>` lleva la fecha en ISO.","- No se corta: `shrink-0`, la pill y la fecha quedan siempre juntas.",``,`**Probalo:** en *Playground* cambiá la fecha, el rótulo y si va al lado de una pill desde *Controls*.`].join(`
`)}}},args:{fecha:`05/14/2026`,rotulo:`Created on`,conPill:!0},argTypes:{fecha:{control:`text`,description:`MM/DD/YYYY.`},rotulo:{control:`text`,description:`Qué fecha es (tooltip y lector de pantalla).`},conPill:{control:`boolean`,description:`Al lado de la pill del estado, como en la app.`,table:{category:`Preview`}}}},g={controls:{disable:!0}},_=({estado:e=`Existing`,tono:t=`neutral`,fecha:n=`05/14/2026`})=>(0,m.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,m.jsx)(r,{tone:t,size:`sm`,children:e}),(0,m.jsx)(a,{fecha:n})]}),v={render:e=>e.conPill?(0,m.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,m.jsx)(r,{tone:`info`,size:`sm`,children:`Planned`}),(0,m.jsx)(a,{fecha:e.fecha,rotulo:e.rotulo})]}):(0,m.jsx)(a,{fecha:e.fecha,rotulo:e.rotulo})},y={parameters:g,render:()=>(0,m.jsxs)(l,{children:[(0,m.jsx)(f,{nota:`Como en la card de un finding: la pill del estado y, al lado, cuándo se cargó.`,children:(0,m.jsx)(_,{estado:`Planned`,tono:`info`})}),(0,m.jsx)(p,{partes:[[`Icon`,`El calendario de 14 px, en el mismo gris del texto.`,`CalendarDays`],[`Date`,`12 Medium, cifras tabulares; MM/DD/YYYY.`,`<time dateTime>`],[`Label`,`Oculto: lo lee el lector de pantalla y el tooltip ("Created on 05/14/2026").`,`sr-only · title`]]})]})},b={parameters:g,render:()=>(0,m.jsx)(l,{children:(0,m.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,m.jsx)(o,{titulo:`Alone`,children:(0,m.jsx)(a,{fecha:`05/14/2026`})}),(0,m.jsx)(o,{titulo:`Next to a pill`,nota:`Findings y condiciones del caso.`,children:(0,m.jsx)(_,{})}),(0,m.jsx)(o,{titulo:`Other label`,nota:`rotulo="Diagnosed on".`,children:(0,m.jsx)(a,{fecha:`11/02/2025`,rotulo:`Diagnosed on`})}),(0,m.jsx)(o,{titulo:`Narrow space`,nota:`No se corta: la fila entera baja.`,ancho:150,children:(0,m.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,m.jsx)(r,{tone:`warning`,size:`sm`,children:`In treatment`}),(0,m.jsx)(a,{fecha:`05/14/2026`})]})})]})})},x={parameters:g,render:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(d,{piezas:[{nombre:`Date`,selector:`time`,children:(0,m.jsx)(a,{fecha:`05/14/2026`})},{nombre:`Icon`,selector:`svg`,children:(0,m.jsx)(a,{fecha:`05/14/2026`})}]}),(0,m.jsx)(l,{children:(0,m.jsx)(f,{titulo:`Colors`,children:(0,m.jsx)(u,{encabezado:[`Part`,`Token`],minimo:360,children:(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Text and icon`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(s,{nombre:`ink-muted`})})]})})})})]})},S=[`Playground`,`Parts`,`States`,`Specs`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: a => a.conPill ? <div className="flex items-center gap-2"><Pill tone="info" size="sm">Planned</Pill><Fecha fecha={a.fecha} rotulo={a.rotulo} /></div> : <Fecha fecha={a.fecha} rotulo={a.rotulo} />
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="Como en la card de un finding: la pill del estado y, al lado, cuándo se cargó."><ConPill estado="Planned" tono="info" /></Bloque>
      <TablaPartes partes={[['Icon', 'El calendario de 14 px, en el mismo gris del texto.', 'CalendarDays'], ['Date', '12 Medium, cifras tabulares; MM/DD/YYYY.', '<time dateTime>'], ['Label', 'Oculto: lo lee el lector de pantalla y el tooltip ("Created on 05/14/2026").', 'sr-only · title']]} />
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Alone"><Fecha fecha="05/14/2026" /></Muestra>
        <Muestra titulo="Next to a pill" nota="Findings y condiciones del caso."><ConPill /></Muestra>
        <Muestra titulo="Other label" nota='rotulo="Diagnosed on".'><Fecha fecha="11/02/2025" rotulo="Diagnosed on" /></Muestra>
        <Muestra titulo="Narrow space" nota="No se corta: la fila entera baja." ancho={150}>
          <div className="flex flex-wrap items-center gap-2"><Pill tone="warning" size="sm">In treatment</Pill><Fecha fecha="05/14/2026" /></div>
        </Muestra>
      </div>
    </Lienzo>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={[{
      nombre: 'Date',
      selector: 'time',
      children: <Fecha fecha="05/14/2026" />
    }, {
      nombre: 'Icon',
      selector: 'svg',
      children: <Fecha fecha="05/14/2026" />
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Text and icon</td><td><Token nombre="ink-muted" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Parts,v as Playground,x as Specs,b as States,S as __namedExportsOrder,h as default};