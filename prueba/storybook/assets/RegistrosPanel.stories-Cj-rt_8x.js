import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{Ct as r,Dt as i,Et as a,St as o,Tt as s,_t as c,bt as l,dt as ee,ft as u,gt as d,ht as f,mt as p,pt as m,ut as te,vt as h,wt as g,xt as _,yt as v}from"./data-table-B_8cU3n_.js";import{S as y,T as b,at as x,b as ne,d as S,f as C,ot as re}from"./tareas-B7w75FF7.js";import{a as w,n as T,o as E,r as D,s as O,t as k}from"./FichaClinica-OOIjj-zL.js";import{f as A,i as j,n as M,o as N,s as ie,t as P,u as ae}from"./kit-Di92TvVK.js";function F({inicial:e=[],disabled:t=!1}){let[n,r]=(0,L.useState)(e);return(0,R.jsx)(k,{value:n,onChange:r,disabled:t})}function I({intento:e=!1}){let[t,n]=(0,L.useState)([{id:1,tipo:`NPI`,numero:`1234567890`,vence:``}]);return(0,R.jsx)(o,{value:t,onChange:n,intento:e})}function oe(){let[e,t]=(0,L.useState)([`19`]),[n,r]=(0,L.useState)(`19`),[i,o]=(0,L.useState)([`O`]);return(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,R.jsx)(g,{denticion:`Permanent`,marcados:e,actual:n,onToggle:e=>{t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),r(e)},className:`w-[420px]`}),(0,R.jsx)(a,{diente:n,value:i,onChange:o})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(),A(),re(),ee(),v(),c(),m(),O(),r(),_(),f(),s(),i(),ne(),R=n(),z={desktop:1180,tablet:768,phone:390},B={title:`Modules/Clinical/Lab order, Prescription and Referral`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:780},jira:[`CON-2212`,`CON-2214`,`CON-2215`,`CON-2218`,`CON-2321`,`CON-2323`,`CON-2354`,`CON-2584`,`CON-2641`,`CON-2643`,`CON-3904`],description:{component:["Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending Task (`MAQUINA` en `dashboard/tareas`).",``,`**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita: fuera de Pending, *View* (sólo lectura) y *Edit* apagado con su motivo. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.`,``,"**Documento:** cada registro abre su plantilla de `src/pdfs` completada con lo cargado; mientras no existe, el botón *PDF* se ve apagado con el motivo en un tooltip.",``,`**Probalo:** en *Playground* elegí la pestaña desde *Controls* (Lab orders, Prescriptions, Referrals), filtrá, abrí el ⋮ de una fila y entrá a una ficha; *New* abre una vacía.`].join(`
`)}}},args:{kind:`Lab orders`,width:`desktop`},argTypes:{kind:{control:`inline-radio`,options:[`Lab orders`,`Prescriptions`,`Referrals`],description:`Qué pestaña de Clinical Mode.`},width:{control:`inline-radio`,options:Object.keys(z),description:`Ancho del contenedor.`}}},V={render:({kind:e,width:t})=>(0,R.jsx)(`div`,{className:`max-w-full`,style:{width:z[t]},children:(0,R.jsx)(te,{kind:e},`${e}-${t}`)})},H=()=>{},U=(e,t)=>b(e).find(e=>e.state===t)??b(e)[0],W={name:`Lab order detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(j,{className:`max-w-[1180px]`,children:[(0,R.jsx)(P,{titulo:`New lab order`,nota:`Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista.`,children:(0,R.jsx)(h,{registro:y(`Lab orders`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Pending: editable`,children:(0,R.jsx)(h,{registro:U(`Lab orders`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Delivered: read only`,nota:`El aviso dice por qué no se edita (CON-2218).`,children:(0,R.jsx)(h,{registro:U(`Lab orders`,`Delivered`),onVolver:H,onAccion:H})})]})},G={name:`Prescription detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(j,{className:`max-w-[1180px]`,children:[(0,R.jsx)(P,{titulo:`New prescription`,children:(0,R.jsx)(d,{registro:y(`Prescriptions`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Pending: editable`,children:(0,R.jsx)(d,{registro:U(`Prescriptions`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Active: read only`,nota:`El documento se habilita en Active, Expired y Canceled (CON-2354).`,children:(0,R.jsx)(d,{registro:U(`Prescriptions`,`Active`),onVolver:H,onAccion:H})})]})},K={name:`Referral detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(j,{className:`max-w-[1180px]`,children:[(0,R.jsx)(P,{titulo:`New referral`,children:(0,R.jsx)(u,{registro:y(`Referrals`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Pending: editable`,children:(0,R.jsx)(u,{registro:U(`Referrals`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(P,{titulo:`Requested: read only`,nota:`Requested suma Complete y Reject en el ⋮ (CON-2323).`,children:(0,R.jsx)(u,{registro:U(`Referrals`,`Requested`),onVolver:H,onAccion:H})})]})},q={parameters:{controls:{disable:!0}},render:()=>{let e=U(`Lab orders`,`Pending`);return(0,R.jsxs)(j,{children:[(0,R.jsx)(P,{titulo:`Parts`,children:(0,R.jsx)(ae,{partes:[[`Panel`,`Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.`,`RegistrosPanel`],[`Título de la ficha`,`Volver, título con el estado, quién y cuándo, el PDF y el ⋮.`,`EncabezadoFicha · BotonDocumento`],[`Avisos`,`Por qué no se edita (fuera de Pending) y los campos que faltan al guardar.`,`AvisosFicha`],[`Procedimiento`,`Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.`,`ProcedimientoResumen · ProcedimientosVinculados`],[`Teeth & surface`,`Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).`,`ArcadaAnatomica · RuedaSuperficies`],[`Attachments`,`Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.`,`Adjuntos`],[`Credentials`,`Tipo, número y vencimiento del provider externo (New provider).`,`Credenciales`],[`Alta rápida`,`New laboratory y New provider, sin salir de la ficha.`,`NewLaboratoryDrawer · NewProviderDrawer`]]})}),(0,R.jsx)(P,{titulo:`Title actions`,children:(0,R.jsxs)(N,{children:[(0,R.jsx)(M,{rotulo:`PDF available`,children:(0,R.jsx)(D,{registro:{...e,pdf:!0},onAccion:H})}),(0,R.jsx)(M,{rotulo:`PDF not yet (tooltip with the reason)`,children:(0,R.jsx)(D,{registro:{...e,pdf:!1},onAccion:H})})]})}),(0,R.jsx)(P,{titulo:`Linked procedures`,children:(0,R.jsxs)(`div`,{className:`flex max-w-[520px] flex-col gap-3`,children:[(0,R.jsx)(w,{p:S[0]}),(0,R.jsx)(E,{items:C.slice(0,2),onRemove:H})]})}),(0,R.jsx)(P,{titulo:`Teeth & surface`,nota:`Tocá un diente para marcarlo y elegí sus superficies en la rueda.`,children:(0,R.jsx)(oe,{})}),(0,R.jsx)(P,{titulo:`Attachments`,children:(0,R.jsx)(`div`,{className:`max-w-[520px]`,children:(0,R.jsx)(F,{inicial:[{nombre:`panoramic-2026-11.png`,bytes:482e3}]})})}),(0,R.jsx)(P,{titulo:`Credentials`,children:(0,R.jsx)(`div`,{className:`max-w-[640px]`,children:(0,R.jsx)(I,{})})})]})}},J={parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(j,{children:[(0,R.jsx)(P,{titulo:`Notices`,children:(0,R.jsxs)(`div`,{className:`flex max-w-[640px] flex-col gap-3`,children:[(0,R.jsx)(M,{rotulo:`Read only (outside Pending)`,children:(0,R.jsx)(T,{editable:!1,nombre:`lab order`})}),(0,R.jsx)(M,{rotulo:`Uncompleted fields`,children:(0,R.jsx)(T,{editable:!0,nombre:`prescription`,incompleto:!0})}),(0,R.jsx)(M,{rotulo:`Other error`,children:(0,R.jsx)(T,{editable:!0,nombre:`referral`,error:`Date cannot be in the past.`})})]})}),(0,R.jsx)(P,{titulo:`Teeth & surface`,children:(0,R.jsxs)(N,{children:[(0,R.jsx)(M,{rotulo:`No tooth: wheel off`,children:(0,R.jsx)(a,{diente:null,value:[],onChange:H,size:120})}),(0,R.jsx)(M,{rotulo:`Disabled (read only)`,children:(0,R.jsx)(a,{diente:`19`,value:[`O`,`D`],onChange:H,size:120,disabled:!0})}),(0,R.jsx)(M,{rotulo:`Primary dentition`,children:(0,R.jsx)(g,{denticion:`Primary`,marcados:[`K`],actual:`K`,onToggle:H,className:`w-[320px]`})})]})}),(0,R.jsx)(P,{titulo:`Attachments`,children:(0,R.jsxs)(N,{children:[(0,R.jsx)(M,{rotulo:`Empty`,children:(0,R.jsx)(`div`,{className:`w-[360px]`,children:(0,R.jsx)(F,{})})}),(0,R.jsx)(M,{rotulo:`Disabled`,children:(0,R.jsx)(`div`,{className:`w-[360px]`,children:(0,R.jsx)(F,{inicial:[{nombre:`xray.pdf`,bytes:12e4}],disabled:!0})})})]})}),(0,R.jsx)(P,{titulo:`Credentials with errors`,nota:`Después de intentar guardar con una fila incompleta.`,children:(0,R.jsx)(`div`,{className:`max-w-[640px]`,children:(0,R.jsx)(I,{intento:!0})})}),(0,R.jsx)(P,{titulo:`Linked procedures, read only`,children:(0,R.jsx)(`div`,{className:`max-w-[520px]`,children:(0,R.jsx)(E,{items:C.slice(0,2),onRemove:H,disabled:!0})})})]})},Y={parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,R.jsx)(l,{existentes:x,onClose:H,onGuardar:H})},X={name:`New provider drawer`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,R.jsx)(p,{onClose:H,onGuardar:H})},Z={parameters:{controls:{disable:!0}},render:()=>(0,R.jsx)(ie,{piezas:[{nombre:`PDF button`,selector:`button`,children:(0,R.jsx)(D,{registro:{...U(`Lab orders`,`Pending`),pdf:!0},onAccion:H})},{nombre:`Procedure card`,children:(0,R.jsx)(w,{p:S[0]})},{nombre:`Notice`,children:(0,R.jsx)(T,{editable:!1,nombre:`lab order`})}]})},Q=[`Playground`,`LabOrderDetails`,`PrescriptionDetails`,`ReferralDetails`,`Parts`,`States`,`Drawers`,`NewProvider`,`Specs`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: ({
    kind,
    width
  }) => <div className="max-w-full" style={{
    width: ANCHOS[width]
  }}>
      <RegistrosPanel key={\`\${kind}-\${width}\`} kind={kind} />
    </div>
}`,...V.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const lab = de('Lab orders', 'Pending');
    return <Lienzo>
        <Bloque titulo="Parts">
          <TablaPartes partes={[['Panel', 'Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.', 'RegistrosPanel'], ['Título de la ficha', 'Volver, título con el estado, quién y cuándo, el PDF y el ⋮.', 'EncabezadoFicha · BotonDocumento'], ['Avisos', 'Por qué no se edita (fuera de Pending) y los campos que faltan al guardar.', 'AvisosFicha'], ['Procedimiento', 'Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.', 'ProcedimientoResumen · ProcedimientosVinculados'], ['Teeth & surface', 'Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).', 'ArcadaAnatomica · RuedaSuperficies'], ['Attachments', 'Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.', 'Adjuntos'], ['Credentials', 'Tipo, número y vencimiento del provider externo (New provider).', 'Credenciales'], ['Alta rápida', 'New laboratory y New provider, sin salir de la ficha.', 'NewLaboratoryDrawer · NewProviderDrawer']]} />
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Drawers,W as LabOrderDetails,X as NewProvider,q as Parts,V as Playground,G as PrescriptionDetails,K as ReferralDetails,Z as Specs,J as States,Q as __namedExportsOrder,B as default};