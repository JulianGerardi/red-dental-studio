import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./button-CTFqj8Pa.js";import{n as i,t as a}from"./user-BCWhvtkW.js";import{i as o,r as s}from"./pill-D-BXXKGp.js";import{a as c,i as l,n as u,r as d,t as f}from"./ficha-turno-BgP9u17S.js";import{Jp as p,Lp as m,Rp as h,qp as g}from"./iframe-BAq5W3mJ.js";import{f as _,i as v,t as y}from"./kit-Di92TvVK.js";var b,x,S,C,w;function T(){return(T=e((()=>{p(),h(),i(),c(),n(),o(),_(),b=t(),x={title:`Components/Overlays/Appointment popover`,component:d,parameters:{layout:`padded`,docs:{description:{component:["La ficha flotante de un turno (`@/components/ui/ficha-turno`): el detalle de Scheduling y la ficha rápida del Dashboard son la misma card. Barra del color del estado al costado, cabecera con avatar, nombre que lleva a la ficha, estado y acciones, filas de datos y la acción principal abajo.",``,`**Probalo:** en *States* se ve la ficha armada con sus partes.`].join(`
`)}}},args:{iniciales:`NJ`,nombre:`Noah James`,to:`/patients/noah-james`,onClose:()=>{}}},S={},C={parameters:{controls:{disable:!0}},render:()=>(0,b.jsx)(v,{children:(0,b.jsx)(y,{nota:`Booked: barra y pill azules.`,children:(0,b.jsxs)(`div`,{className:`${u} w-[340px] border-l-dash-busy-fg`,children:[(0,b.jsx)(d,{iniciales:`NJ`,nombre:`Noah James`,to:`/patients/noah-james`,detalle:`33 yrs · ID 4471`,estado:(0,b.jsx)(s,{tone:`info`,children:`Booked`}),acciones:(0,b.jsx)(`span`,{className:f,children:(0,b.jsx)(m,{})}),onClose:()=>{}}),(0,b.jsxs)(`div`,{className:`flex flex-col gap-3 px-4 pb-4`,children:[(0,b.jsxs)(`div`,{className:`flex flex-col gap-2.5`,children:[(0,b.jsx)(l,{icono:a,children:`Dr. Elena Martinez`}),(0,b.jsx)(l,{icono:g,valor:`Operatory 5`,children:`Room`})]}),(0,b.jsx)(r,{className:`w-full`,children:`Check in`})]})]})})})},w=[`Playground`,`States`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}T();export{S as Playground,C as States,w as __namedExportsOrder,x as default};