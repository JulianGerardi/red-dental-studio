import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./toaster-COIsJnXy.js";import{i,n as a}from"./accionesCondicion-BsTV3Apr.js";import{d as o,f as s,i as c,l,t as u}from"./kit-BQI-nggt.js";import{n as d,r as f}from"./play-Dr1R_I1D.js";import{n as p,t as m}from"./FindingActionsMenu-B53m2Db1.js";function h({status:e,conCompletado:t,sinEncuentro:n}){return(0,g.jsx)(`div`,{className:`flex h-[440px] w-64 justify-end`,children:(0,g.jsx)(m,{finding:{...y,status:e},conCompletado:t,bloqueo:n?`Start an encounter to change this finding.`:void 0,onEdit:()=>r.info(`Opens Edit Finding.`),onAction:e=>r.info(`Asks to confirm: ${e}.`)})})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),s(),f(),i(),p(),g=t(),{userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={id:`F-1`,area:`Tooth 3`,condition:`chronic enamel dental caries`,descriptor:`Deep`,date:`May 14, 2026`,status:`Active`,tooth:3,provider:`Elena Martinez`,surfaces:[`O`],notes:``,linked:[],diagnoses:[]},b=[`Active`,`Monitoring`,`In treatment`,`Treated`,`Externally treated`,`No treatment needed`,`Patient declined`,`Clinic declined`,`Discarded`],x=async e=>{await _.click(await v(e.canvasElement).findByRole(`button`,{name:/Actions for Tooth 3/}))},S={title:`Modules/Clinical/Dental/FindingActionsMenu`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:480},description:{component:["El ⋮ de cada finding, en el panel de **Findings** de los exámenes (`ExamLayout`). Es el mismo menú de una condición en la Problem List: los dos salen de `accionesCondicion` (`clinical/accionesCondicion.ts`) y se dibujan con `RowActionsItems` (Components / Overlays / RowActionsMenu).",``,`**Botonera de Finding** (README, *botoneras por entidad y estado*, 2026-12-01): *Edit* │ *Reactivate* · *Monitor* · *Refer* · *Clinic declined* │ *Treated* · *Treated externally* · *No treatment needed* · *Patient declined* · *Discard* │ *Delete*. Los resultados que cierran la condición van en su propio bloque; en rojo, *Discard* y *Delete*. Sin *View*, *Start treatment* (In treatment lo pone el sistema) ni "Mark as".`,``,`**Por estado:** las acciones sólo en una condición abierta (Active, In treatment, Monitoring, Referred, Clinic declined), sin la que lleva al estado en que ya está. *Reactivate* en Monitoring, Patient declined y No treatment needed. *Discard* en Active, In treatment y Monitoring; en Discarded queda sólo *Edit*. *Delete* en todos menos In treatment, Treated, Externally treated y Discarded. *Treated* queda gris con tooltip si no hay un procedimiento vinculado Completed.`,``,`**Probalo:** en *Playground* cambiá el estado, si tiene un procedimiento Completed y si hay encuentro desde *Controls*, y abrí el menú.`].join(`
`)}}},args:{status:`Active`,conCompletado:!0,sinEncuentro:!1},argTypes:{status:{control:`select`,options:b,description:`El estado del finding: decide qué acciones aparecen.`},conCompletado:{name:`Completed procedure`,control:`boolean`,description:`Sin un procedimiento vinculado Completed, *Treated* queda gris con su motivo.`},sinEncuentro:{name:`Without encounter`,control:`boolean`,description:`Sin encuentro en curso: el motivo arriba y todo apagado menos Edit.`}}},C={render:e=>(0,g.jsx)(h,{...e})},w={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,g.jsx)(c,{children:(0,g.jsx)(u,{titulo:`What each part is`,children:(0,g.jsxs)(l,{encabezado:[`Part`,`What it does`],minimo:600,arriba:!0,children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Trigger`}),(0,g.jsx)(`td`,{children:`Los tres puntos en la esquina de la card del finding; su nombre accesible es "Actions for" y el área (Tooth 3, Soft Palate).`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Acceso`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(`em`,{children:`Edit`}),`, siempre primero y habilitado: abre Edit Finding.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Avanzar`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(`em`,{children:`Reactivate`}),`, `,(0,g.jsx)(`em`,{children:`Monitor`}),`, `,(0,g.jsx)(`em`,{children:`Refer`}),`, `,(0,g.jsx)(`em`,{children:`Clinic declined`}),`: cambios reversibles. Cada uno pide confirmación.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Resultados`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(`em`,{children:`Treated`}),`, `,(0,g.jsx)(`em`,{children:`Treated externally`}),`, `,(0,g.jsx)(`em`,{children:`No treatment needed`}),`, `,(0,g.jsx)(`em`,{children:`Patient declined`}),`: cierran la condición. Bloque propio, en color normal.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Borrar`}),(0,g.jsxs)(`td`,{children:[(0,g.jsx)(`em`,{children:`Delete`}),`, al final y en rojo. Se deshace desde el aviso.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Without encounter`}),(0,g.jsx)(`td`,{children:"El motivo arriba de los ítems y todo apagado menos Edit (`bloqueo`)."})]})]})})})},T={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,g.jsx)(c,{children:(0,g.jsx)(u,{titulo:`States`,nota:`Cada uno abierto en su story.`,children:(0,g.jsxs)(l,{encabezado:[`State`,`Menu`,`Story`],minimo:640,children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Active`}),(0,g.jsx)(`td`,{children:`Edit │ Monitor · Refer · Clinic declined │ los cuatro resultados │ Delete.`}),(0,g.jsx)(`td`,{children:`Open`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Monitoring`}),(0,g.jsx)(`td`,{children:`Reactivate en lugar de Monitor.`}),(0,g.jsx)(`td`,{children:`Monitoring`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`In treatment`}),(0,g.jsx)(`td`,{children:`Sin Delete: la condición tiene un caso aceptado.`}),(0,g.jsx)(`td`,{children:`In Treatment`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Treated blocked`}),(0,g.jsx)(`td`,{children:`Treated gris; el tooltip dice que falta un procedimiento Completed.`}),(0,g.jsx)(`td`,{children:`Treated Blocked`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Closed`}),(0,g.jsx)(`td`,{children:`Treated o Externally treated: sólo Edit.`}),(0,g.jsx)(`td`,{children:`Closed`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Without encounter`}),(0,g.jsx)(`td`,{children:`El motivo arriba; todo disabled menos Edit.`}),(0,g.jsx)(`td`,{children:`Disabled Without Encounter`})]})]})})})},E={render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await d(/Patient declined/)(e)}},D={args:{status:`Monitoring`},render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await d(/Reactivate/)(e)}},O={name:`In treatment`,args:{status:`In treatment`},render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await d(/Treated externally/)(e)}},k={name:`Treated blocked`,args:{conCompletado:!1},render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await _.hover(await v(document.body).findByRole(`menuitem`,{name:/^Treated$/})),await d(new RegExp(a.slice(0,30)))(e)}},A={args:{status:`Treated`},render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await d(/^Edit$/)(e)}},j={name:`Disabled without encounter`,args:{sinEncuentro:!0},render:e=>(0,g.jsx)(h,{...e}),play:async e=>{await x(e),await d(/Start an encounter/)(e)}},M={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,g.jsx)(c,{children:(0,g.jsx)(u,{titulo:`Layout`,children:(0,g.jsxs)(l,{encabezado:[`Item`,`Value`],minimo:560,children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Trigger`}),(0,g.jsxs)(`td`,{children:[`28px, ícono de 14px, `,(0,g.jsx)(o,{nombre:`ink-muted`}),`; fondo `,(0,g.jsx)(o,{nombre:`surface-muted`}),` al pasar el mouse.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Menu`}),(0,g.jsx)(`td`,{children:`El de RowActionsMenu, alineado al borde derecho del trigger. Ítems con ícono de 16px.`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Blocks`}),(0,g.jsx)(`td`,{children:`Acceso │ Avanzar │ Resultados │ Borrar, cada uno tras una línea; un bloque vacío no se dibuja.`})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Destructive`}),(0,g.jsxs)(`td`,{children:[`Sólo Delete, en `,(0,g.jsx)(o,{nombre:`destructive`}),`; al pasar el mouse, fondo `,(0,g.jsx)(o,{nombre:`dash-bad-bg`}),`.`]})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`font-semibold`,children:`Blocked`}),(0,g.jsxs)(`td`,{children:[`Texto `,(0,g.jsx)(o,{nombre:`ink-faint`})," y tooltip con el motivo (`ItemBloqueado`)."]})]})]})})})},N=[`Playground`,`Parts`,`States`,`Open`,`Monitoring`,`InTreatment`,`TreatedBlocked`,`Closed`,`DisabledWithoutEncounter`,`Specs`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: a => <Menu {...a} />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="What each part is">
        <Tabla encabezado={['Part', 'What it does']} minimo={600} arriba>
          <tr><td className="font-semibold">Trigger</td><td>Los tres puntos en la esquina de la card del finding; su nombre accesible es "Actions for" y el área (Tooth 3, Soft Palate).</td></tr>
          <tr><td className="font-semibold">Acceso</td><td><em>Edit</em>, siempre primero y habilitado: abre Edit Finding.</td></tr>
          <tr><td className="font-semibold">Avanzar</td><td><em>Reactivate</em>, <em>Monitor</em>, <em>Refer</em>, <em>Clinic declined</em>: cambios reversibles. Cada uno pide confirmación.</td></tr>
          <tr><td className="font-semibold">Resultados</td><td><em>Treated</em>, <em>Treated externally</em>, <em>No treatment needed</em>, <em>Patient declined</em>: cierran la condición. Bloque propio, en color normal.</td></tr>
          <tr><td className="font-semibold">Borrar</td><td><em>Delete</em>, al final y en rojo. Se deshace desde el aviso.</td></tr>
          <tr><td className="font-semibold">Without encounter</td><td>El motivo arriba de los ítems y todo apagado menos Edit (\`bloqueo\`).</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="States" nota="Cada uno abierto en su story.">
        <Tabla encabezado={['State', 'Menu', 'Story']} minimo={640}>
          <tr><td className="font-semibold">Active</td><td>Edit │ Monitor · Refer · Clinic declined │ los cuatro resultados │ Delete.</td><td>Open</td></tr>
          <tr><td className="font-semibold">Monitoring</td><td>Reactivate en lugar de Monitor.</td><td>Monitoring</td></tr>
          <tr><td className="font-semibold">In treatment</td><td>Sin Delete: la condición tiene un caso aceptado.</td><td>In Treatment</td></tr>
          <tr><td className="font-semibold">Treated blocked</td><td>Treated gris; el tooltip dice que falta un procedimiento Completed.</td><td>Treated Blocked</td></tr>
          <tr><td className="font-semibold">Closed</td><td>Treated o Externally treated: sólo Edit.</td><td>Closed</td></tr>
          <tr><td className="font-semibold">Without encounter</td><td>El motivo arriba; todo disabled menos Edit.</td><td>Disabled Without Encounter</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await esperar(/Patient declined/)(c);
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'Monitoring'
  },
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await esperar(/Reactivate/)(c);
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'In treatment',
  args: {
    status: 'In treatment'
  },
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await esperar(/Treated externally/)(c);
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Treated blocked',
  args: {
    conCompletado: false
  },
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await userEvent.hover(await within(document.body).findByRole('menuitem', {
      name: /^Treated$/
    }));
    await esperar(new RegExp(SIN_COMPLETADO.slice(0, 30)))(c);
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'Treated'
  },
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await esperar(/^Edit$/)(c);
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Disabled without encounter',
  args: {
    sinEncuentro: true
  },
  render: a => <Menu {...a} />,
  play: async c => {
    await abrir(c);
    await esperar(/Start an encounter/)(c);
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Layout">
        <Tabla encabezado={['Item', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Trigger</td><td>28px, ícono de 14px, <Token nombre="ink-muted" />; fondo <Token nombre="surface-muted" /> al pasar el mouse.</td></tr>
          <tr><td className="font-semibold">Menu</td><td>El de RowActionsMenu, alineado al borde derecho del trigger. Ítems con ícono de 16px.</td></tr>
          <tr><td className="font-semibold">Blocks</td><td>Acceso │ Avanzar │ Resultados │ Borrar, cada uno tras una línea; un bloque vacío no se dibuja.</td></tr>
          <tr><td className="font-semibold">Destructive</td><td>Sólo Delete, en <Token nombre="destructive" />; al pasar el mouse, fondo <Token nombre="dash-bad-bg" />.</td></tr>
          <tr><td className="font-semibold">Blocked</td><td>Texto <Token nombre="ink-faint" /> y tooltip con el motivo (\`ItemBloqueado\`).</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...M.parameters?.docs?.source}}}})))()}P();export{A as Closed,j as DisabledWithoutEncounter,O as InTreatment,D as Monitoring,E as Open,w as Parts,C as Playground,M as Specs,T as States,k as TreatedBlocked,N as __namedExportsOrder,S as default};