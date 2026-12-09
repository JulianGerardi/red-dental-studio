import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,n as r,o as i,r as a,s as o,t as s}from"./ScopeIcons-CwtIFzsI.js";import{n as c,s as l}from"./ProcedureRow-CqvSobjc.js";import{_ as u,d}from"./data-COzhjw3e.js";import{a as f,d as p,f as m,i as h,l as g,s as _,t as v,u as y}from"./kit-BQI-nggt.js";var b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{o(),l(),u(),m(),b=t(),x=[`Tooth`,`Surface`,`Quadrant`,`Arch`,`Mouth`],S=[`Tooth`,`Range`,`Quadrant`,`Arch`,`Mouth`,`Intraoral`,`Extraoral`],C={title:`Modules/Clinical/Dental/ScopeIcon`,parameters:{layout:`padded`,docs:{jira:[`CON-3700`],decisionsFrom:`components/clinical/dental/ScopeIcons.tsx`,description:{component:["La **iconografía dental** (`IconoDental` en `ScopeIcons.tsx`): diente, superficie, cuadrante, arcada y boca dibujados con el trazo de lucide (24 px de caja, trazo 2, puntas redondeadas), así conviven con el resto de los íconos de la app.",``,"- `ScopeIcon` elige el ícono del alcance de un procedimiento y `IconoArea` el del área de tratamiento de un finding (CON-3700).","- `tooth.svg`, `arch.svg` y `mouth.svg` dejaron de usarse (#284). *Mouth* lleva la boca; la cara de landmark va en blanco.","- Van **blancos sobre su cuadrado** (`CajaIcono`, `CuadradoArea`), como en las filas para elegir de New procedure y New condition.",``,`**Probalo:** en *Playground* elegí la forma y si va sobre su cuadrado desde *Controls*.`].join(`
`)}}},args:{forma:`Tooth`,enCaja:!0},argTypes:{forma:{control:`inline-radio`,options:x,description:`Qué dibuja.`},enCaja:{control:`boolean`,description:`Sobre el cuadrado azul (blanco), como en la app; si no, en el color del texto.`,table:{category:`Preview`}}}},w={controls:{disable:!0}},T={render:({forma:e,enCaja:t})=>t?(0,b.jsx)(c,{estado:`default`,children:(0,b.jsx)(n,{forma:e})}):(0,b.jsx)(n,{forma:e,className:`size-6 text-ink`})},E={parameters:w,render:()=>(0,b.jsxs)(h,{children:[(0,b.jsx)(`div`,{className:`flex flex-wrap items-center gap-6`,children:x.map(e=>(0,b.jsx)(f,{titulo:e,children:(0,b.jsx)(n,{forma:e,className:`size-6 text-ink`})},e))}),(0,b.jsx)(y,{partes:[[`Tooth`,`La pieza dental, con la corona y dos raíces.`,`IconoDental forma="Tooth"`],[`Surface`,`El diente con una cara marcada.`,`IconoDental forma="Surface"`],[`Quadrant`,`Un cuarto de la boca.`,`Cuadrante`],[`Arch`,`La arcada.`,`IconoDental forma="Arch" · ArchIcon`],[`Mouth`,`La boca entera ("Entire oral cavity").`,`IconoDental forma="Mouth"`]]}),(0,b.jsx)(v,{titulo:`Quadrant alone`,nota:`Cuadrante es el trazo del cuadrante, sin el svg alrededor.`,children:(0,b.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`size-6 text-ink`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,b.jsx)(r,{})})})]})},D={parameters:w,render:()=>(0,b.jsxs)(h,{children:[(0,b.jsx)(v,{titulo:`Procedure scope`,nota:`ScopeIcon sobre su cuadrado, como en las filas de New procedure.`,children:(0,b.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[d.map(e=>(0,b.jsxs)(`span`,{className:`flex items-center gap-1.5 text-sm`,children:[(0,b.jsx)(c,{estado:`default`,children:(0,b.jsx)(i,{scope:e})}),` `,e]},e)),(0,b.jsxs)(`span`,{className:`flex items-center gap-1.5 text-sm`,children:[(0,b.jsx)(c,{estado:`default`,children:(0,b.jsx)(s,{})}),` ArchIcon`]})]})}),(0,b.jsx)(v,{titulo:`Treatment area`,nota:`IconoArea de cada tipo de área de un finding (CON-3700).`,children:(0,b.jsx)(`div`,{className:`flex flex-wrap items-center gap-4`,children:S.map(e=>(0,b.jsxs)(`span`,{className:`flex items-center gap-1.5 text-sm`,children:[(0,b.jsx)(c,{estado:`default`,children:(0,b.jsx)(a,{tipo:e})}),` `,e]},e))})}),(0,b.jsx)(v,{titulo:`Box states`,nota:`El cuadrado cambia con la fila: default, elegido y apagado.`,children:(0,b.jsx)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[`default`,`selected`,`disabled`].map(e=>(0,b.jsx)(f,{titulo:e,children:(0,b.jsx)(c,{estado:e,children:(0,b.jsx)(n,{forma:`Tooth`})})},e))})})]})},O={parameters:w,render:()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(_,{piezas:x.map(e=>({nombre:e,selector:`span`,children:(0,b.jsx)(c,{estado:`default`,children:(0,b.jsx)(n,{forma:e})})}))}),(0,b.jsx)(h,{children:(0,b.jsx)(v,{titulo:`Colors`,children:(0,b.jsxs)(g,{encabezado:[`Part`,`Token`],minimo:360,children:[(0,b.jsxs)(`tr`,{children:[(0,b.jsx)(`td`,{className:`font-semibold`,children:`Icon on its box`}),(0,b.jsx)(`td`,{children:(0,b.jsx)(p,{nombre:`white`})})]}),(0,b.jsxs)(`tr`,{children:[(0,b.jsx)(`td`,{className:`font-semibold`,children:`Box`}),(0,b.jsx)(`td`,{children:(0,b.jsx)(p,{nombre:`dash-blue`})})]})]})})})]})},k=[`Playground`,`Parts`,`States`,`Specs`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: ({
    forma,
    enCaja
  }) => enCaja ? <CajaIcono estado="default"><IconoDental forma={forma} /></CajaIcono> : <IconoDental forma={forma} className="size-6 text-ink" />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-center gap-6">
        {FORMAS.map(f => <Muestra key={f} titulo={f}><IconoDental forma={f} className="size-6 text-ink" /></Muestra>)}
      </div>
      <TablaPartes partes={[['Tooth', 'La pieza dental, con la corona y dos raíces.', 'IconoDental forma="Tooth"'], ['Surface', 'El diente con una cara marcada.', 'IconoDental forma="Surface"'], ['Quadrant', 'Un cuarto de la boca.', 'Cuadrante'], ['Arch', 'La arcada.', 'IconoDental forma="Arch" · ArchIcon'], ['Mouth', 'La boca entera ("Entire oral cavity").', 'IconoDental forma="Mouth"']]} />
      <Bloque titulo="Quadrant alone" nota="Cuadrante es el trazo del cuadrante, sin el svg alrededor.">
        <svg viewBox="0 0 24 24" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><Cuadrante /></svg>
      </Bloque>
    </Lienzo>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Procedure scope" nota="ScopeIcon sobre su cuadrado, como en las filas de New procedure.">
        <div className="flex flex-wrap items-center gap-4">
          {SCOPES.map(s => <span key={s} className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><ScopeIcon scope={s} /></CajaIcono> {s}</span>)}
          <span className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><ArchIcon /></CajaIcono> ArchIcon</span>
        </div>
      </Bloque>
      <Bloque titulo="Treatment area" nota="IconoArea de cada tipo de área de un finding (CON-3700).">
        <div className="flex flex-wrap items-center gap-4">
          {AREAS.map(t => <span key={t} className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><IconoArea tipo={t} /></CajaIcono> {t}</span>)}
        </div>
      </Bloque>
      <Bloque titulo="Box states" nota="El cuadrado cambia con la fila: default, elegido y apagado.">
        <div className="flex flex-wrap items-center gap-4">
          {(['default', 'selected', 'disabled'] as const).map(e => <Muestra key={e} titulo={e}><CajaIcono estado={e}><IconoDental forma="Tooth" /></CajaIcono></Muestra>)}
        </div>
      </Bloque>
    </Lienzo>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={FORMAS.map(f => ({
      nombre: f,
      selector: 'span',
      children: <CajaIcono estado="default"><IconoDental forma={f} /></CajaIcono>
    }))} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Icon on its box</td><td><Token nombre="white" /></td></tr>
            <tr><td className="font-semibold">Box</td><td><Token nombre="dash-blue" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as Parts,T as Playground,O as Specs,D as States,k as __namedExportsOrder,C as default};