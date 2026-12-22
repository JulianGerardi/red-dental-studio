import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{l as n,r}from"./pendingDocuments-Dpzba7LC.js";import{a as i,d as a,f as o,i as s,l as c,s as l,t as u,u as d}from"./kit-BQI-nggt.js";import{n as f,t as p}from"./PendingDocuments-D8cN3_Ae.js";var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{f(),n(),o(),m=t(),h=[0,1,2].flatMap(e=>r.map(t=>({...t,id:`${t.id}-${e}`}))),g=r.map(e=>({...e,resuelto:`Oct 5, 2026`})),_=e=>e===`muchos`?h:e===`pocos`?r.slice(0,2):r,v={title:`Modules/Patients/PendingDocuments`,parameters:{layout:`padded`,docs:{decisionsFrom:`components/patients/PendingDocuments.tsx`,description:{component:["Los **documentos del paciente que alguien tiene que resolver** (firmar, subir, actualizar o revisar), en el Patient Dashboard en lugar de la tabla de Insurance (`PendingDocuments`).",``,"- **Pestañas por urgencia** (Overdue · Due this week · Later, con su cuenta), las mismas categorías que Pending Task; dentro, un rótulo gris por grupo con su `Globo`.","- **Cada fila como una tarea:** el ícono del tipo en el cuadrado celeste (`CAJA_ICONO`, #254), el nombre con la pill del motivo, el detalle, el vencimiento (rojo sólo si está vencido) y quién actúa, y la acción siempre primaria sm.",`- **Fechas en columna** (#258): el hueco del botón mide lo de la acción más ancha, así los vencimientos quedan alineados aunque cada fila diga otra cosa.`,"- **Alto fijo con scroll adentro** desde `lg` (`enCaja`); en celular y tablet, sin columna de la que tirar, va con *Show N more* (#294).",``,`**Probalo:** en *Playground* resolvé un documento, cambiá de pestaña y probá la cantidad y el ancho desde *Controls*.`].join(`
`)}}},args:{cantidad:`mock`,enCaja:!0,ancho:860},argTypes:{cantidad:{control:`inline-radio`,options:[`pocos`,`mock`,`muchos`],description:`Cuántos documentos pendientes hay.`},enCaja:{control:`boolean`,description:`Alto fijo con scroll adentro (escritorio); sin caja, Show N more.`},ancho:{control:{type:`range`,min:320,max:960,step:20},description:`Ancho de la columna.`,table:{category:`Preview`}}}},y={controls:{disable:!0}},b=({ancho:e=860,alto:t,children:n})=>(0,m.jsx)(`div`,{className:`flex flex-col rounded-lg bg-white p-5 shadow-panel`,style:{width:e,maxWidth:`100%`,height:t},children:n}),x={render:e=>(0,m.jsx)(b,{ancho:e.ancho,alto:e.enCaja?460:void 0,children:(0,m.jsx)(p,{docs:_(e.cantidad),enCaja:e.enCaja},e.cantidad+e.enCaja)})},S={parameters:y,render:()=>(0,m.jsxs)(s,{children:[(0,m.jsx)(u,{children:(0,m.jsx)(b,{alto:460,children:(0,m.jsx)(p,{})})}),(0,m.jsx)(d,{partes:[[`Title and tabs`,`El título y las pestañas por urgencia en la misma fila; cada pestaña con su cuenta.`,`ui/tabs sm`],[`Group label`,`Overdue / Due this week / Later en gris, con el total en el globo.`,`Globo`],[`Icon`,`El tipo de documento en el cuadrado celeste de Pending task. El color no dice el estado.`,`CAJA_ICONO size-9`],[`Name and reason`,`El documento y la pill del motivo (Pending signature, Expired, Missing, Needs review).`,`Pill sm`],[`Due and who`,`Vencimiento (rojo si venció) y quién tiene que actuar, en columna.`,`—`],[`Action`,`Sign, Upload, Send reminder, Request update o Review: siempre primaria sm; el aviso dice qué se hizo.`,`Button sm`]]})]})},C={parameters:y,render:()=>(0,m.jsx)(s,{className:`max-w-[1100px]`,children:(0,m.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,m.jsx)(i,{titulo:`Many documents (scroll inside)`,nota:`Alto fijo: los primeros 4 y el resto se carga al acercarse al final del scroll.`,ancho:520,children:(0,m.jsx)(b,{ancho:520,alto:420,children:(0,m.jsx)(p,{docs:h})})}),(0,m.jsx)(i,{titulo:`Without box (tablet, phone)`,nota:`enCaja=false: Show N more, sin alto fijo.`,ancho:520,children:(0,m.jsx)(b,{ancho:520,children:(0,m.jsx)(p,{docs:h,enCaja:!1})})}),(0,m.jsx)(i,{titulo:`Narrow column (380px)`,nota:`Vencimiento y botón bajan a otro renglón en vez de aplastar el nombre.`,ancho:380,children:(0,m.jsx)(b,{ancho:380,alto:460,children:(0,m.jsx)(p,{})})}),(0,m.jsx)(i,{titulo:`Empty`,nota:`Todo resuelto: el estado vacío.`,ancho:520,children:(0,m.jsx)(b,{ancho:520,children:(0,m.jsx)(p,{docs:g})})})]})})},w=(0,m.jsx)(b,{ancho:760,children:(0,m.jsx)(p,{docs:r.slice(0,1),enCaja:!1})}),T={parameters:y,render:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(l,{piezas:[{nombre:`Row`,selector:`li`,children:w},{nombre:`Icon box`,selector:`li > span`,children:w},{nombre:`Action`,selector:`li button`,children:w}]}),(0,m.jsx)(s,{children:(0,m.jsx)(u,{titulo:`Colors`,children:(0,m.jsxs)(c,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Icon box`}),(0,m.jsxs)(`td`,{children:[(0,m.jsx)(a,{nombre:`info-bg`}),` · `,(0,m.jsx)(a,{nombre:`dash-busy-fg`})]})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Overdue`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`dash-bad-fg`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Detail · who · group label`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`ink-muted`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Row divider`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`line-soft`})})]})]})})})]})},E=[`Playground`,`Parts`,`States`,`Specs`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: a => <Caja ancho={a.ancho} alto={a.enCaja ? 460 : undefined}><PendingDocuments key={a.cantidad + a.enCaja} docs={docsDe(a.cantidad)} enCaja={a.enCaja} /></Caja>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque><Caja alto={460}><PendingDocuments /></Caja></Bloque>
      <TablaPartes partes={[['Title and tabs', 'El título y las pestañas por urgencia en la misma fila; cada pestaña con su cuenta.', 'ui/tabs sm'], ['Group label', 'Overdue / Due this week / Later en gris, con el total en el globo.', 'Globo'], ['Icon', 'El tipo de documento en el cuadrado celeste de Pending task. El color no dice el estado.', 'CAJA_ICONO size-9'], ['Name and reason', 'El documento y la pill del motivo (Pending signature, Expired, Missing, Needs review).', 'Pill sm'], ['Due and who', 'Vencimiento (rojo si venció) y quién tiene que actuar, en columna.', '—'], ['Action', 'Sign, Upload, Send reminder, Request update o Review: siempre primaria sm; el aviso dice qué se hizo.', 'Button sm']]} />
    </Lienzo>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo className="max-w-[1100px]">
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Many documents (scroll inside)" nota="Alto fijo: los primeros 4 y el resto se carga al acercarse al final del scroll." ancho={520}>
          <Caja ancho={520} alto={420}><PendingDocuments docs={MUCHOS} /></Caja>
        </Muestra>
        <Muestra titulo="Without box (tablet, phone)" nota="enCaja=false: Show N more, sin alto fijo." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={MUCHOS} enCaja={false} /></Caja>
        </Muestra>
        <Muestra titulo="Narrow column (380px)" nota="Vencimiento y botón bajan a otro renglón en vez de aplastar el nombre." ancho={380}>
          <Caja ancho={380} alto={460}><PendingDocuments /></Caja>
        </Muestra>
        <Muestra titulo="Empty" nota="Todo resuelto: el estado vacío." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={RESUELTOS} /></Caja>
        </Muestra>
      </div>
    </Lienzo>
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={[{
      nombre: 'Row',
      selector: 'li',
      children: fila
    }, {
      nombre: 'Icon box',
      selector: 'li > span',
      children: fila
    }, {
      nombre: 'Action',
      selector: 'li button',
      children: fila
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Icon box</td><td><Token nombre="info-bg" /> · <Token nombre="dash-busy-fg" /></td></tr>
            <tr><td className="font-semibold">Overdue</td><td><Token nombre="dash-bad-fg" /></td></tr>
            <tr><td className="font-semibold">Detail · who · group label</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Row divider</td><td><Token nombre="line-soft" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...T.parameters?.docs?.source}}}})))()}D();export{S as Parts,x as Playground,T as Specs,C as States,E as __namedExportsOrder,v as default};