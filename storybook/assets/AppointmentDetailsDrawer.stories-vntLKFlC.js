import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./file-text-CVr5Fahc.js";import{n as i,t as a}from"./map-pin-CC8XyCnE.js";import{n as o,t as s}from"./user-BCWhvtkW.js";import{a as c,i as l}from"./ficha-turno-CTHBXewf.js";import{n as u,t as d}from"./AppointmentDetailsDrawer-xZtpxx2X.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),u(),c(),f=t(),p={title:`Components/Scheduling/AppointmentDetailsDrawer`,component:d,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,iframeHeight:620}}},args:{patient:`Maria Abril Viola`,estado:`Check-in`,inicio:8.25,duracion:2.5,fecha:new Date(2022,4,30),provider:`Dr. Elena Martinez`,room:`Operatory 2`,reason:`Routine cleaning appointment`,anchor:new DOMRect(80,140,240,120),onClose:()=>{}},decorators:[e=>(0,f.jsx)(`div`,{className:`relative h-[560px]`,children:(0,f.jsx)(e,{})})]},m={},h={args:{estado:`Booked`}},g={args:{estado:`Proposed`}},_={args:{estado:`Cancelled`}},v={parameters:{layout:`padded`},render:()=>(0,f.jsxs)(`div`,{className:`flex w-[280px] flex-col gap-2.5`,children:[(0,f.jsx)(l,{icono:s,children:`Dr. Elena Martinez`}),(0,f.jsx)(l,{icono:a,children:`Operatory 2`}),(0,f.jsx)(l,{icono:r,children:`Routine cleaning appointment with a long reason that truncates`})]})},y={args:{estado:`Proposed`,onDelete:()=>{}}},b={args:{estado:`Check-in`,onDelete:()=>{}}},x=[`CheckIn`,`Booked`,`Proposed`,`Cancelled`,`DetailRows`,`DeleteEnabled`,`DeleteDisabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    estado: 'Booked'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    estado: 'Proposed'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    estado: 'Cancelled'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <div className="flex w-[280px] flex-col gap-2.5">
      <Fila icono={User}>Dr. Elena Martinez</Fila>
      <Fila icono={MapPin}>Operatory 2</Fila>
      <Fila icono={FileText}>Routine cleaning appointment with a long reason that truncates</Fila>
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    estado: 'Proposed',
    onDelete: () => {}
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    estado: 'Check-in',
    onDelete: () => {}
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{h as Booked,_ as Cancelled,m as CheckIn,b as DeleteDisabled,y as DeleteEnabled,v as DetailRows,g as Proposed,x as __namedExportsOrder,p as default};