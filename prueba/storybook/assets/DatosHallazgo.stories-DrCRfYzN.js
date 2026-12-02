import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c,u as l}from"./DatosHallazgo-BZR99g7F.js";import{f as u,i as d,t as f,u as p}from"./kit-Di92TvVK.js";var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{u(),l(),m=t(),h=[`Tooth`,`Range`,`Quadrant`,`Arch`,`Mouth`,`Intraoral`,`Extraoral`],g={title:`Modules/Clinical/Dental/DatosHallazgo`,parameters:{layout:`padded`,docs:{jira:[`CON-3700`,`CON-1961`],description:{component:`Las filas con que se lee un finding: su **nombre** con el estado a la derecha, el **área de tratamiento** con el ícono de su tipo (CON-3700, CON-1961) y los datos sueltos (fecha, provider, examen) con su ícono en un cuadrado.

**Probalo:** *Finding* arma una ficha entera; *Treatment areas* muestra el ícono de cada tipo de área.`}}},decorators:[e=>(0,m.jsx)(`div`,{className:`w-[420px] max-w-full rounded-xl bg-white p-4`,children:(0,m.jsx)(e,{})})]},_={render:()=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,m.jsx)(r,{nombre:`Chronic enamel dental caries`,estado:`Active`}),(0,m.jsx)(i,{area:{tipo:`Tooth`,valor:`3`}}),(0,m.jsx)(o,{icono:(0,m.jsx)(a,{}),rotulo:`Date`,children:`05/14/2026`}),(0,m.jsx)(o,{icono:(0,m.jsx)(s,{}),rotulo:`Provider`,children:`Elena Martinez`}),(0,m.jsx)(o,{icono:(0,m.jsx)(n,{}),rotulo:`Exam`,children:`Dental assessment`})]})},v={render:()=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,m.jsx)(r,{nombre:`Chronic enamel dental caries`,estado:`Active`}),(0,m.jsx)(r,{nombre:`Localized periodontal pocketing`,estado:`In treatment`,tono:`info`}),(0,m.jsx)(r,{nombre:`Oral candidiasis`,estado:`Discarded`,tono:`danger`})]})},y={render:()=>(0,m.jsx)(o,{icono:(0,m.jsx)(s,{}),rotulo:`Provider`})},b={decorators:[e=>(0,m.jsx)(`div`,{className:`w-[720px] max-w-full`,children:(0,m.jsx)(e,{})})],render:()=>(0,m.jsxs)(d,{children:[(0,m.jsx)(f,{titulo:`Parts`,children:(0,m.jsx)(p,{partes:[[`Name row`,`El nombre del finding y su estado en una pill.`,`FilaNombre`],[`Area row`,`El área de tratamiento: ícono del tipo en el cuadrado azul, tipo y valor. Lo elegido de sólo lectura va como fila, no como Chip (#281).`,`FilaArea · CuadradoArea`],[`Data row`,`Un dato con su ícono y su rótulo. El rótulo no se corta; el valor largo baja de línea adentro (#286). Varias superficies van una al lado de la otra, separadas por una línea.`,`FilaDato`],[`Icons`,`Fecha, provider y examen, en un cuadrado gris.`,`IconoFecha · IconoProveedor · IconoExamen`]]})}),(0,m.jsx)(f,{titulo:`Area square`,nota:`El cuadrado azul de 22 px con el ícono del tipo de área, en blanco.`,children:(0,m.jsx)(c,{children:(0,m.jsx)(`span`,{className:`size-2 rounded-full bg-white`})})}),(0,m.jsx)(f,{titulo:`Treatment areas`,children:(0,m.jsx)(`div`,{className:`flex flex-col gap-3`,children:h.map(e=>(0,m.jsx)(i,{area:{tipo:e,valor:e===`Tooth`?`3`:e===`Range`?`3 – 5`:e===`Quadrant`?`Upper Left`:e===`Arch`?`Maxillary`:e===`Mouth`?`Full mouth`:e===`Intraoral`?`Soft palate`:`Right temple area`}},e))})})]})},x=[`Finding`,`NameAndStatus`,`EmptyValue`,`TreatmentAreas`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3">
      <FilaNombre nombre="Chronic enamel dental caries" estado="Active" />
      <FilaArea area={{
      tipo: 'Tooth',
      valor: '3'
    }} />
      <FilaDato icono={<IconoFecha />} rotulo="Date">05/14/2026</FilaDato>
      <FilaDato icono={<IconoProveedor />} rotulo="Provider">Elena Martinez</FilaDato>
      <FilaDato icono={<IconoExamen />} rotulo="Exam">Dental assessment</FilaDato>
    </div>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3">
      <FilaNombre nombre="Chronic enamel dental caries" estado="Active" />
      <FilaNombre nombre="Localized periodontal pocketing" estado="In treatment" tono="info" />
      <FilaNombre nombre="Oral candidiasis" estado="Discarded" tono="danger" />
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <FilaDato icono={<IconoProveedor />} rotulo="Provider" />
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="w-[720px] max-w-full"><Story /></div>],
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Name row', 'El nombre del finding y su estado en una pill.', 'FilaNombre'], ['Area row', 'El área de tratamiento: ícono del tipo en el cuadrado azul, tipo y valor. Lo elegido de sólo lectura va como fila, no como Chip (#281).', 'FilaArea · CuadradoArea'], ['Data row', 'Un dato con su ícono y su rótulo. El rótulo no se corta; el valor largo baja de línea adentro (#286). Varias superficies van una al lado de la otra, separadas por una línea.', 'FilaDato'], ['Icons', 'Fecha, provider y examen, en un cuadrado gris.', 'IconoFecha · IconoProveedor · IconoExamen']]} />
      </Bloque>
      <Bloque titulo="Area square" nota="El cuadrado azul de 22 px con el ícono del tipo de área, en blanco.">
        <CuadradoArea><span className="size-2 rounded-full bg-white" /></CuadradoArea>
      </Bloque>
      <Bloque titulo="Treatment areas">
        <div className="flex flex-col gap-3">
          {TIPOS_AREA.map(t => <FilaArea key={t} area={{
          tipo: t,
          valor: t === 'Tooth' ? '3' : t === 'Range' ? '3 – 5' : t === 'Quadrant' ? 'Upper Left' : t === 'Arch' ? 'Maxillary' : t === 'Mouth' ? 'Full mouth' : t === 'Intraoral' ? 'Soft palate' : 'Right temple area'
        }} />)}
        </div>
      </Bloque>
    </Lienzo>
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as EmptyValue,_ as Finding,v as NameAndStatus,b as TreatmentAreas,x as __namedExportsOrder,g as default};