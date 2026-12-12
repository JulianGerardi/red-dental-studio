import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,n as r,r as i,t as a}from"./toaster-COIsJnXy.js";import{a as o,r as s}from"./button-Dm2Jw_A-.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o(),c=t(),l={title:`Components/Messaging/Toast`,component:r,parameters:{docs:{description:{component:"El aviso que confirma o rechaza cada acción, abajo a la izquierda. Se dispara con `aviso.ok / error / warn / info` (el `<Toaster />` ya está montado en la app y en el preview). **Probalo** en *Playground*: tipo, título, mensaje y acción. Con título, el mensaje explica la regla que frenó la acción (*Procedure cannot be updated*)."}}}},u={args:{type:`ok`,title:``,message:`Consent template updated.`,withAction:!1,actionLabel:`Undo`},argTypes:{type:{control:`inline-radio`,options:[`ok`,`error`,`warn`,`info`],description:`ok: salió bien · error: no se pudo · warn: salió, pero ojo · info: dato.`},title:{control:`text`,description:`Opcional. Con título, el mensaje explica la regla que frenó la acción y la acción baja debajo del texto.`},message:{control:`text`,description:`Qué pasó, en pasado y en una línea.`},withAction:{control:`boolean`,description:`Un botón para deshacer o para ir a ver el resultado.`},actionLabel:{control:`text`}},render:({type:e,title:t,message:n,withAction:r,actionLabel:a})=>(0,c.jsx)(s,{onClick:()=>i[e](t?{titulo:t,texto:n}:n,r?{label:a,onClick:()=>i.info(`${a} clicked.`)}:void 0),children:`Show toast`})},d={render:()=>(0,c.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.ok(`Consent template updated.`),children:`ok`}),(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.error(`Could not save the appointment.`),children:`error`}),(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.warn(`This patient has an open balance.`),children:`warn`}),(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.info(`Rich text formatting is not available.`),children:`info`}),(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.ok(`Appointment moved.`,{label:`Go to Mar 13`,onClick:()=>{}}),children:`with action`}),(0,c.jsx)(s,{variant:`secondary`,onClick:()=>i.error({titulo:`Procedure cannot be updated`,texto:`The treatment case must be Accepted and its treatment plan must be Accepted or In Progress.`},{label:`View case`,onClick:()=>{}}),children:`with title and action`})]})},f={render:()=>(0,c.jsxs)(`div`,{className:`flex w-[380px] flex-col gap-2`,children:[(0,c.jsx)(a,{tipo:`ok`,mensaje:`Consent template updated.`}),(0,c.jsx)(a,{tipo:`error`,mensaje:`Could not save the appointment.`}),(0,c.jsx)(a,{tipo:`warn`,mensaje:`This patient has an open balance.`,accion:{label:`View`,onClick:()=>{}}}),(0,c.jsx)(a,{tipo:`info`,mensaje:{titulo:`Procedure cannot be updated`,texto:`The treatment case must be Accepted.`}})]})},p=[`Playground`,`Tipos`,`Tarjeta`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'ok',
    title: '',
    message: 'Consent template updated.',
    withAction: false,
    actionLabel: 'Undo'
  },
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['ok', 'error', 'warn', 'info'],
      description: 'ok: salió bien · error: no se pudo · warn: salió, pero ojo · info: dato.'
    },
    title: {
      control: 'text',
      description: 'Opcional. Con título, el mensaje explica la regla que frenó la acción y la acción baja debajo del texto.'
    },
    message: {
      control: 'text',
      description: 'Qué pasó, en pasado y en una línea.'
    },
    withAction: {
      control: 'boolean',
      description: 'Un botón para deshacer o para ir a ver el resultado.'
    },
    actionLabel: {
      control: 'text'
    }
  },
  render: ({
    type,
    title,
    message,
    withAction,
    actionLabel
  }) => <Button onClick={() => aviso[type](title ? {
    titulo: title,
    texto: message
  } : message, withAction ? {
    label: actionLabel,
    onClick: () => aviso.info(\`\${actionLabel} clicked.\`)
  } : undefined)}>Show toast</Button>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2">
      <Button variant="secondary" onClick={() => aviso.ok('Consent template updated.')}>ok</Button>
      <Button variant="secondary" onClick={() => aviso.error('Could not save the appointment.')}>error</Button>
      <Button variant="secondary" onClick={() => aviso.warn('This patient has an open balance.')}>warn</Button>
      <Button variant="secondary" onClick={() => aviso.info('Rich text formatting is not available.')}>info</Button>
      <Button variant="secondary" onClick={() => aviso.ok('Appointment moved.', {
      label: 'Go to Mar 13',
      onClick: () => {}
    })}>with action</Button>
      <Button variant="secondary" onClick={() => aviso.error({
      titulo: 'Procedure cannot be updated',
      texto: 'The treatment case must be Accepted and its treatment plan must be Accepted or In Progress.'
    }, {
      label: 'View case',
      onClick: () => {}
    })}>with title and action</Button>
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-[380px] flex-col gap-2">
      <TarjetaAviso tipo="ok" mensaje="Consent template updated." />
      <TarjetaAviso tipo="error" mensaje="Could not save the appointment." />
      <TarjetaAviso tipo="warn" mensaje="This patient has an open balance." accion={{
      label: 'View',
      onClick: () => {}
    }} />
      <TarjetaAviso tipo="info" mensaje={{
      titulo: 'Procedure cannot be updated',
      texto: 'The treatment case must be Accepted.'
    }} />
    </div>
}`,...f.parameters?.docs?.source}}}})))()}m();export{u as Playground,f as Tarjeta,d as Tipos,p as __namedExportsOrder,l as default};