import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{At as r,Ct as i,Dt as a,Et as ee,Ft as o,It as s,Nt as c,Ot as te,Pt as l,St as u,Tt as d,_t as f,bt as ne,kt as re,vt as ie,wt as ae,xt as oe,yt as p}from"./data-table-CmQcadLL.js";import{E as m,S as h,b as se,d as g,f as _}from"./tareas-B09_uKFP.js";import{a as v,n as y,o as b,r as x,s as ce,t as le}from"./FichaClinica-F_Z3GjHM.js";import{f as S,p as C}from"./documentoTarea-DdZC1MNH.js";import{f as w,i as T,n as E,o as D,s as O,t as k,u as A}from"./kit-BQI-nggt.js";import{n as j,t as M}from"./sede-Dy-tlqDo.js";function N({inicial:e=[],disabled:t=!1}){let[n,r]=(0,I.useState)(e);return(0,L.jsx)(le,{value:n,onChange:r,disabled:t})}function P({intento:e=!1}){let[t,n]=(0,I.useState)([{id:1,tipo:`NPI`,numero:`1234567890`,vence:``}]);return(0,L.jsx)(re,{value:t,onChange:n,intento:e})}function F(){let[e,t]=(0,I.useState)([`19`]),[n,r]=(0,I.useState)(`19`),[i,a]=(0,I.useState)([`O`]);return(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,L.jsx)(c,{denticion:`Permanent`,marcados:e,actual:n,onToggle:e=>{t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),r(e)},className:`w-[420px]`}),(0,L.jsx)(o,{diente:n,value:i,onChange:a})]})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{I=t(),w(),j(),C(),ie(),ee(),ae(),ne(),ce(),r(),te(),u(),l(),s(),se(),L=n(),R={desktop:1180,tablet:768,phone:390},z={title:`Modules/Clinical/Lab order, Prescription and Referral`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:780},jira:[`CON-2212`,`CON-2214`,`CON-2215`,`CON-2218`,`CON-2321`,`CON-2323`,`CON-2354`,`CON-2584`,`CON-2641`,`CON-2643`,`CON-3904`],description:{component:["Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending Task (`MAQUINA` en `dashboard/tareas`).",``,`**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita: fuera de Pending, *View* (sólo lectura) y *Edit* apagado con su motivo. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.`,``,"**Documento:** cada registro abre su plantilla de `src/pdfs` completada con lo cargado; mientras no existe, el botón *PDF* se ve apagado con el motivo en un tooltip.",``,`**Permisos (CON-4218, CON-4131):** sin permiso de crear en la Location, *New* queda apagado con el motivo; el ⋮ de una fila pide los permisos al abrirse (spinner la primera vez) y las acciones que no se pueden quedan grises con su motivo, menos *Edit*, que abre la ficha de sólo lectura. En la ficha, el aviso *Update permission denied* (o *Access denied* en una nueva) arriba, *Save* apagado con el motivo y *Back* en vez de *Cancel*. La regla está en *Patterns / Permissions*; se ve en *Without permission* (Riverside Care).`,``,`**Probalo:** en *Playground* elegí la pestaña desde *Controls* (Lab orders, Prescriptions, Referrals), filtrá, abrí el ⋮ de una fila y entrá a una ficha; *New* abre una vacía.`].join(`
`)}}},args:{kind:`Lab orders`,width:`desktop`},argTypes:{kind:{control:`inline-radio`,options:[`Lab orders`,`Prescriptions`,`Referrals`],description:`Qué pestaña de Clinical Mode.`},width:{control:`inline-radio`,options:Object.keys(R),description:`Ancho del contenedor.`}}},B={render:({kind:e,width:t})=>(0,L.jsx)(`div`,{className:`max-w-full`,style:{width:R[t]},children:(0,L.jsx)(f,{kind:e},`${e}-${t}`)})},V=()=>{},H=(e,t)=>m(e).find(e=>e.state===t)??m(e)[0],U={name:`Lab order detail`,parameters:{controls:{disable:!0}},render:()=>(0,L.jsxs)(T,{className:`max-w-[1180px]`,children:[(0,L.jsx)(k,{titulo:`New lab order`,nota:`Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista.`,children:(0,L.jsx)(d,{registro:h(`Lab orders`),nuevo:!0,onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Pending: editable`,children:(0,L.jsx)(d,{registro:H(`Lab orders`,`Pending`),onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Delivered: read only`,nota:`El aviso dice por qué no se edita (CON-2218).`,children:(0,L.jsx)(d,{registro:H(`Lab orders`,`Delivered`),onVolver:V,onAccion:V})})]})},W={name:`Prescription detail`,parameters:{controls:{disable:!0}},render:()=>(0,L.jsxs)(T,{className:`max-w-[1180px]`,children:[(0,L.jsx)(k,{titulo:`New prescription`,children:(0,L.jsx)(i,{registro:h(`Prescriptions`),nuevo:!0,onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Pending: editable`,children:(0,L.jsx)(i,{registro:H(`Prescriptions`,`Pending`),onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Active: read only`,nota:`El documento se habilita en Active, Expired y Canceled (CON-2354).`,children:(0,L.jsx)(i,{registro:H(`Prescriptions`,`Active`),onVolver:V,onAccion:V})})]})},G={name:`Referral detail`,parameters:{controls:{disable:!0}},render:()=>(0,L.jsxs)(T,{className:`max-w-[1180px]`,children:[(0,L.jsx)(k,{titulo:`New referral`,children:(0,L.jsx)(p,{registro:h(`Referrals`),nuevo:!0,onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Pending: editable`,children:(0,L.jsx)(p,{registro:H(`Referrals`,`Pending`),onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Requested: read only`,nota:`Requested suma Complete y Reject en el ⋮ (CON-2323).`,children:(0,L.jsx)(p,{registro:H(`Referrals`,`Requested`),onVolver:V,onAccion:V})})]})},K={parameters:{controls:{disable:!0}},render:()=>{let e=H(`Lab orders`,`Pending`);return(0,L.jsxs)(T,{children:[(0,L.jsx)(k,{titulo:`Parts`,children:(0,L.jsx)(A,{partes:[[`Panel`,`Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.`,`RegistrosPanel`],[`Título de la ficha`,`Volver, título con el estado, quién y cuándo, el PDF y el ⋮.`,`EncabezadoFicha · BotonDocumento`],[`Avisos`,`Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.`,`AvisosFicha`],[`Procedimiento`,`Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.`,`ProcedimientoResumen · ProcedimientosVinculados`],[`Teeth & surface`,`Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).`,`ArcadaAnatomica · RuedaSuperficies`],[`Attachments`,`Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.`,`Adjuntos`],[`Credentials`,`Tipo, número y vencimiento del provider externo (New provider).`,`Credenciales`],[`Alta rápida`,`New laboratory y New provider, sin salir de la ficha.`,`NewLaboratoryDrawer · NewProviderDrawer`]]})}),(0,L.jsx)(k,{titulo:`Title actions`,children:(0,L.jsxs)(D,{children:[(0,L.jsx)(E,{rotulo:`PDF available`,children:(0,L.jsx)(x,{registro:{...e,pdf:!0},onAccion:V})}),(0,L.jsx)(E,{rotulo:`PDF not yet (tooltip with the reason)`,children:(0,L.jsx)(x,{registro:{...e,pdf:!1},onAccion:V})})]})}),(0,L.jsx)(k,{titulo:`Linked procedures`,children:(0,L.jsxs)(`div`,{className:`flex max-w-[520px] flex-col gap-3`,children:[(0,L.jsx)(v,{p:g[0]}),(0,L.jsx)(b,{items:_.slice(0,2),onRemove:V})]})}),(0,L.jsx)(k,{titulo:`Teeth & surface`,nota:`Tocá un diente para marcarlo y elegí sus superficies en la rueda.`,children:(0,L.jsx)(F,{})}),(0,L.jsx)(k,{titulo:`Attachments`,children:(0,L.jsx)(`div`,{className:`max-w-[520px]`,children:(0,L.jsx)(N,{inicial:[{nombre:`panoramic-2026-11.png`,bytes:482e3}]})})}),(0,L.jsx)(k,{titulo:`Credentials`,children:(0,L.jsx)(`div`,{className:`max-w-[640px]`,children:(0,L.jsx)(P,{})})})]})}},q={parameters:{controls:{disable:!0}},render:()=>(0,L.jsxs)(T,{children:[(0,L.jsx)(k,{titulo:`Notices`,children:(0,L.jsxs)(`div`,{className:`flex max-w-[640px] flex-col gap-3`,children:[(0,L.jsx)(E,{rotulo:`Read only (outside Pending)`,children:(0,L.jsx)(y,{editable:!1,nombre:`lab order`})}),(0,L.jsx)(E,{rotulo:`Uncompleted fields`,children:(0,L.jsx)(y,{editable:!0,nombre:`prescription`,incompleto:!0})}),(0,L.jsx)(E,{rotulo:`Other error`,children:(0,L.jsx)(y,{editable:!0,nombre:`referral`,error:`Date cannot be in the past.`})}),(0,L.jsx)(E,{rotulo:`Update permission denied`,children:(0,L.jsx)(y,{editable:!0,nombre:`referral`,sinPermiso:`You do not have permission to update this referral.`})}),(0,L.jsx)(E,{rotulo:`Access denied (new record)`,children:(0,L.jsx)(y,{editable:!0,nombre:`referral`,nuevo:!0,sinPermiso:`You don't have permission to create referrals.`})})]})}),(0,L.jsx)(k,{titulo:`Teeth & surface`,children:(0,L.jsxs)(D,{children:[(0,L.jsx)(E,{rotulo:`No tooth: wheel off`,children:(0,L.jsx)(o,{diente:null,value:[],onChange:V,size:120})}),(0,L.jsx)(E,{rotulo:`Disabled (read only)`,children:(0,L.jsx)(o,{diente:`19`,value:[`O`,`D`],onChange:V,size:120,disabled:!0})}),(0,L.jsx)(E,{rotulo:`Primary dentition`,children:(0,L.jsx)(c,{denticion:`Primary`,marcados:[`K`],actual:`K`,onToggle:V,className:`w-[320px]`})})]})}),(0,L.jsx)(k,{titulo:`Attachments`,children:(0,L.jsxs)(D,{children:[(0,L.jsx)(E,{rotulo:`Empty`,children:(0,L.jsx)(`div`,{className:`w-[360px]`,children:(0,L.jsx)(N,{})})}),(0,L.jsx)(E,{rotulo:`Disabled`,children:(0,L.jsx)(`div`,{className:`w-[360px]`,children:(0,L.jsx)(N,{inicial:[{nombre:`xray.pdf`,bytes:12e4}],disabled:!0})})})]})}),(0,L.jsx)(k,{titulo:`Credentials with errors`,nota:`Después de intentar guardar con una fila incompleta.`,children:(0,L.jsx)(`div`,{className:`max-w-[640px]`,children:(0,L.jsx)(P,{intento:!0})})}),(0,L.jsx)(k,{titulo:`Linked procedures, read only`,children:(0,L.jsx)(`div`,{className:`max-w-[520px]`,children:(0,L.jsx)(b,{items:_.slice(0,2),onRemove:V,disabled:!0})})})]})},J={name:`Without permission`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:1600}}},render:()=>(0,L.jsx)(M,{sede:`Riverside Care`,children:(0,L.jsxs)(T,{className:`max-w-[1180px]`,children:[(0,L.jsx)(k,{titulo:`Panel: New disabled, ⋮ loads and disables`,nota:`Pasá el mouse por New y abrí el ⋮ de una fila: la primera vez muestra el spinner mientras pide los permisos; Request, Cancel y Delete quedan grises con el motivo, Edit abre la ficha de sólo lectura.`,children:(0,L.jsx)(f,{kind:`Referrals`})}),(0,L.jsx)(k,{titulo:`New referral: Access denied`,nota:`El aviso arriba, los campos apagados, Save con el motivo y Back.`,children:(0,L.jsx)(p,{registro:h(`Referrals`),nuevo:!0,onVolver:V,onAccion:V})}),(0,L.jsx)(k,{titulo:`Pending referral: Update permission denied`,nota:`Pending, pero sin update.referral: mismo trato que una ficha de sólo lectura, con el motivo del backend.`,children:(0,L.jsx)(p,{registro:H(`Referrals`,`Pending`),onVolver:V,onAccion:V})})]})})},Y={parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,L.jsx)(a,{existentes:S,onClose:V,onGuardar:V})},X={name:`New provider drawer`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,L.jsx)(oe,{onClose:V,onGuardar:V})},Z={parameters:{controls:{disable:!0}},render:()=>(0,L.jsx)(O,{piezas:[{nombre:`PDF button`,selector:`button`,children:(0,L.jsx)(x,{registro:{...H(`Lab orders`,`Pending`),pdf:!0},onAccion:V})},{nombre:`Procedure card`,children:(0,L.jsx)(v,{p:g[0]})},{nombre:`Notice`,children:(0,L.jsx)(y,{editable:!1,nombre:`lab order`})}]})},Q=[`Playground`,`LabOrderDetails`,`PrescriptionDetails`,`ReferralDetails`,`Parts`,`States`,`WithoutPermission`,`Drawers`,`NewProvider`,`Specs`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: ({
    kind,
    width
  }) => <div className="max-w-full" style={{
    width: ANCHOS[width]
  }}>
      <RegistrosPanel key={\`\${kind}-\${width}\`} kind={kind} />
    </div>
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Lab order detail',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New lab order" nota="Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista."><LabOrderDetail registro={nuevoRegistro('Lab orders')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><LabOrderDetail registro={de('Lab orders', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Delivered: read only" nota="El aviso dice por qué no se edita (CON-2218)."><LabOrderDetail registro={de('Lab orders', 'Delivered')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Prescription detail',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New prescription"><PrescriptionDetail registro={nuevoRegistro('Prescriptions')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><PrescriptionDetail registro={de('Prescriptions', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Active: read only" nota="El documento se habilita en Active, Expired y Canceled (CON-2354)."><PrescriptionDetail registro={de('Prescriptions', 'Active')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Referral detail',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New referral"><ReferralDetail registro={nuevoRegistro('Referrals')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><ReferralDetail registro={de('Referrals', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Requested: read only" nota="Requested suma Complete y Reject en el ⋮ (CON-2323)."><ReferralDetail registro={de('Referrals', 'Requested')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const lab = de('Lab orders', 'Pending');
    return <Lienzo>
        <Bloque titulo="Parts">
          <TablaPartes partes={[['Panel', 'Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.', 'RegistrosPanel'], ['Título de la ficha', 'Volver, título con el estado, quién y cuándo, el PDF y el ⋮.', 'EncabezadoFicha · BotonDocumento'], ['Avisos', 'Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.', 'AvisosFicha'], ['Procedimiento', 'Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.', 'ProcedimientoResumen · ProcedimientosVinculados'], ['Teeth & surface', 'Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).', 'ArcadaAnatomica · RuedaSuperficies'], ['Attachments', 'Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.', 'Adjuntos'], ['Credentials', 'Tipo, número y vencimiento del provider externo (New provider).', 'Credenciales'], ['Alta rápida', 'New laboratory y New provider, sin salir de la ficha.', 'NewLaboratoryDrawer · NewProviderDrawer']]} />
        </Bloque>
        <Bloque titulo="Title actions">
          <Muestras>
            <ConRotulo rotulo="PDF available"><BotonDocumento registro={{
              ...lab,
              pdf: true
            }} onAccion={nada} /></ConRotulo>
            <ConRotulo rotulo="PDF not yet (tooltip with the reason)"><BotonDocumento registro={{
              ...lab,
              pdf: false
            }} onAccion={nada} /></ConRotulo>
          </Muestras>
        </Bloque>
        <Bloque titulo="Linked procedures">
          <div className="flex max-w-[520px] flex-col gap-3">
            <ProcedimientoResumen p={PROCEDIMIENTOS_LAB[0]!} />
            <ProcedimientosVinculados items={PROCEDIMIENTOS_REFERRAL.slice(0, 2)} onRemove={nada} />
          </div>
        </Bloque>
        <Bloque titulo="Teeth & surface" nota="Tocá un diente para marcarlo y elegí sus superficies en la rueda."><DientesVivo /></Bloque>
        <Bloque titulo="Attachments"><div className="max-w-[520px]"><AdjuntosVivo inicial={[{
            nombre: 'panoramic-2026-11.png',
            bytes: 482000
          }]} /></div></Bloque>
        <Bloque titulo="Credentials"><div className="max-w-[640px]"><CredencialesVivo /></div></Bloque>
      </Lienzo>;
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Notices">
        <div className="flex max-w-[640px] flex-col gap-3">
          <ConRotulo rotulo="Read only (outside Pending)"><AvisosFicha editable={false} nombre="lab order" /></ConRotulo>
          <ConRotulo rotulo="Uncompleted fields"><AvisosFicha editable nombre="prescription" incompleto /></ConRotulo>
          <ConRotulo rotulo="Other error"><AvisosFicha editable nombre="referral" error="Date cannot be in the past." /></ConRotulo>
          <ConRotulo rotulo="Update permission denied"><AvisosFicha editable nombre="referral" sinPermiso="You do not have permission to update this referral." /></ConRotulo>
          <ConRotulo rotulo="Access denied (new record)"><AvisosFicha editable nombre="referral" nuevo sinPermiso="You don't have permission to create referrals." /></ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Teeth & surface">
        <Muestras>
          <ConRotulo rotulo="No tooth: wheel off"><RuedaSuperficies diente={null} value={[]} onChange={nada} size={120} /></ConRotulo>
          <ConRotulo rotulo="Disabled (read only)"><RuedaSuperficies diente="19" value={['O', 'D']} onChange={nada} size={120} disabled /></ConRotulo>
          <ConRotulo rotulo="Primary dentition"><ArcadaAnatomica denticion="Primary" marcados={['K']} actual="K" onToggle={nada} className="w-[320px]" /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Attachments">
        <Muestras>
          <ConRotulo rotulo="Empty"><div className="w-[360px]"><AdjuntosVivo /></div></ConRotulo>
          <ConRotulo rotulo="Disabled"><div className="w-[360px]"><AdjuntosVivo inicial={[{
              nombre: 'xray.pdf',
              bytes: 120000
            }]} disabled /></div></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Credentials with errors" nota="Después de intentar guardar con una fila incompleta."><div className="max-w-[640px]"><CredencialesVivo intento /></div></Bloque>
      <Bloque titulo="Linked procedures, read only"><div className="max-w-[520px]"><ProcedimientosVinculados items={PROCEDIMIENTOS_REFERRAL.slice(0, 2)} onRemove={nada} disabled /></div></Bloque>
    </Lienzo>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Without permission',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: false,
        iframeHeight: 1600
      }
    }
  },
  render: () => <EnSede sede="Riverside Care">
      <Lienzo className="max-w-[1180px]">
        <Bloque titulo="Panel: New disabled, ⋮ loads and disables" nota="Pasá el mouse por New y abrí el ⋮ de una fila: la primera vez muestra el spinner mientras pide los permisos; Request, Cancel y Delete quedan grises con el motivo, Edit abre la ficha de sólo lectura."><RegistrosPanel kind="Referrals" /></Bloque>
        <Bloque titulo="New referral: Access denied" nota="El aviso arriba, los campos apagados, Save con el motivo y Back."><ReferralDetail registro={nuevoRegistro('Referrals')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
        <Bloque titulo="Pending referral: Update permission denied" nota="Pending, pero sin update.referral: mismo trato que una ficha de sólo lectura, con el motivo del backend."><ReferralDetail registro={de('Referrals', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      </Lienzo>
    </EnSede>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: false,
        iframeHeight: 760
      }
    }
  },
  render: () => <NewLaboratoryDrawer existentes={LABORATORIOS} onClose={nada} onGuardar={nada} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'New provider drawer',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: false,
        iframeHeight: 760
      }
    }
  },
  render: () => <NewProviderDrawer onClose={nada} onGuardar={nada} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SpecsMedidas piezas={[{
    nombre: 'PDF button',
    selector: 'button',
    children: <BotonDocumento registro={{
      ...de('Lab orders', 'Pending'),
      pdf: true
    }} onAccion={nada} />
  }, {
    nombre: 'Procedure card',
    children: <ProcedimientoResumen p={PROCEDIMIENTOS_LAB[0]!} />
  }, {
    nombre: 'Notice',
    children: <AvisosFicha editable={false} nombre="lab order" />
  }]} />
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Drawers,U as LabOrderDetails,X as NewProvider,K as Parts,B as Playground,W as PrescriptionDetails,G as ReferralDetails,Z as Specs,q as States,J as WithoutPermission,Q as __namedExportsOrder,z as default};