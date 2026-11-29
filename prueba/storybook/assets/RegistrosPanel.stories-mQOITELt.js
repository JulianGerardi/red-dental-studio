import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{At as r,Ct as i,Dt as a,Et as o,Ot as s,St as c,Tt as l,_t as ee,bt as u,gt as d,ht as te,jt as f,kt as p,mt as m,vt as h,wt as g,xt as ne,yt as re}from"./data-table-2npLS-jS.js";import{S as _,T as v,at as ie,b as ae,d as y,f as b,ot as oe}from"./tareas-B7w75FF7.js";import{a as x,n as S,o as C,r as w,s as T,t as E}from"./FichaClinica-OOIjj-zL.js";import{f as D,i as O,n as k,o as A,s as j,t as M,u as N}from"./kit-Di92TvVK.js";function P({inicial:e=[],disabled:t=!1}){let[n,r]=(0,L.useState)(e);return(0,R.jsx)(E,{value:n,onChange:r,disabled:t})}function F({intento:e=!1}){let[t,n]=(0,L.useState)([{id:1,tipo:`NPI`,numero:`1234567890`,vence:``}]);return(0,R.jsx)(o,{value:t,onChange:n,intento:e})}function I(){let[e,t]=(0,L.useState)([`19`]),[n,i]=(0,L.useState)(`19`),[a,o]=(0,L.useState)([`O`]);return(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,R.jsx)(s,{denticion:`Permanent`,marcados:e,actual:n,onToggle:e=>{t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),i(e)},className:`w-[420px]`}),(0,R.jsx)(r,{diente:n,value:a,onChange:o})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(),D(),oe(),te(),i(),ne(),ee(),T(),a(),l(),re(),p(),f(),ae(),R=n(),z={desktop:1180,tablet:768,phone:390},B={title:`Modules/Clinical/Lab order, Prescription and Referral`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:780},jira:[`CON-2212`,`CON-2214`,`CON-2215`,`CON-2218`,`CON-2321`,`CON-2323`,`CON-2354`,`CON-2584`,`CON-2641`,`CON-2643`,`CON-3904`],description:{component:["Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending Task (`MAQUINA` en `dashboard/tareas`).",``,`**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita: fuera de Pending, *View* (sólo lectura) y *Edit* apagado con su motivo. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.`,``,"**Documento:** cada registro abre su plantilla de `src/pdfs` completada con lo cargado; mientras no existe, el botón *PDF* se ve apagado con el motivo en un tooltip.",``,`**Probalo:** en *Playground* elegí la pestaña desde *Controls* (Lab orders, Prescriptions, Referrals), filtrá, abrí el ⋮ de una fila y entrá a una ficha; *New* abre una vacía.`].join(`
`)}}},args:{kind:`Lab orders`,width:`desktop`},argTypes:{kind:{control:`inline-radio`,options:[`Lab orders`,`Prescriptions`,`Referrals`],description:`Qué pestaña de Clinical Mode.`},width:{control:`inline-radio`,options:Object.keys(z),description:`Ancho del contenedor.`}}},V={render:({kind:e,width:t})=>(0,R.jsx)(`div`,{className:`max-w-full`,style:{width:z[t]},children:(0,R.jsx)(m,{kind:e},`${e}-${t}`)})},H=()=>{},U=(e,t)=>v(e).find(e=>e.state===t)??v(e)[0],W={name:`Lab order detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(O,{className:`max-w-[1180px]`,children:[(0,R.jsx)(M,{titulo:`New lab order`,nota:`Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista.`,children:(0,R.jsx)(c,{registro:_(`Lab orders`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Pending: editable`,children:(0,R.jsx)(c,{registro:U(`Lab orders`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Delivered: read only`,nota:`El aviso dice por qué no se edita (CON-2218).`,children:(0,R.jsx)(c,{registro:U(`Lab orders`,`Delivered`),onVolver:H,onAccion:H})})]})},G={name:`Prescription detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(O,{className:`max-w-[1180px]`,children:[(0,R.jsx)(M,{titulo:`New prescription`,children:(0,R.jsx)(u,{registro:_(`Prescriptions`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Pending: editable`,children:(0,R.jsx)(u,{registro:U(`Prescriptions`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Active: read only`,nota:`El documento se habilita en Active, Expired y Canceled (CON-2354).`,children:(0,R.jsx)(u,{registro:U(`Prescriptions`,`Active`),onVolver:H,onAccion:H})})]})},K={name:`Referral detail`,parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(O,{className:`max-w-[1180px]`,children:[(0,R.jsx)(M,{titulo:`New referral`,children:(0,R.jsx)(d,{registro:_(`Referrals`),nuevo:!0,onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Pending: editable`,children:(0,R.jsx)(d,{registro:U(`Referrals`,`Pending`),onVolver:H,onAccion:H})}),(0,R.jsx)(M,{titulo:`Requested: read only`,nota:`Requested suma Complete y Reject en el ⋮ (CON-2323).`,children:(0,R.jsx)(d,{registro:U(`Referrals`,`Requested`),onVolver:H,onAccion:H})})]})},q={parameters:{controls:{disable:!0}},render:()=>{let e=U(`Lab orders`,`Pending`);return(0,R.jsxs)(O,{children:[(0,R.jsx)(M,{titulo:`Parts`,children:(0,R.jsx)(N,{partes:[[`Panel`,`Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.`,`RegistrosPanel`],[`Título de la ficha`,`Volver, título con el estado, quién y cuándo, el PDF y el ⋮.`,`EncabezadoFicha · BotonDocumento`],[`Avisos`,`Por qué no se edita (fuera de Pending) y los campos que faltan al guardar.`,`AvisosFicha`],[`Procedimiento`,`Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.`,`ProcedimientoResumen · ProcedimientosVinculados`],[`Teeth & surface`,`Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).`,`ArcadaAnatomica · RuedaSuperficies`],[`Attachments`,`Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.`,`Adjuntos`],[`Credentials`,`Tipo, número y vencimiento del provider externo (New provider).`,`Credenciales`],[`Alta rápida`,`New laboratory y New provider, sin salir de la ficha.`,`NewLaboratoryDrawer · NewProviderDrawer`]]})}),(0,R.jsx)(M,{titulo:`Title actions`,children:(0,R.jsxs)(A,{children:[(0,R.jsx)(k,{rotulo:`PDF available`,children:(0,R.jsx)(w,{registro:{...e,pdf:!0},onAccion:H})}),(0,R.jsx)(k,{rotulo:`PDF not yet (tooltip with the reason)`,children:(0,R.jsx)(w,{registro:{...e,pdf:!1},onAccion:H})})]})}),(0,R.jsx)(M,{titulo:`Linked procedures`,children:(0,R.jsxs)(`div`,{className:`flex max-w-[520px] flex-col gap-3`,children:[(0,R.jsx)(x,{p:y[0]}),(0,R.jsx)(C,{items:b.slice(0,2),onRemove:H})]})}),(0,R.jsx)(M,{titulo:`Teeth & surface`,nota:`Tocá un diente para marcarlo y elegí sus superficies en la rueda.`,children:(0,R.jsx)(I,{})}),(0,R.jsx)(M,{titulo:`Attachments`,children:(0,R.jsx)(`div`,{className:`max-w-[520px]`,children:(0,R.jsx)(P,{inicial:[{nombre:`panoramic-2026-11.png`,bytes:482e3}]})})}),(0,R.jsx)(M,{titulo:`Credentials`,children:(0,R.jsx)(`div`,{className:`max-w-[640px]`,children:(0,R.jsx)(F,{})})})]})}},J={parameters:{controls:{disable:!0}},render:()=>(0,R.jsxs)(O,{children:[(0,R.jsx)(M,{titulo:`Notices`,children:(0,R.jsxs)(`div`,{className:`flex max-w-[640px] flex-col gap-3`,children:[(0,R.jsx)(k,{rotulo:`Read only (outside Pending)`,children:(0,R.jsx)(S,{editable:!1,nombre:`lab order`})}),(0,R.jsx)(k,{rotulo:`Uncompleted fields`,children:(0,R.jsx)(S,{editable:!0,nombre:`prescription`,incompleto:!0})}),(0,R.jsx)(k,{rotulo:`Other error`,children:(0,R.jsx)(S,{editable:!0,nombre:`referral`,error:`Date cannot be in the past.`})})]})}),(0,R.jsx)(M,{titulo:`Teeth & surface`,children:(0,R.jsxs)(A,{children:[(0,R.jsx)(k,{rotulo:`No tooth: wheel off`,children:(0,R.jsx)(r,{diente:null,value:[],onChange:H,size:120})}),(0,R.jsx)(k,{rotulo:`Disabled (read only)`,children:(0,R.jsx)(r,{diente:`19`,value:[`O`,`D`],onChange:H,size:120,disabled:!0})}),(0,R.jsx)(k,{rotulo:`Primary dentition`,children:(0,R.jsx)(s,{denticion:`Primary`,marcados:[`K`],actual:`K`,onToggle:H,className:`w-[320px]`})})]})}),(0,R.jsx)(M,{titulo:`Attachments`,children:(0,R.jsxs)(A,{children:[(0,R.jsx)(k,{rotulo:`Empty`,children:(0,R.jsx)(`div`,{className:`w-[360px]`,children:(0,R.jsx)(P,{})})}),(0,R.jsx)(k,{rotulo:`Disabled`,children:(0,R.jsx)(`div`,{className:`w-[360px]`,children:(0,R.jsx)(P,{inicial:[{nombre:`xray.pdf`,bytes:12e4}],disabled:!0})})})]})}),(0,R.jsx)(M,{titulo:`Credentials with errors`,nota:`Después de intentar guardar con una fila incompleta.`,children:(0,R.jsx)(`div`,{className:`max-w-[640px]`,children:(0,R.jsx)(F,{intento:!0})})}),(0,R.jsx)(M,{titulo:`Linked procedures, read only`,children:(0,R.jsx)(`div`,{className:`max-w-[520px]`,children:(0,R.jsx)(C,{items:b.slice(0,2),onRemove:H,disabled:!0})})})]})},Y={parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,R.jsx)(g,{existentes:ie,onClose:H,onGuardar:H})},X={name:`New provider drawer`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,R.jsx)(h,{onClose:H,onGuardar:H})},Z={parameters:{controls:{disable:!0}},render:()=>(0,R.jsx)(j,{piezas:[{nombre:`PDF button`,selector:`button`,children:(0,R.jsx)(w,{registro:{...U(`Lab orders`,`Pending`),pdf:!0},onAccion:H})},{nombre:`Procedure card`,children:(0,R.jsx)(x,{p:y[0]})},{nombre:`Notice`,children:(0,R.jsx)(S,{editable:!1,nombre:`lab order`})}]})},Q=[`Playground`,`LabOrderDetails`,`PrescriptionDetails`,`ReferralDetails`,`Parts`,`States`,`Drawers`,`NewProvider`,`Specs`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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