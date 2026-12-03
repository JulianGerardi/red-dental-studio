import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,r as i}from"./button-CTFqj8Pa.js";import{a,d as o,f as s,i as c,l,r as u,s as d,t as f,u as p}from"./kit-BQI-nggt.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./ExamPanelHeader-C-MRcuBI.js";function S({tab:e,noFinding:t,review:n}){let[r,i]=(0,C.useState)(e);return(0,w.jsx)(y,{tab:r,onTabChange:i,onNewReview:D,noFinding:{motivo:T[t],onMarcar:D},review:E[n]})}var C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{C=t(),h(),r(),s(),w=n(),T={available:void 0,withConditions:g,alreadyMarked:m},E={available:{},noConditions:{motivo:v},reviewed:{motivo:b,revisado:!0}},D=()=>{},O={title:`Modules/Clinical/Dental/ExamPanelHeader`,parameters:{layout:`padded`,docs:{decisionsFrom:`components/clinical/dental/ExamPanelHeader.tsx`,description:{component:["El encabezado del panel de cada examen (`ExamPanelHeader`): **Findings | Review exam** como segmented control y, a la derecha, la acción de la mitad activa, con las reglas de red.dev (#280; `reglasReview` y `reglasNoFinding` en `ExamLayout`, para todos los exámenes).",``,`- **No finding** (Findings): pregunta antes de marcar. Apagado (disabled) si el examen ya tiene condiciones o si ya lo marcaste hoy.`,`- **Review Exam** (Review exam): uno por profesional por día; después dice *Reviewed* con tilde. Sin findings no se revisa.`,"- **El motivo va en un tooltip** del botón apagado (`ConMotivo`): el span recibe el hover, porque un botón apagado no dispara eventos.",``,`**Probalo:** en *Playground* cambiá la pestaña y el estado de cada acción desde *Controls*; pasá el mouse por el botón apagado.`].join(`
`)}}},args:{tab:`Findings`,noFinding:`available`,review:`available`},argTypes:{tab:{control:`inline-radio`,options:_,description:`La mitad activa del panel.`},noFinding:{control:`inline-radio`,options:[`available`,`withConditions`,`alreadyMarked`],description:`Estado de No finding (pestaña Findings).`},review:{control:`inline-radio`,options:[`available`,`noConditions`,`reviewed`],description:`Estado de Review Exam (pestaña Review exam).`}},decorators:[e=>(0,w.jsx)(`div`,{className:`w-[520px] max-w-full`,children:(0,w.jsx)(e,{})})]},k={controls:{disable:!0}},A=e=>(0,w.jsx)(S,{tab:`Findings`,noFinding:`available`,review:`available`,...e}),j={render:e=>(0,w.jsx)(S,{...e},JSON.stringify(e))},M={parameters:k,render:()=>(0,w.jsxs)(c,{children:[(0,w.jsx)(f,{children:(0,w.jsx)(A,{})}),(0,w.jsx)(p,{partes:[[`Segmented control`,`Findings | Review exam: cambia la mitad del panel.`,`ui/tabs`],[`No finding`,`Marca el examen sin hallazgos, con confirmación. Sólo en Findings.`,`buttonClasses sm · ConfirmDialog`],[`Review Exam`,`Abre la nota del review; ya hecho hoy dice Reviewed. Sólo en Review exam.`,`buttonClasses sm`],[`Reason`,`El motivo del botón apagado, en un tooltip abajo.`,`ConMotivo · Tooltip`]]})]})},N={parameters:k,render:()=>(0,w.jsx)(c,{children:(0,w.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,w.jsx)(a,{titulo:`No finding · available`,children:(0,w.jsx)(A,{})}),(0,w.jsx)(a,{titulo:`No finding · disabled, conditions present`,nota:g,children:(0,w.jsx)(A,{noFinding:`withConditions`})}),(0,w.jsx)(a,{titulo:`No finding · disabled, already marked today`,nota:m,children:(0,w.jsx)(A,{noFinding:`alreadyMarked`})}),(0,w.jsx)(a,{titulo:`Review Exam · available`,children:(0,w.jsx)(A,{tab:`Review exam`})}),(0,w.jsx)(a,{titulo:`Review Exam · disabled, no conditions`,nota:v,children:(0,w.jsx)(A,{tab:`Review exam`,review:`noConditions`})}),(0,w.jsx)(a,{titulo:`Reviewed`,nota:b,children:(0,w.jsx)(A,{tab:`Review exam`,review:`reviewed`})}),(0,w.jsx)(a,{titulo:`Reason tooltip`,nota:`Hover sobre el botón apagado.`,children:(0,w.jsx)(`div`,{className:`pb-14`,children:(0,w.jsx)(u,{selector:`span[tabindex]`,estado:`click`,children:(0,w.jsx)(x,{motivo:v,children:(0,w.jsx)(i,{size:`sm`,disabled:!0,children:`Review Exam`})})})})})]})})},P={parameters:k,render:()=>(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{piezas:[{nombre:`No finding`,selector:`button:not([role=tab])`,children:(0,w.jsx)(A,{})},{nombre:`Disabled`,selector:`button:not([role=tab])`,children:(0,w.jsx)(A,{noFinding:`withConditions`})}]}),(0,w.jsx)(c,{children:(0,w.jsx)(f,{titulo:`Colors`,children:(0,w.jsxs)(l,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`td`,{className:`font-semibold`,children:`Action`}),(0,w.jsx)(`td`,{children:`Button primary sm`})]}),(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`td`,{className:`font-semibold`,children:`Disabled fill`}),(0,w.jsx)(`td`,{children:(0,w.jsx)(o,{nombre:`surface-muted`})})]}),(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`td`,{className:`font-semibold`,children:`Disabled text`}),(0,w.jsx)(`td`,{children:(0,w.jsx)(o,{nombre:`ink-faint`})})]})]})})})]})},F=[`Playground`,`Parts`,`States`,`Specs`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: a => <Demo key={JSON.stringify(a)} {...a} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque><Encabezado /></Bloque>
      <TablaPartes partes={[['Segmented control', 'Findings | Review exam: cambia la mitad del panel.', 'ui/tabs'], ['No finding', 'Marca el examen sin hallazgos, con confirmación. Sólo en Findings.', 'buttonClasses sm · ConfirmDialog'], ['Review Exam', 'Abre la nota del review; ya hecho hoy dice Reviewed. Sólo en Review exam.', 'buttonClasses sm'], ['Reason', 'El motivo del botón apagado, en un tooltip abajo.', 'ConMotivo · Tooltip']]} />
    </Lienzo>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-col gap-6">
        <Muestra titulo="No finding · available"><Encabezado /></Muestra>
        <Muestra titulo="No finding · disabled, conditions present" nota={MOTIVO_NO_FINDING_CON_CONDICIONES}><Encabezado noFinding="withConditions" /></Muestra>
        <Muestra titulo="No finding · disabled, already marked today" nota={MOTIVO_NO_FINDING_YA_MARCADO}><Encabezado noFinding="alreadyMarked" /></Muestra>
        <Muestra titulo="Review Exam · available"><Encabezado tab="Review exam" /></Muestra>
        <Muestra titulo="Review Exam · disabled, no conditions" nota={MOTIVO_REVIEW_SIN_CONDICIONES}><Encabezado tab="Review exam" review="noConditions" /></Muestra>
        <Muestra titulo="Reviewed" nota={MOTIVO_REVIEW_YA_HECHO}><Encabezado tab="Review exam" review="reviewed" /></Muestra>
        <Muestra titulo="Reason tooltip" nota="Hover sobre el botón apagado.">
          <div className="pb-14"><Forzar selector="span[tabindex]" estado="click">
            <ConMotivo motivo={MOTIVO_REVIEW_SIN_CONDICIONES}><Button size="sm" disabled>Review Exam</Button></ConMotivo>
          </Forzar></div>
        </Muestra>
      </div>
    </Lienzo>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={[{
      nombre: 'No finding',
      selector: 'button:not([role=tab])',
      children: <Encabezado />
    }, {
      nombre: 'Disabled',
      selector: 'button:not([role=tab])',
      children: <Encabezado noFinding="withConditions" />
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Action</td><td>Button primary sm</td></tr>
            <tr><td className="font-semibold">Disabled fill</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Disabled text</td><td><Token nombre="ink-faint" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...P.parameters?.docs?.source}}}})))()}I();export{M as Parts,j as Playground,P as Specs,N as States,F as __namedExportsOrder,O as default};