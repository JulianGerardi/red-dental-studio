import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,o as r,r as i,s as a,t as o}from"./RadiographyViewer-DIvoX2SW.js";import{_ as s,o as c}from"./clinical-mode-Bf4rcq7M.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{s(),a(),l=t(),u={title:`Modules/Clinical/RadiographyViewer parts`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:560}}}},d={render:()=>(0,l.jsxs)(`div`,{className:`flex gap-4`,children:[(0,l.jsx)(`div`,{className:`h-40 w-64`,children:(0,l.jsx)(n,{id:`a`})}),(0,l.jsx)(`div`,{className:`h-24 w-40`,children:(0,l.jsx)(n,{id:`b`,chica:!0})})]})},f={render:()=>(0,l.jsxs)(`div`,{className:`flex gap-3`,children:[(0,l.jsx)(i,{punto:{id:`n`,n:0,x:0,y:0}}),(0,l.jsx)(i,{punto:{id:`a`,n:2,x:0,y:0},activo:!0})]})},p={render:()=>(0,l.jsx)(`div`,{className:`w-[640px]`,children:(0,l.jsx)(o,{placa:`rx1-p1`,puntos:[],activo:null,onActivo:()=>{},onElegir:()=>{},marcando:!1,onMarcar:()=>{},enfoque:null})})},m={render:()=>(0,l.jsx)(r,{estudio:c[2],actual:`rx3-p1`,conteo:e=>+(e===`rx3-p1`),onElegir:()=>{},onAgregar:()=>{}})},h=[`Plate`,`Pins`,`Stage`,`Thumbnails`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-4"><div className="h-40 w-64"><Placa id="a" /></div><div className="h-24 w-40"><Placa id="b" chica /></div></div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-3"><PinRx punto={{
      id: 'n',
      n: 0,
      x: 0,
      y: 0
    }} /><PinRx punto={{
      id: 'a',
      n: 2,
      x: 0,
      y: 0
    }} activo /></div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-[640px]">
      <EscenaPlaca placa="rx1-p1" puntos={[]} activo={null} onActivo={() => {}} onElegir={() => {}} marcando={false} onMarcar={() => {}} enfoque={null} />
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <TiraPlacas estudio={ESTUDIOS_RX[2]} actual="rx3-p1" conteo={p => p === 'rx3-p1' ? 1 : 0} onElegir={() => {}} onAgregar={() => {}} />
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Pins,d as Plate,p as Stage,m as Thumbnails,h as __namedExportsOrder,u as default};