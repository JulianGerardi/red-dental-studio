import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{fn as t,sn as n}from"./iframe-DjHOPco7.js";import{i as r,n as i,o as a,r as o}from"./play-Dr1R_I1D.js";import{n as s,r as c}from"./decorators-B2NphOcz.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c(),t(),o(),l={title:`Modules/Clinical/ClinicalTopBar`,component:n,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,iframeHeight:620}}},decorators:[s],args:{volverA:`/patients/patient-0001`,encuentro:`sinEmpezar`,onEncuentro:()=>{}}},u={},d={args:{encuentro:`enCurso`}},f={play:a(r(/^medications/i),i(/ibuprofeno/i))},p={play:a(r(/^referrals/i),i(/no referrals/i))},m={play:a(r(/^triage: not completed/i),i(/has not answered the triage/i))},h={play:a(r(/^chief complaint: completed/i),i(/reason for visit/i))},g={args:{encuentro:`completado`}},_=[`Default`,`EncounterStarted`,`CounterOpen`,`EmptyCounterOpen`,`TriagePending`,`ChiefComplaintCompleted`,`EncounterCompletedDisabled`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    encuentro: 'enCurso'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  play: secuencia(pulsar(/^medications/i), esperar(/ibuprofeno/i))
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: secuencia(pulsar(/^referrals/i), esperar(/no referrals/i))
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: secuencia(pulsar(/^triage: not completed/i), esperar(/has not answered the triage/i))
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: secuencia(pulsar(/^chief complaint: completed/i), esperar(/reason for visit/i))
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    encuentro: 'completado'
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as ChiefComplaintCompleted,f as CounterOpen,u as Default,p as EmptyCounterOpen,g as EncounterCompletedDisabled,d as EncounterStarted,m as TriagePending,_ as __namedExportsOrder,l as default};