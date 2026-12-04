import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,i}from"./EditProcedureDrawer-BJbu5fxf.js";import{o as a,t as o}from"./estimaciones-rO4KfFo5.js";import{f as s,i as c,n as l,o as u,t as d,u as f}from"./kit-BQI-nggt.js";import{i as p,s as m}from"./NewProcedureDrawer-DdfbhYdJ.js";import{_ as h,v as g}from"./ExamLayout-0T8uoOcQ.js";import{n as _,t as v}from"./PeriodontalExam-0qjST5YV.js";function y({bloqueo:e}){let t=o(`D2740`,1200),[n,r]=(0,b.useState)({automatico:!0,primario:t.primario,secundario:0,ajuste:t.ajuste});return(0,x.jsx)(i,{codigo:`D2740`,cobrado:1200,value:n,onChange:r,bloqueo:e})}var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{b=t(),s(),a(),g(),m(),r(),_(),x=n(),S={title:`Modules/Clinical/Periodontal and conditions`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:820},jira:[`CON-2529`,`CON-2083`,`CON-810`],description:{component:[`**Periodontal** como red.dev (2026-11-28): el selector de exámenes, *New exam* como borrador con *Cancel* / *Save measures*, el chart del alto de Dental assessment y los Findings hasta el final.`,``,"**New condition** (`dental/NewConditionDrawer`): la lista de conditions del examen (`dental/condiciones.ts`), cada una con su tipo de área; las que no aplican al área elegida en el chart (piezas, cuadrante, arcada o Mouth) quedan apagadas con el motivo.",``,"**Procedure estimate** (`dental/ProcedureEstimate`): Primary, Secondary y Adjustment calculados con la tabla de cobertura, o a mano; sin fee no se estima (CON-2529).",``,`**Probalo:** en *Playground* creá un examen nuevo y cargá medidas; en *New condition* elegí una condition; en *Estimate* pasá a manual y cambiá un importe.`].join(`
`)}}}},C=()=>{},w={render:()=>(0,x.jsx)(v,{})},T={name:`New condition drawer`,render:()=>(0,x.jsx)(h,{open:!0,area:{chips:[`Tooth 19`],piezas:[19],grupo:null},ausentes:[1,16],condiciones:p[`Dental assessment`],onClose:C,onSave:C})},E={name:`Procedure estimate`,render:()=>(0,x.jsxs)(c,{children:[(0,x.jsx)(d,{titulo:`Parts`,children:(0,x.jsx)(f,{partes:[[`Automatic`,`Calculado con la tabla de cobertura del plan; los importes no se editan.`,`ProcedureEstimate`],[`Manual`,`Primary, Secondary y Adjustment a mano; el paciente paga el resto.`,`CampoMonto`],[`Bloqueo`,`Fuera de los estados que se estiman, el motivo en lugar de los campos.`,`bloqueo`]]})}),(0,x.jsx)(d,{titulo:`States`,children:(0,x.jsxs)(u,{children:[(0,x.jsx)(l,{rotulo:`Automatic / manual`,children:(0,x.jsx)(`div`,{className:`w-[520px]`,children:(0,x.jsx)(y,{})})}),(0,x.jsx)(l,{rotulo:`Blocked`,children:(0,x.jsx)(`div`,{className:`w-[520px]`,children:(0,x.jsx)(y,{bloqueo:`The estimate is locked once the case is accepted.`})})})]})})]})},D=[`Playground`,`NewCondition`,`Estimate`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <PeriodontalExam />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'New condition drawer',
  render: () => <NewConditionDrawer open area={{
    chips: ['Tooth 19'],
    piezas: [19],
    grupo: null
  }} ausentes={[1, 16]} condiciones={CONDICIONES['Dental assessment']} onClose={nada} onSave={nada} />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Procedure estimate',
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Automatic', 'Calculado con la tabla de cobertura del plan; los importes no se editan.', 'ProcedureEstimate'], ['Manual', 'Primary, Secondary y Adjustment a mano; el paciente paga el resto.', 'CampoMonto'], ['Bloqueo', 'Fuera de los estados que se estiman, el motivo en lugar de los campos.', 'bloqueo']]} />
      </Bloque>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Automatic / manual"><div className="w-[520px]"><Estimado /></div></ConRotulo>
          <ConRotulo rotulo="Blocked"><div className="w-[520px]"><Estimado bloqueo="The estimate is locked once the case is accepted." /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as Estimate,T as NewCondition,w as Playground,D as __namedExportsOrder,S as default};