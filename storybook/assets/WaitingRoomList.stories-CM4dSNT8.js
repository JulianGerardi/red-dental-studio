import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{g as n,h as r,r as i,t as a}from"./dropdown-menu-DIHO2sSu.js";import{d as o,n as s,t as c}from"./tareas-CSjXJoFH.js";import{a as l,r as u}from"./button-BXS9HYAH.js";import{A as d,N as f}from"./estilos-D4hKnHGv.js";import{g as p,l as m,t as h,x as g}from"./dashboard-data-CIAOJNHL.js";import{f as _,i as v,n as y,o as b,t as x,u as S}from"./kit-BQI-nggt.js";import{i as C,r as w}from"./play-Dr1R_I1D.js";import{n as T,t as E}from"./sede-Dy-tlqDo.js";import{n as D,r as O,t as k}from"./AppointmentStatusDialogs-CEICHxR1.js";import{n as A,t as j}from"./WaitingRoomList-BBSRDMCL.js";var M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),l(),_(),w(),T(),f(),O(),g(),o(),A(),M=t(),N={title:`Modules/Dashboard/Waiting room and task menu`,parameters:{layout:`padded`,docs:{jira:[`CON-4178`,`CON-1827`,`CON-1828`,`CON-2641`,`CON-2643`],description:{component:["**Waiting room** del Dashboard, alineada con Appointments: las visitas agrupadas por etapa (*Checked in*, *On hold*, *Ready to check out*) con el rótulo de cada una y su contador (`· n`), los minutos de espera en una pill y *Check out* en la última etapa. Vacía de verdad o vaciada por el filtro, con su `EmptyState` (CON-4178).",``,"**El ⋮ de una tarea** (`MenuTarea` / `ItemsTarea`): *Edit* primero o, en Lab order, Prescription y Referral fuera de Pending, *View* (la ficha de sólo lectura) y las acciones de su estado en los bloques de toda botonera (README, 2026-12-01), iguales en el Dashboard, el Patient Dashboard y Clinical Mode; funciona siempre, sin encuentro abierto. Un estado final no tiene menú. **Sin permiso de update** en la Location (CON-4218, CON-4131), las acciones del estado quedan grises con el motivo del backend y *Edit* sigue, porque abre la ficha de sólo lectura: ver *Task menu · without permission* y *Patterns / Permissions*.",``,`**Cancel** y **No-show** de un turno (CON-1827, CON-1828): Cancel pide el motivo; No show sólo en Booked y no libera el lugar.`,``,`**Probalo:** en *Playground* cambiá cuántas filas se ven antes de *Show N more* y la hora del día.`].join(`
`)}}},args:{limit:4,ahora:`11:30`},argTypes:{limit:{control:{type:`number`,min:1,max:12},description:`Filas antes de Show N more.`},ahora:{control:`text`,description:`Hora del día (HH:MM) para contar los minutos de espera.`}}},P=Object.values(h).find(e=>e.waiting.length>0)?.waiting??[],F=()=>{},I=m.find(e=>e.kind===`Lab orders`)??m[0],L={render:({limit:e,ahora:t})=>(0,M.jsx)(`div`,{className:`${d} w-[420px] p-4`,children:(0,M.jsx)(j,{pacientes:P,ahora:t||null,limit:e,onAccion:F})})},R={parameters:{controls:{disable:!0}},render:()=>(0,M.jsxs)(v,{children:[(0,M.jsx)(x,{titulo:`Parts`,children:(0,M.jsx)(S,{partes:[[`Rótulo de etapa`,`Checked in · 3: el nombre y el contador azul.`,`ListGroup · Globo`],[`Fila`,`Hora, paciente (abre la ficha rápida), provider y sala; la espera en una pill.`,`DashboardRows`],[`Check out`,`El botón, sólo en Ready to check out. En el ⋮ de una visita On hold, en gris con su motivo.`,`Button success`],[`⋮ de tarea`,`Edit o View │ las acciones del estado │ Reject · Cancel en rojo │ Delete.`,`MenuTarea · ItemsTarea`]]})}),(0,M.jsx)(x,{titulo:`Task menu`,children:(0,M.jsxs)(b,{children:[(0,M.jsx)(y,{rotulo:`⋮ (${I.kind} · ${I.state})`,children:(0,M.jsx)(s,{task:I,onAccion:F})}),(0,M.jsx)(y,{rotulo:`Items inside another menu`,children:(0,M.jsxs)(a,{children:[(0,M.jsx)(r,{asChild:!0,children:(0,M.jsx)(u,{variant:`secondary`,size:`sm`,children:`Options`})}),(0,M.jsx)(i,{children:(0,M.jsx)(c,{task:I,onAccion:F})})]})})]})})]})},z={parameters:{controls:{disable:!0}},render:()=>(0,M.jsx)(v,{children:(0,M.jsx)(x,{titulo:`States`,children:(0,M.jsxs)(b,{children:[(0,M.jsx)(y,{rotulo:`Another day (no wait time)`,children:(0,M.jsx)(`div`,{className:`${d} w-[380px] p-4`,children:(0,M.jsx)(j,{pacientes:P.slice(0,3),ahora:null,onAccion:F})})}),(0,M.jsx)(y,{rotulo:`Selected row`,children:(0,M.jsx)(`div`,{className:`${d} w-[380px] p-4`,children:(0,M.jsx)(j,{pacientes:P.slice(0,3),ahora:`11:30`,seleccionada:P[0]?`wait-${p(P[0])}`:void 0,onAccion:F})})})]})})})},B={name:`Task menu · without permission`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:320}}},render:()=>(0,M.jsx)(E,{sede:`Riverside Care`,children:(0,M.jsx)(`div`,{className:`flex justify-end pr-2`,style:{height:260},children:(0,M.jsx)(s,{task:I,onAccion:F})})}),play:C(/^Actions for Lab order/)},V={name:`Cancel appointment`,parameters:{controls:{disable:!0}},render:()=>(0,M.jsx)(k,{nombre:`Noah James`,onConfirm:F,onCancel:F})},H={name:`No show`,parameters:{controls:{disable:!0}},render:()=>(0,M.jsx)(D,{nombre:`Noah James`,hora:`10:00`,onConfirm:F,onCancel:F})},U=[`Playground`,`Parts`,`States`,`TaskMenuWithoutPermission`,`CancelDialog`,`NoShow`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: ({
    limit,
    ahora
  }) => <div className={\`\${TARJETA_PANEL} w-[420px] p-4\`}><WaitingRoomList pacientes={espera} ahora={ahora || null} limit={limit} onAccion={nada} /></div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Rótulo de etapa', 'Checked in · 3: el nombre y el contador azul.', 'ListGroup · Globo'], ['Fila', 'Hora, paciente (abre la ficha rápida), provider y sala; la espera en una pill.', 'DashboardRows'], ['Check out', 'El botón, sólo en Ready to check out. En el ⋮ de una visita On hold, en gris con su motivo.', 'Button success'], ['⋮ de tarea', 'Edit o View │ las acciones del estado │ Reject · Cancel en rojo │ Delete.', 'MenuTarea · ItemsTarea']]} />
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Task menu · without permission',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: false,
        iframeHeight: 320
      }
    }
  },
  render: () => <EnSede sede="Riverside Care">
      <div className="flex justify-end pr-2" style={{
      height: 260
    }}><MenuTarea task={tarea} onAccion={nada} /></div>
    </EnSede>,
  play: pulsar(/^Actions for Lab order/)
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Cancel appointment',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <CancelAppointmentDialog nombre="Noah James" onConfirm={nada} onCancel={nada} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'No show',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <NoShowDialog nombre="Noah James" hora="10:00" onConfirm={nada} onCancel={nada} />
}`,...H.parameters?.docs?.source}}}})))()}W();export{V as CancelDialog,H as NoShow,R as Parts,L as Playground,z as States,B as TaskMenuWithoutPermission,U as __namedExportsOrder,N as default};