import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,s as i}from"./tooltip-BEtnTfCO.js";import{c as a,n as o,o as s,r as c,s as l,t as u}from"./TreatmentPanel-DpwnyO49.js";import{i as d,l as f,n as p}from"./workflows-CkFMyrJr.js";function m(){let[e,t]=(0,g.useState)({"cc-motivo-1":`Problem / Concern`});return(0,_.jsx)(`div`,{className:`flex max-w-[560px] flex-col gap-2`,children:y.pasos[0].preguntas.map(n=>(0,_.jsx)(c,{pregunta:n,respuestas:e,onResponder:(e,n)=>t(t=>({...t,[e]:n}))},n.id))})}function h({inicial:e}){let[t,n]=(0,g.useState)(e);return(0,_.jsx)(`div`,{className:`w-[290px]`,children:(0,_.jsx)(u,{value:t,onChange:n})})}var g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{g=t(),i(),f(),a(),_=n(),v={title:`Modules/Clinical/TreatmentPanel parts`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:560}}},decorators:[e=>(0,_.jsx)(r,{children:(0,_.jsx)(e,{})})]},[y,b,,,,x]=d,S={render:()=>(0,_.jsx)(m,{})},C={render:()=>(0,_.jsxs)(`ul`,{className:`flex w-[290px] flex-col gap-2`,children:[(0,_.jsx)(`li`,{children:(0,_.jsx)(s,{wf:b,seleccionado:!0,estado:`In progress`,onElegir:()=>{}})}),(0,_.jsx)(`li`,{children:(0,_.jsx)(s,{wf:y,seleccionado:!1,estado:`Completed`,onElegir:()=>{}})}),(0,_.jsx)(`li`,{children:(0,_.jsx)(s,{wf:x,seleccionado:!1,estado:`Not started`,onElegir:()=>{}})})]})},w={render:()=>(0,_.jsxs)(`div`,{className:`grid max-w-[960px] gap-4 md:grid-cols-3`,children:[(0,_.jsx)(l,{wf:x}),(0,_.jsx)(l,{wf:x,progreso:{respuestas:{},guardados:x.pasos.slice(0,3).map(e=>e.id)},abierto:x.pasos[3].id}),(0,_.jsx)(l,{wf:y,progreso:p[`chief-complaint`]})]})},T={render:()=>(0,_.jsx)(h,{inicial:{categorias:[`Questionnaire`,`Emergency`],q:`history`}})},E={render:()=>(0,_.jsx)(`div`,{className:`max-w-[640px]`,children:(0,_.jsx)(o,{narrativa:{html:`<h2>Chief Complaint</h2><h3>Reason for visit</h3><ul><li>Problem / Concern</li><li>Sharp pain on the lower right when drinking something cold.</li></ul>`,origen:`draft`,fecha:`Oct 05, 9:20 AM`},onAbrir:()=>{}})})},D=[`Questions`,`WorkflowCards`,`Progress`,`FiltersApplied`,`Narrative`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Preguntas />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <ul className="flex w-[290px] flex-col gap-2">
      <li><WorkflowCard wf={TR} seleccionado estado="In progress" onElegir={() => {}} /></li>
      <li><WorkflowCard wf={CC} seleccionado={false} estado="Completed" onElegir={() => {}} /></li>
      <li><WorkflowCard wf={PX} seleccionado={false} estado="Not started" onElegir={() => {}} /></li>
    </ul>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid max-w-[960px] gap-4 md:grid-cols-3">
      <WorkflowProgress wf={PX} />
      <WorkflowProgress wf={PX} progreso={{
      respuestas: {},
      guardados: PX.pasos.slice(0, 3).map(p => p.id)
    }} abierto={PX.pasos[3].id} />
      <WorkflowProgress wf={CC} progreso={PROGRESO_INICIAL['chief-complaint']} />
    </div>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <Filtros inicial={{
    categorias: ['Questionnaire', 'Emergency'],
    q: 'history'
  }} />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-[640px]">
      <NarrativeSummary narrativa={{
      html: '<h2>Chief Complaint</h2><h3>Reason for visit</h3><ul><li>Problem / Concern</li><li>Sharp pain on the lower right when drinking something cold.</li></ul>',
      origen: 'draft',
      fecha: 'Oct 05, 9:20 AM'
    }} onAbrir={() => {}} />
    </div>
}`,...E.parameters?.docs?.source}}}})))()}O();export{T as FiltersApplied,E as Narrative,w as Progress,S as Questions,C as WorkflowCards,D as __namedExportsOrder,v as default};