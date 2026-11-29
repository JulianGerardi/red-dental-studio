import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{l as t,r as n}from"./chunk-62JRHF6Z-QSPpyyt6.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a}from"./button-CTFqj8Pa.js";import{n as o,t as s}from"./user-BCWhvtkW.js";import{i as c,r as l}from"./pill-D-BXXKGp.js";import{Ep as u,Np as d,Pp as f,Tp as p}from"./iframe-DyNzuf3B.js";import{f as m,i as h,t as g}from"./kit-Di92TvVK.js";import{a as _,i as v,n as y,r as b,t as x}from"./ficha-turno-CTHBXewf.js";var S,C,w,T,E;function D(){return(D=e((()=>{t(),f(),u(),o(),_(),i(),c(),m(),S=r(),C={title:`Components/Overlays/Appointment popover`,component:b,decorators:[e=>(0,S.jsx)(n,{children:(0,S.jsx)(e,{})})],parameters:{layout:`padded`,docs:{description:{component:["La ficha flotante de un turno (`@/components/ui/ficha-turno`): el detalle de Scheduling y la ficha rápida del Dashboard son la misma card. Barra del color del estado al costado, cabecera con avatar, nombre que lleva a la ficha, estado y acciones, filas de datos y la acción principal abajo.",``,`**Probalo:** en *States* se ve la ficha armada con sus partes.`].join(`
`)}}},args:{iniciales:`NJ`,nombre:`Noah James`,to:`/patients/noah-james`,onClose:()=>{}}},w={},T={parameters:{controls:{disable:!0}},render:()=>(0,S.jsx)(h,{children:(0,S.jsx)(g,{nota:`Booked: barra y pill azules.`,children:(0,S.jsxs)(`div`,{className:`${y} w-[340px] border-l-dash-busy-fg`,children:[(0,S.jsx)(b,{iniciales:`NJ`,nombre:`Noah James`,to:`/patients/noah-james`,detalle:`33 yrs · ID 4471`,estado:(0,S.jsx)(l,{tone:`info`,children:`Booked`}),acciones:(0,S.jsx)(`span`,{className:x,children:(0,S.jsx)(p,{})}),onClose:()=>{}}),(0,S.jsxs)(`div`,{className:`flex flex-col gap-3 px-4 pb-4`,children:[(0,S.jsxs)(`div`,{className:`flex flex-col gap-2.5`,children:[(0,S.jsx)(v,{icono:s,children:`Dr. Elena Martinez`}),(0,S.jsx)(v,{icono:d,valor:`Operatory 5`,children:`Room`})]}),(0,S.jsx)(a,{className:`w-full`,children:`Check in`})]})]})})})},E=[`Playground`,`States`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque nota="Booked: barra y pill azules.">
        <div className={\`\${FICHA_TURNO} w-[340px] border-l-dash-busy-fg\`}>
          <FichaCabecera iniciales="NJ" nombre="Noah James" to="/patients/noah-james" detalle="33 yrs · ID 4471" estado={<Pill tone="info">Booked</Pill>} acciones={<span className={FICHA_ACCION}><IdCard /></span>} onClose={() => {}} />
          <div className="flex flex-col gap-3 px-4 pb-4">
            <div className="flex flex-col gap-2.5">
              <FichaFila icono={User}>Dr. Elena Martinez</FichaFila>
              <FichaFila icono={DoorOpen} valor="Operatory 5">Room</FichaFila>
            </div>
            <Button className="w-full">Check in</Button>
          </div>
        </div>
      </Bloque>
    </Lienzo>
}`,...T.parameters?.docs?.source}}}})))()}D();export{w as Playground,T as States,E as __namedExportsOrder,C as default};