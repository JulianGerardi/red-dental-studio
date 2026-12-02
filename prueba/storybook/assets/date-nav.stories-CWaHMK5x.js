import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,i}from"./iframe-BAq5W3mJ.js";import{f as a,i as o,n as s,o as c,s as l,t as u,u as d}from"./kit-Di92TvVK.js";function f({periodo:e,comoFiltro:t,rango:n,inicial:r,finInicial:a,label:o}){let[s,c]=(0,p.useState)(r===void 0?t?null:new Date:r),[l,u]=(0,p.useState)(a);return(0,m.jsx)(i,{value:s,hasta:l,rango:n,onChange:(e,t)=>{c(e),u(t)},periodo:e,vacio:t?`All dates`:void 0,onClear:t?()=>{c(null),u(void 0)}:void 0,label:o??(t?`Filter lab orders by expiration date`:void 0)})}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{p=t(),a(),r(),m=n(),h={title:`Components/Forms and input/DateNav`,parameters:{layout:`padded`,docs:{jira:[`CON-2212`,`CON-2214`,`CON-2321`],description:{component:["El bloque de fecha: flecha anterior, **Today**, flecha siguiente y el campo que abre el calendario. Es el del Dashboard y Scheduling, desde el 2026-11-27 también el filtro de fecha de las tablas de Lab order, Prescription y Referral (por mes) y desde el 2026-12-02 el de *Notifications* (un día o un rango). Para filtrar por fecha, esta pieza; no `DateFilter`.",``,'**Con `rango`** (Notifications): en el calendario, el primer clic filtra ese día y el segundo cierra el rango, con la franja hasta el día bajo el mouse y abajo *Pick a day, or two days for a range.* El campo dice el rango ("Nov 20 – 26, 2026"), las flechas lo corren entero (*Previous 7 days*) y *Today* vuelve a un día. `onChange(desde, hasta?)`.',``,"**Today** va en azul pleno (`SELECCIONADO`) cuando se ve el día de hoy. Como filtro admite `value: null` con el texto de `vacio` (*All dates*) y la ✕ para sacar la fecha.",``,`**Probalo:** en *Playground* cambiá el período (día, semana, mes), prendé *comoFiltro* para verlo sin fecha y con la ✕, y *rango* para elegir dos días en el calendario.`].join(`
`)}}},args:{periodo:`day`,comoFiltro:!1,rango:!1},argTypes:{periodo:{control:`inline-radio`,options:[`day`,`week`,`month`],description:`Cuánto mueven las flechas y qué dice el campo.`},comoFiltro:{control:`boolean`,description:`Filtro de una tabla: arranca sin fecha (All dates) y con la ✕ para sacarla.`},rango:{control:`boolean`,description:`Dos clics en el calendario arman un rango (Notifications). Va con comoFiltro y periodo day.`}}},g={render:e=>(0,m.jsx)(f,{...e},`${e.periodo}-${e.comoFiltro}-${e.rango}`)},_={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(o,{children:(0,m.jsx)(u,{titulo:`Parts`,children:(0,m.jsx)(d,{partes:[[`Flechas`,`Un período atrás o adelante.`,`Button ghost iconOnly`],[`Today`,`Vuelve a hoy; azul pleno cuando ya se ve hoy.`,`Button + SELECCIONADO`],[`Campo`,`La fecha o el período; abre el calendario con los días con contenido marcados.`,`DatePicker`],[`✕`,`Sólo como filtro con una fecha elegida: vuelve a All dates (Clear date; con rango, Clear dates).`,`button`],[`Texto del calendario`,`Sólo con rango: Pick a day, or two days for a range / Now pick the end date.`,`p · ink-muted`]]})})})},v=new Date(Date.now()-864e5),y=new Date(Date.now()-6048e5),b={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(o,{children:(0,m.jsx)(u,{titulo:`States`,children:(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{rotulo:`Today (selected)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1})}),(0,m.jsx)(s,{rotulo:`Another day`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1,inicial:v})}),(0,m.jsx)(s,{rotulo:`Week`,children:(0,m.jsx)(f,{periodo:`week`,comoFiltro:!1})}),(0,m.jsx)(s,{rotulo:`Month`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!1})}),(0,m.jsx)(s,{rotulo:`Filter: all dates (empty)`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!0})}),(0,m.jsx)(s,{rotulo:`Filter: month chosen`,children:(0,m.jsx)(f,{periodo:`month`,comoFiltro:!0,inicial:new Date})}),(0,m.jsx)(s,{rotulo:`Filter with range: all dates (Notifications)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!0,rango:!0,label:`Filter notifications by date`})}),(0,m.jsx)(s,{rotulo:`Filter with range: today (Notifications)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!0,rango:!0,inicial:new Date,label:`Filter notifications by date`})}),(0,m.jsx)(s,{rotulo:`Filter with range: range chosen (Notifications)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!0,rango:!0,inicial:y,finInicial:v,label:`Filter notifications by date`})})]})})})},x={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(l,{piezas:[{nombre:`Today`,selector:`button:nth-of-type(2)`,children:(0,m.jsx)(f,{periodo:`day`,comoFiltro:!1})}]})},S=[`Playground`,`Parts`,`States`,`Specs`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{\n  render: a => <Vivo key={`${a.periodo}-${a.comoFiltro}-${a.rango}`} {...a} />\n}",...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Flechas', 'Un período atrás o adelante.', 'Button ghost iconOnly'], ['Today', 'Vuelve a hoy; azul pleno cuando ya se ve hoy.', 'Button + SELECCIONADO'], ['Campo', 'La fecha o el período; abre el calendario con los días con contenido marcados.', 'DatePicker'], ['✕', 'Sólo como filtro con una fecha elegida: vuelve a All dates (Clear date; con rango, Clear dates).', 'button'], ['Texto del calendario', 'Sólo con rango: Pick a day, or two days for a range / Now pick the end date.', 'p · ink-muted']]} />
      </Bloque>
    </Lienzo>
}`,..._.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
          <ConRotulo rotulo="Filter with range: all dates (Notifications)"><Vivo periodo="day" comoFiltro rango label="Filter notifications by date" /></ConRotulo>
          <ConRotulo rotulo="Filter with range: today (Notifications)"><Vivo periodo="day" comoFiltro rango inicial={new Date()} label="Filter notifications by date" /></ConRotulo>
          <ConRotulo rotulo="Filter with range: range chosen (Notifications)"><Vivo periodo="day" comoFiltro rango inicial={HACE_SEMANA} finInicial={AYER} label="Filter notifications by date" /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}})))()}C();export{_ as Parts,g as Playground,x as Specs,b as States,S as __namedExportsOrder,h as default};