import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{s as r,t as i}from"./tooltip-BwoZPIqT.js";import{a,r as o}from"./button-BXS9HYAH.js";import{a as s,d as c,f as l,i as u,l as d,r as f,s as p,t as m,u as h}from"./kit-BQI-nggt.js";import{a as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./ExamPanelHeader-BT89iHja.js";function C({tab:e,noFinding:t,review:n}){let[r,i]=(0,w.useState)(e);return(0,T.jsx)(v,{tab:r,onTabChange:i,onNewReview:O,noFinding:{motivo:E[t],onMarcar:O},review:D[n]})}var w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{w=t(),x(),a(),r(),l(),T=n(),E={available:void 0,withConditions:b,alreadyMarked:_},D={available:{},noConditions:{motivo:g},reviewed:{motivo:y,revisado:!0}},O=()=>{},k={title:`Modules/Clinical/Dental/ExamPanelHeader`,parameters:{layout:`padded`,docs:{decisionsFrom:`components/clinical/dental/ExamPanelHeader.tsx`,description:{component:["El encabezado del panel de cada examen (`ExamPanelHeader`): **Findings | Review exam** como segmented control y, a la derecha, la acción de la mitad activa, con las reglas de red.dev (#280; `reglasReview` y `reglasNoFinding` en `ExamLayout`, para todos los exámenes).",``,`- **No finding** (Findings): pregunta antes de marcar. Apagado (disabled) si el examen ya tiene condiciones o si ya lo marcaste hoy.`,`- **Review Exam** (Review exam): uno por profesional por día; después dice *Reviewed* con tilde. Sin findings no se revisa.`,"- **El motivo va en un tooltip** del botón apagado (`ConMotivo`): el span recibe el hover, porque un botón apagado no dispara eventos.",``,`**Probalo:** en *Playground* cambiá la pestaña y el estado de cada acción desde *Controls*; pasá el mouse por el botón apagado.`].join(`
`)}}},args:{tab:`Findings`,noFinding:`available`,review:`available`},argTypes:{tab:{control:`inline-radio`,options:S,description:`La mitad activa del panel.`},noFinding:{control:`inline-radio`,options:[`available`,`withConditions`,`alreadyMarked`],description:`Estado de No finding (pestaña Findings).`},review:{control:`inline-radio`,options:[`available`,`noConditions`,`reviewed`],description:`Estado de Review Exam (pestaña Review exam).`}},decorators:[e=>(0,T.jsx)(`div`,{className:`w-[520px] max-w-full`,children:(0,T.jsx)(e,{})})]},A={controls:{disable:!0}},j=e=>(0,T.jsx)(C,{tab:`Findings`,noFinding:`available`,review:`available`,...e}),M={render:e=>(0,T.jsx)(C,{...e},JSON.stringify(e))},N={parameters:A,render:()=>(0,T.jsxs)(u,{children:[(0,T.jsx)(m,{children:(0,T.jsx)(j,{})}),(0,T.jsx)(h,{partes:[[`Segmented control`,`Findings | Review exam: cambia la mitad del panel.`,`ui/tabs`],[`No finding`,`Marca el examen sin hallazgos, con confirmación. Sólo en Findings.`,`buttonClasses sm · ConfirmDialog`],[`Review Exam`,`Abre la nota del review; ya hecho hoy dice Reviewed. Sólo en Review exam.`,`buttonClasses sm`],[`Reason`,`El motivo del botón apagado, en un tooltip abajo.`,`ConMotivo · Tooltip`]]})]})},P={parameters:A,render:()=>(0,T.jsx)(u,{children:(0,T.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,T.jsx)(s,{titulo:`No finding · available`,children:(0,T.jsx)(j,{})}),(0,T.jsx)(s,{titulo:`No finding · disabled, conditions present`,nota:b,children:(0,T.jsx)(j,{noFinding:`withConditions`})}),(0,T.jsx)(s,{titulo:`No finding · disabled, already marked today`,nota:_,children:(0,T.jsx)(j,{noFinding:`alreadyMarked`})}),(0,T.jsx)(s,{titulo:`Review Exam · available`,children:(0,T.jsx)(j,{tab:`Review exam`})}),(0,T.jsx)(s,{titulo:`Review Exam · disabled, no conditions`,nota:g,children:(0,T.jsx)(j,{tab:`Review exam`,review:`noConditions`})}),(0,T.jsx)(s,{titulo:`Reviewed`,nota:y,children:(0,T.jsx)(j,{tab:`Review exam`,review:`reviewed`})}),(0,T.jsx)(s,{titulo:`Reason tooltip`,nota:`Hover sobre el botón apagado.`,children:(0,T.jsx)(`div`,{className:`pb-14`,children:(0,T.jsx)(f,{selector:`span[tabindex]`,estado:`click`,children:(0,T.jsx)(i,{motivo:g,children:(0,T.jsx)(o,{size:`sm`,disabled:!0,children:`Review Exam`})})})})})]})})},F={parameters:A,render:()=>(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(p,{piezas:[{nombre:`No finding`,selector:`button:not([role=tab])`,children:(0,T.jsx)(j,{})},{nombre:`Disabled`,selector:`button:not([role=tab])`,children:(0,T.jsx)(j,{noFinding:`withConditions`})}]}),(0,T.jsx)(u,{children:(0,T.jsx)(m,{titulo:`Colors`,children:(0,T.jsxs)(d,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{className:`font-semibold`,children:`Action`}),(0,T.jsx)(`td`,{children:`Button primary sm`})]}),(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{className:`font-semibold`,children:`Disabled fill`}),(0,T.jsx)(`td`,{children:(0,T.jsx)(c,{nombre:`surface-muted`})})]}),(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{className:`font-semibold`,children:`Disabled text`}),(0,T.jsx)(`td`,{children:(0,T.jsx)(c,{nombre:`ink-faint`})})]})]})})})]})},I=[`Playground`,`Parts`,`States`,`Specs`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: a => <Demo key={JSON.stringify(a)} {...a} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque><Encabezado /></Bloque>
      <TablaPartes partes={[['Segmented control', 'Findings | Review exam: cambia la mitad del panel.', 'ui/tabs'], ['No finding', 'Marca el examen sin hallazgos, con confirmación. Sólo en Findings.', 'buttonClasses sm · ConfirmDialog'], ['Review Exam', 'Abre la nota del review; ya hecho hoy dice Reviewed. Sólo en Review exam.', 'buttonClasses sm'], ['Reason', 'El motivo del botón apagado, en un tooltip abajo.', 'ConMotivo · Tooltip']]} />
    </Lienzo>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}}})))()}L();export{N as Parts,M as Playground,F as Specs,P as States,I as __namedExportsOrder,k as default};