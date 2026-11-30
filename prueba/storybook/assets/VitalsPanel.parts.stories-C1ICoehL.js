import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,c as i,d as a,i as o,l as s,n as c,o as l,s as u,t as d,u as f}from"./VitalsPanel-BYopG5Bx.js";function p(){let[e,t]=(0,g.useState)(120);return(0,_.jsx)(`div`,{className:`w-[260px]`,children:(0,_.jsx)(d,{campo:f,valor:e,onChange:t})})}function m(){let[e,t]=(0,g.useState)(100.2);return(0,_.jsx)(`div`,{className:`w-[260px]`,children:(0,_.jsx)(c,{arcos:[{etiqueta:`Temperature`,min:y.min,max:y.max,paso:y.paso,valor:e,zonas:y.zonas,onValor:t}],children:(0,_.jsxs)(`span`,{className:`text-sm`,children:[e??`--`,` °F`]})})})}function h(){let[e,t]=(0,g.useState)(135),[n,r]=(0,g.useState)(85);return(0,_.jsx)(`div`,{className:`w-[260px]`,children:(0,_.jsx)(c,{arcos:[{etiqueta:`Systolic`,min:f.min,max:f.max,paso:1,valor:e,zonas:f.zonas,onValor:t},{etiqueta:`Diastolic`,min:u.min,max:u.max,paso:1,valor:n,zonas:u.zonas,onValor:r}],children:(0,_.jsxs)(`span`,{className:`text-sm`,children:[e,`/`,n,` mmHg`]})})})}var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{g=t(),a(),o(),l(),_=n(),v={title:`Modules/Clinical/VitalsPanel parts`,parameters:{layout:`padded`}},y=s[0].campo,b={render:()=>(0,_.jsx)(p,{})},x={render:()=>(0,_.jsx)(m,{})},S={render:()=>(0,_.jsx)(h,{})},C={render:()=>(0,_.jsx)(`div`,{className:`w-[1000px]`,children:(0,_.jsx)(r,{medida:{nombre:`Temperature`,unidad:`°F`,series:[{nombre:`Temperature`,valor:e=>e.temperatura,zonas:y.zonas}],banda:[95,99.5],decimales:1},datos:i})})},w=[`NumberField`,`Gauge`,`PressureGauge`,`Trend`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <NumberDemo />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <GaugeDemo />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <PressureDemo />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-[1000px]">
      <TendenciaVital medida={{
      nombre: 'Temperature',
      unidad: '°F',
      series: [{
        nombre: 'Temperature',
        valor: r => r.temperatura,
        zonas: TEMP.zonas
      }],
      banda: [95, 99.5],
      decimales: 1
    }} datos={HISTORIAL_VITALES} />
    </div>
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as Gauge,b as NumberField,S as PressureGauge,C as Trend,w as __namedExportsOrder,v as default};