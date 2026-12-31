import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{T as n,b as r}from"./tareas-Blb-ieoZ.js";import{a as i,d as a,f as o,i as s,l as c,s as l,t as u,u as d}from"./kit-BQI-nggt.js";import{n as f,t as p}from"./PendingDocuments-BikDZGIL.js";var m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{f(),n(),o(),m=t(),h=[0,1,2].flatMap(e=>r.map(t=>({...t,id:`${t.id}-${e}`}))),g=e=>e===`muchos`?h:e===`pocos`?r.slice(0,2):r,_={title:`Modules/Patients/PendingDocuments`,parameters:{layout:`padded`,docs:{jira:[`CON-4321`],decisionsFrom:`components/patients/PendingDocuments.tsx`,description:{component:["Los **consentimientos del paciente que esperan una firma**, sólo en su ficha (`PendingDocuments`, CON-4321). No van en el Dashboard.",``,`- **Sin pestañas:** *Filter* por tipo con su cuenta; el tipo elegido queda como un chip con ✕ a la izquierda del botón.`,`- **Orden:** primero los que tienen fecha de expiración, del más atrasado al menos urgente; después los que no, del más antiguo al más reciente.`,"- **La fila** es la de Pending tasks (`TaskRow`): el título con el plan o el procedimiento y su pill, qué firma falta, el tiempo, el documento, el botón y el ⋮. Sin documento o sin botón, su lugar queda vacío.",`- **Firmas:** *Sign* es la del profesional; el paciente firma dentro del documento. Con las dos sale de la lista. El punto rojo del documento avisa que falta alguna.`,"- **Alto fijo con scroll adentro** desde `lg` (`enCaja`); en celular y tablet, sin columna de la que tirar, va con *Show N more* (#294).",``,`**Probalo:** en *Playground* firmá un consentimiento, filtrá por tipo y probá la cantidad y el ancho desde *Controls*.`].join(`
`)}}},args:{cantidad:`mock`,enCaja:!0,ancho:860},argTypes:{cantidad:{control:`inline-radio`,options:[`pocos`,`mock`,`muchos`],description:`Cuántos documentos pendientes hay.`},enCaja:{control:`boolean`,description:`Alto fijo con scroll adentro (escritorio); sin caja, Show N more.`},ancho:{control:{type:`range`,min:320,max:960,step:20},description:`Ancho de la columna.`,table:{category:`Preview`}}}},v={controls:{disable:!0}},y=({ancho:e=860,alto:t,children:n})=>(0,m.jsx)(`div`,{className:`flex flex-col rounded-lg bg-white p-5 shadow-panel`,style:{width:e,maxWidth:`100%`,height:t},children:n}),b={render:e=>(0,m.jsx)(y,{ancho:e.ancho,alto:e.enCaja?460:void 0,children:(0,m.jsx)(p,{docs:g(e.cantidad),enCaja:e.enCaja},e.cantidad+e.enCaja)})},x={parameters:v,render:()=>(0,m.jsxs)(s,{children:[(0,m.jsx)(u,{children:(0,m.jsx)(y,{alto:460,children:(0,m.jsx)(p,{})})}),(0,m.jsx)(d,{partes:[[`Title and filter`,`El título y Filter en la misma fila; con un tipo elegido, su chip con ✕.`,`FilterMenu · Chip`],[`Icon`,`El consentimiento en el cuadrado celeste de Pending tasks. El color no dice el estado.`,`CAJA_ICONO size-9`],[`Title and state`,`Consent – Treatment plan – {plan} o Consent – Procedures – {CDT} - {procedure}, y la pill Pending o Requested.`,`Pill`],[`Meta`,`El provider y qué firma falta.`,`filaDe`],[`Time`,`Overdue, Due in o, sin fecha de expiración, Pending N days. Rojo si venció, vence hoy o en 3 días o menos.`,`filaDe`],[`Document`,`Abre el documento; con el punto rojo, falta una firma.`,`ICONO_SUELTO · Globo punto`],[`Action and ⋮`,`Request en Pending; Sign en Requested si falta la firma del profesional. En el ⋮, Edit │ el mismo paso │ Discard.`,`Button sm · MenuTarea`]]})]})},S={parameters:v,render:()=>(0,m.jsx)(s,{className:`max-w-[1100px]`,children:(0,m.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,m.jsx)(i,{titulo:`Many documents (scroll inside)`,nota:`Alto fijo: los primeros 4 y el resto se carga al acercarse al final del scroll.`,ancho:520,children:(0,m.jsx)(y,{ancho:520,alto:420,children:(0,m.jsx)(p,{docs:h})})}),(0,m.jsx)(i,{titulo:`Without box (tablet, phone)`,nota:`enCaja=false: Show N more, sin alto fijo.`,ancho:520,children:(0,m.jsx)(y,{ancho:520,children:(0,m.jsx)(p,{docs:h,enCaja:!1})})}),(0,m.jsx)(i,{titulo:`Narrow column (380px)`,nota:`Vencimiento y botón bajan a otro renglón en vez de aplastar el nombre.`,ancho:380,children:(0,m.jsx)(y,{ancho:380,alto:460,children:(0,m.jsx)(p,{})})}),(0,m.jsx)(i,{titulo:`Empty`,nota:`Sin consentimientos pendientes.`,ancho:520,children:(0,m.jsx)(y,{ancho:520,children:(0,m.jsx)(p,{docs:[]})})}),(0,m.jsx)(i,{titulo:`Error`,nota:`La carga falló: el aviso con Try again.`,ancho:520,children:(0,m.jsx)(y,{ancho:520,children:(0,m.jsx)(p,{onReintentar:()=>{}})})})]})})},C=(0,m.jsx)(y,{ancho:760,children:(0,m.jsx)(p,{docs:r.slice(0,1),enCaja:!1})}),w={parameters:v,render:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(l,{piezas:[{nombre:`Row`,selector:`li`,children:C},{nombre:`Icon box`,selector:`li > span`,children:C},{nombre:`Action`,selector:`li button`,children:C}]}),(0,m.jsx)(s,{children:(0,m.jsx)(u,{titulo:`Colors`,children:(0,m.jsxs)(c,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Icon box`}),(0,m.jsxs)(`td`,{children:[(0,m.jsx)(a,{nombre:`info-bg`}),` · `,(0,m.jsx)(a,{nombre:`dash-busy-fg`})]})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Overdue · due in 3 days or less`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`dash-bad-fg`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Meta · date`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`ink-muted`})})]}),(0,m.jsxs)(`tr`,{children:[(0,m.jsx)(`td`,{className:`font-semibold`,children:`Row divider`}),(0,m.jsx)(`td`,{children:(0,m.jsx)(a,{nombre:`line-soft`})})]})]})})})]})},T=[`Playground`,`Parts`,`States`,`Specs`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: a => <Caja ancho={a.ancho} alto={a.enCaja ? 460 : undefined}><PendingDocuments key={a.cantidad + a.enCaja} docs={docsDe(a.cantidad)} enCaja={a.enCaja} /></Caja>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque><Caja alto={460}><PendingDocuments /></Caja></Bloque>
      <TablaPartes partes={[['Title and filter', 'El título y Filter en la misma fila; con un tipo elegido, su chip con ✕.', 'FilterMenu · Chip'], ['Icon', 'El consentimiento en el cuadrado celeste de Pending tasks. El color no dice el estado.', 'CAJA_ICONO size-9'], ['Title and state', 'Consent – Treatment plan – {plan} o Consent – Procedures – {CDT} - {procedure}, y la pill Pending o Requested.', 'Pill'], ['Meta', 'El provider y qué firma falta.', 'filaDe'], ['Time', 'Overdue, Due in o, sin fecha de expiración, Pending N days. Rojo si venció, vence hoy o en 3 días o menos.', 'filaDe'], ['Document', 'Abre el documento; con el punto rojo, falta una firma.', 'ICONO_SUELTO · Globo punto'], ['Action and ⋮', 'Request en Pending; Sign en Requested si falta la firma del profesional. En el ⋮, Edit │ el mismo paso │ Discard.', 'Button sm · MenuTarea']]} />
    </Lienzo>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
        <Muestra titulo="Empty" nota="Sin consentimientos pendientes." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={[]} /></Caja>
        </Muestra>
        <Muestra titulo="Error" nota="La carga falló: el aviso con Try again." ancho={520}>
          <Caja ancho={520}><PendingDocuments onReintentar={() => {}} /></Caja>
        </Muestra>
      </div>
    </Lienzo>
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
            <tr><td className="font-semibold">Overdue · due in 3 days or less</td><td><Token nombre="dash-bad-fg" /></td></tr>
            <tr><td className="font-semibold">Meta · date</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Row divider</td><td><Token nombre="line-soft" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...w.parameters?.docs?.source}}}})))()}E();export{x as Parts,b as Playground,w as Specs,S as States,T as __namedExportsOrder,_ as default};