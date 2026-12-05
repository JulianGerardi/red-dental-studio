import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{g as n,h as r,r as i,t as a}from"./dropdown-menu-BtOKT77R.js";import{a as o,r as s}from"./button-CTFqj8Pa.js";import{n as c,o as l,t as u}from"./tareas-juragda9.js";import{D as d,k as f}from"./estilos-C9UKuI3a.js";import{h as p,l as m,t as h,y as g}from"./dashboard-data-CptTwTdG.js";import{f as _,i as v,n as y,o as b,t as x,u as S}from"./kit-BQI-nggt.js";import{n as C,r as w,t as T}from"./AppointmentStatusDialogs-CnRIeKVK.js";import{n as E,t as D}from"./WaitingRoomList-dMcPvkge.js";var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),o(),_(),f(),w(),g(),l(),E(),O=t(),k={title:`Modules/Dashboard/Waiting room and task menu`,parameters:{layout:`padded`,docs:{jira:[`CON-4178`,`CON-1827`,`CON-1828`,`CON-2641`,`CON-2643`],description:{component:["**Waiting room** del Dashboard, alineada con Appointments: las visitas agrupadas por etapa (*Checked in*, *On hold*, *Ready to check out*) con el rótulo de cada una y su contador (`· n`), los minutos de espera en una pill y *Check out* en la última etapa. Vacía de verdad o vaciada por el filtro, con su `EmptyState` (CON-4178).",``,"**El ⋮ de una tarea** (`MenuTarea` / `ItemsTarea`): *Edit* primero (fuera de Pending abre la ficha de sólo lectura) y las acciones de su estado en los bloques de toda botonera (README, 2026-12-01), iguales en el Dashboard, el Patient Dashboard y Clinical Mode; funciona siempre, sin encuentro abierto. Un estado final no tiene menú.",``,`**Cancel** y **No-show** de un turno (CON-1827, CON-1828): Cancel pide el motivo; No show sólo en Booked y no libera el lugar.`,``,`**Probalo:** en *Playground* cambiá cuántas filas se ven antes de *Show N more* y la hora del día.`].join(`
`)}}},args:{limit:4,ahora:`11:30`},argTypes:{limit:{control:{type:`number`,min:1,max:12},description:`Filas antes de Show N more.`},ahora:{control:`text`,description:`Hora del día (HH:MM) para contar los minutos de espera.`}}},A=Object.values(h).find(e=>e.waiting.length>0)?.waiting??[],j=()=>{},M=m.find(e=>e.kind===`Lab orders`)??m[0],N={render:({limit:e,ahora:t})=>(0,O.jsx)(`div`,{className:`${d} w-[420px] p-4`,children:(0,O.jsx)(D,{pacientes:A,ahora:t||null,limit:e,onAccion:j})})},P={parameters:{controls:{disable:!0}},render:()=>(0,O.jsxs)(v,{children:[(0,O.jsx)(x,{titulo:`Parts`,children:(0,O.jsx)(S,{partes:[[`Rótulo de etapa`,`Checked in · 3: el nombre y el contador azul.`,`ListGroup · Globo`],[`Fila`,`Hora, paciente (abre la ficha rápida), provider y sala; la espera en una pill.`,`DashboardRows`],[`Check out`,`Sólo en Ready to check out.`,`Button success`],[`⋮ de tarea`,`Edit │ las acciones del estado │ Reject · Cancel en rojo │ Delete.`,`MenuTarea · ItemsTarea`]]})}),(0,O.jsx)(x,{titulo:`Task menu`,children:(0,O.jsxs)(b,{children:[(0,O.jsx)(y,{rotulo:`⋮ (${M.kind} · ${M.state})`,children:(0,O.jsx)(c,{task:M,onAccion:j})}),(0,O.jsx)(y,{rotulo:`Items inside another menu`,children:(0,O.jsxs)(a,{children:[(0,O.jsx)(r,{asChild:!0,children:(0,O.jsx)(s,{variant:`secondary`,size:`sm`,children:`Options`})}),(0,O.jsx)(i,{children:(0,O.jsx)(u,{task:M,onAccion:j})})]})})]})})]})},F={parameters:{controls:{disable:!0}},render:()=>(0,O.jsx)(v,{children:(0,O.jsx)(x,{titulo:`States`,children:(0,O.jsxs)(b,{children:[(0,O.jsx)(y,{rotulo:`Another day (no wait time)`,children:(0,O.jsx)(`div`,{className:`${d} w-[380px] p-4`,children:(0,O.jsx)(D,{pacientes:A.slice(0,3),ahora:null,onAccion:j})})}),(0,O.jsx)(y,{rotulo:`Selected row`,children:(0,O.jsx)(`div`,{className:`${d} w-[380px] p-4`,children:(0,O.jsx)(D,{pacientes:A.slice(0,3),ahora:`11:30`,seleccionada:A[0]?`wait-${p(A[0])}`:void 0,onAccion:j})})})]})})})},I={name:`Cancel appointment`,parameters:{controls:{disable:!0}},render:()=>(0,O.jsx)(T,{nombre:`Noah James`,onConfirm:j,onCancel:j})},L={name:`No show`,parameters:{controls:{disable:!0}},render:()=>(0,O.jsx)(C,{nombre:`Noah James`,hora:`10:00`,onConfirm:j,onCancel:j})},R=[`Playground`,`Parts`,`States`,`CancelDialog`,`NoShow`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: ({
    limit,
    ahora
  }) => <div className={\`\${TARJETA_PANEL} w-[420px] p-4\`}><WaitingRoomList pacientes={espera} ahora={ahora || null} limit={limit} onAccion={nada} /></div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Rótulo de etapa', 'Checked in · 3: el nombre y el contador azul.', 'ListGroup · Globo'], ['Fila', 'Hora, paciente (abre la ficha rápida), provider y sala; la espera en una pill.', 'DashboardRows'], ['Check out', 'Sólo en Ready to check out.', 'Button success'], ['⋮ de tarea', 'Edit │ las acciones del estado │ Reject · Cancel en rojo │ Delete.', 'MenuTarea · ItemsTarea']]} />
      </Bloque>
      <Bloque titulo="Task menu">
        <Muestras>
          <ConRotulo rotulo={\`⋮ (\${tarea.kind} · \${tarea.state})\`}><MenuTarea task={tarea} onAccion={nada} /></ConRotulo>
          <ConRotulo rotulo="Items inside another menu">
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="secondary" size="sm">Options</Button></DropdownMenuTrigger><DropdownMenuContent><ItemsTarea task={tarea} onAccion={nada} /></DropdownMenuContent></DropdownMenu>
          </ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Another day (no wait time)"><div className={\`\${TARJETA_PANEL} w-[380px] p-4\`}><WaitingRoomList pacientes={espera.slice(0, 3)} ahora={null} onAccion={nada} /></div></ConRotulo>
          <ConRotulo rotulo="Selected row"><div className={\`\${TARJETA_PANEL} w-[380px] p-4\`}><WaitingRoomList pacientes={espera.slice(0, 3)} ahora="11:30" seleccionada={espera[0] ? \`wait-\${claveTurno(espera[0])}\` : undefined} onAccion={nada} /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Cancel appointment',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <CancelAppointmentDialog nombre="Noah James" onConfirm={nada} onCancel={nada} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'No show',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <NoShowDialog nombre="Noah James" hora="10:00" onConfirm={nada} onCancel={nada} />
}`,...L.parameters?.docs?.source}}}})))()}z();export{I as CancelDialog,L as NoShow,P as Parts,N as Playground,F as States,R as __namedExportsOrder,k as default};