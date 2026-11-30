import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{f as r,i,n as a,o,s,t as c,u as l}from"./kit-Di92TvVK.js";import{n as u,t as d}from"./date-nav-CGDVLudJ.js";function f({periodo:e,comoFiltro:t,inicial:n}){let[r,i]=(0,p.useState)(n===void 0?t?null:new Date:n);return(0,m.jsx)(d,{value:r,onChange:i,periodo:e,vacio:t?`All dates`:void 0,onClear:t?()=>i(null):void 0,label:t?`Filter lab orders by expiration date`:void 0})}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{p=t(),r(),u(),m=n(),h={title:`Components/Forms and input/DateNav`,parameters:{layout:`padded`,docs:{jira:[`CON-2212`,`CON-2214`,`CON-2321`],description:{component:[`El bloque de fecha: flecha anterior, **Today**, flecha siguiente y el campo que abre el calendario. Es el del Dashboard y Scheduling, y desde el 2026-11-27 también el filtro de fecha de las tablas de Lab order, Prescription y Referral (por mes).`,``,"**Today** va en azul pleno (`SELECCIONADO`) cuando se ve el día de hoy. Como filtro admite `value: null` con el texto de `vacio` (*All dates*) y la ✕ para sacar la fecha.",``,`**Probalo:** en *Playground* cambiá el período (día, semana, mes) y prendé *comoFiltro* para verlo sin fecha y con la ✕.`].join(`
`)}}},args:{periodo:`day`,comoFiltro:!1},argTypes:{periodo:{control:`inline-radio`,options:[`day`,`week`,`month`],description:`Cuánto mueven las flechas y qué dice el campo.`},comoFiltro:{control:`boolean`,description:`Filtro de una tabla: arranca sin fecha (All dates) y con la ✕ para sacarla.`}}},g={render:e=>(0,m.jsx)(f,{...e},`${e.periodo}-${e.comoFiltro}`)},_={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(i,{children:(0,m.jsx)(c,{titulo:`Parts`,children:(0,m.jsx)(l,{partes:[[`Flechas`,`Un período atrás o adelante.`,`Button ghost iconOnly`],[`Today`,`Vuelve a hoy; azul pleno cuando ya se ve hoy.`,`Button + SELECCIONADO`],[`Campo`,`La fecha o el período; abre el calendario con los días con contenido marcados.`,`DatePicker`],[`✕`,`Sólo como filtro con una fecha elegida: vuelve a All dates.`,`button`]]})})})},v=new Date(Date.now()-864e5),y={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(i,{children:(0,m.jsx)(c,{titulo:`States`,children:(0,m.jsxs)(o,{children:[(0,m.jsx)(a,{rotulo:`Today (selected)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1})}),(0,m.jsx)(a,{rotulo:`Another day`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1,inicial:v})}),(0,m.jsx)(a,{rotulo:`Week`,children:(0,m.jsx)(f,{periodo:`week`,comoFiltro:!1})}),(0,m.jsx)(a,{rotulo:`Month`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!1})}),(0,m.jsx)(a,{rotulo:`Filter: all dates (empty)`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!0})}),(0,m.jsx)(a,{rotulo:`Filter: month chosen`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!0,inicial:new Date})})]})})})},b={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(s,{piezas:[{nombre:`Today`,selector:`button:nth-of-type(2)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1})}]})},x=[`Playground`,`Parts`,`States`,`Specs`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{\n  render: a => <Vivo key={`${a.periodo}-${a.comoFiltro}`} {...a} />\n}",...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Flechas', 'Un período atrás o adelante.', 'Button ghost iconOnly'], ['Today', 'Vuelve a hoy; azul pleno cuando ya se ve hoy.', 'Button + SELECCIONADO'], ['Campo', 'La fecha o el período; abre el calendario con los días con contenido marcados.', 'DatePicker'], ['✕', 'Sólo como filtro con una fecha elegida: vuelve a All dates.', 'button']]} />
      </Bloque>
    </Lienzo>
}`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Today (selected)"><Vivo periodo="day" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Another day"><Vivo periodo="day" comoFiltro={false} inicial={AYER} /></ConRotulo>
          <ConRotulo rotulo="Week"><Vivo periodo="week" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Month"><Vivo periodo="month" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Filter: all dates (empty)"><Vivo periodo="month" comoFiltro /></ConRotulo>
          <ConRotulo rotulo="Filter: month chosen"><Vivo periodo="month" comoFiltro inicial={new Date()} /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SpecsMedidas piezas={[{
    nombre: 'Today',
    selector: 'button:nth-of-type(2)',
    children: <Vivo periodo="day" comoFiltro={false} />
  }]} />
}`,...b.parameters?.docs?.source}}}})))()}S();export{_ as Parts,g as Playground,b as Specs,y as States,x as __namedExportsOrder,h as default};