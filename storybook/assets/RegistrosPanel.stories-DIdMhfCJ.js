import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{At as r,Ct as i,Dt as a,Et as ee,Ft as o,It as te,Lt as s,Mt as ne,Ot as re,Rt as ie,St as ae,Tt as c,bt as l,jt as u,kt as oe,wt as se,xt as d,yt as f}from"./data-table-B_0Aodi9.js";import{H as ce,U as le}from"./ConsentDetail-C7n7gzIv.js";import{a as p,n as m,o as h,r as g,s as ue,t as _}from"./FichaClinica-Dqiutx5W.js";import{D as v,H as y,I as de,O as b,R as x,a as S,d as fe,p as C,t as pe,u as me}from"./tareas-BHxj863T.js";import{l as he,o as ge}from"./row-actions-menu-BDv5kdR7.js";import{a as _e,f as ve,i as w,l as ye,n as T,o as E,s as D,t as O,u as k}from"./kit-BQI-nggt.js";import{n as A,t as j}from"./sede-Dy-tlqDo.js";function M({inicial:e=[],disabled:t=!1}){let[n,r]=(0,P.useState)(e);return(0,F.jsx)(_,{value:n,onChange:r,disabled:t})}function N({intento:e=!1}){let[t,n]=(0,P.useState)([{id:1,tipo:`NPI`,numero:`1234567890`,vence:``}]);return(0,F.jsx)(u,{value:t,onChange:n,intento:e})}function be(){let[e,t]=(0,P.useState)([`19`]),[n,r]=(0,P.useState)(`19`),[i,a]=(0,P.useState)([`O`]);return(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,F.jsx)(o,{denticion:`Permanent`,marcados:e,actual:n,onToggle:e=>{t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),r(e)},className:`w-[420px]`}),(0,F.jsx)(s,{diente:n,value:i,onChange:a})]})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{P=t(),ve(),he(),fe(),A(),le(),l(),re(),ee(),ae(),ue(),ne(),r(),se(),te(),ie(),de(),F=n(),I={desktop:1180,tablet:768,phone:390},L={title:`Modules/Clinical/Lab order, Prescription and Referral`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:780},jira:[`CON-2212`,`CON-2214`,`CON-2215`,`CON-2218`,`CON-2321`,`CON-2323`,`CON-2354`,`CON-2584`,`CON-2641`,`CON-2643`,`CON-3904`],description:{component:["Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending tasks (`MAQUINA` en `dashboard/tareas`).",``,`**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.`,``,`**Edit o View (2026-12-26):** en *Pending*, el ⋮ empieza con *Edit* (lápiz) y la ficha se titula *Edit lab order*, con *Cancel* y *Save*. En todo estado posterior, *View* (ojo) ocupa ese lugar, siempre habilitado: abre la misma ficha con los campos apagados, titulada *View lab order*, y al pie queda sólo *Back*. *View PDF* va segundo. Se ve en *Edit or View by state*.`,``,"**Documento:** cada registro abre su plantilla de `src/pdfs` completada con lo cargado; mientras no existe, el botón *PDF* se ve apagado con el motivo en un tooltip.",``,`**Permisos (CON-4218, CON-4131):** sin permiso de crear en la Location, *New* queda apagado con el motivo; el ⋮ de una fila pide los permisos al abrirse (spinner la primera vez) y las acciones que no se pueden quedan grises con su motivo, menos *Edit*, que abre la ficha de sólo lectura. En la ficha, el aviso *Update permission denied* (o *Access denied* en una nueva) arriba, *Save* apagado con el motivo y *Back* en vez de *Cancel*. La regla está en *Patterns / Permissions*; se ve en *Without permission* (Riverside Care).`,``,`**Probalo:** en *Playground* elegí la pestaña desde *Controls* (Lab orders, Prescriptions, Referrals), filtrá, abrí el ⋮ de una fila y entrá a una ficha; *New* abre una vacía.`].join(`
`)}}},args:{kind:`Lab orders`,width:`desktop`},argTypes:{kind:{control:`inline-radio`,options:[`Lab orders`,`Prescriptions`,`Referrals`],description:`Qué pestaña de Clinical Mode.`},width:{control:`inline-radio`,options:Object.keys(I),description:`Ancho del contenedor.`}}},R={render:({kind:e,width:t})=>(0,F.jsx)(`div`,{className:`max-w-full`,style:{width:I[t]},children:(0,F.jsx)(f,{kind:e},`${e}-${t}`)})},z=()=>{},B=(e,t)=>y(e).find(e=>e.state===t)??y(e)[0],V=[[`Lab orders`,[`Pending`,`Requested`,`Delayed`,`Delivered`,`Rejected`,`Canceled`]],[`Prescriptions`,[`Pending`,`Active`,`Expired`,`Canceled`]],[`Referrals`,[`Pending`,`Requested`,`Completed`,`Rejected`,`Canceled`]]],H={name:`Edit or View by state`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(w,{className:`max-w-[1180px]`,children:[(0,F.jsx)(O,{titulo:`The ⋮ before and after Pending`,nota:`View ocupa el lugar de Edit, con el ojo en vez del lápiz. Nunca van los dos juntos.`,children:(0,F.jsx)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[`Pending`,`Requested`,`Delivered`].map(e=>(0,F.jsx)(_e,{titulo:e,nota:e===`Pending`?`Se puede modificar: Edit.`:e===`Requested`?`Ya se pidió: View y los pasos que siguen.`:`Estado final: View y el documento.`,ancho:260,children:(0,F.jsx)(`div`,{className:`flex justify-end pr-2`,style:{height:300},children:(0,F.jsx)(ge,{label:`lab order ${e}`,abierto:!0,children:(0,F.jsx)(pe,{task:B(`Lab orders`,e),onAccion:z,pdf:!0})})})},e))})}),(0,F.jsx)(O,{titulo:`Every state`,nota:`Leído del código. View PDF se suma en segundo lugar cuando el registro ya tiene documento.`,children:(0,F.jsx)(ye,{encabezado:[`Record`,`State`,`Title`,`⋮`,`Footer`],minimo:820,children:V.map(([e,t])=>(0,F.jsx)(P.Fragment,{children:t.map(t=>{let n={...B(e,t),state:t},r=S(n).map(me);return(0,F.jsxs)(`tr`,{children:[(0,F.jsx)(`td`,{className:`font-semibold`,children:e}),(0,F.jsx)(`td`,{children:t}),(0,F.jsx)(`td`,{children:C(n)}),(0,F.jsx)(`td`,{children:r.join(` · `)}),(0,F.jsx)(`td`,{children:r[0]===`Edit`?`Cancel · Save`:`Back`})]},t)})},e))})})]})},U={name:`Lab order detail`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(w,{className:`max-w-[1180px]`,children:[(0,F.jsx)(O,{titulo:`New lab order`,nota:`Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista.`,children:(0,F.jsx)(a,{registro:x(`Lab orders`),nuevo:!0,onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Pending: editable`,children:(0,F.jsx)(a,{registro:B(`Lab orders`,`Pending`),onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Delivered: View lab order`,nota:`Sólo lectura: el aviso dice por qué no se edita (CON-2218) y al pie queda sólo Back.`,children:(0,F.jsx)(a,{registro:B(`Lab orders`,`Delivered`),onVolver:z,onAccion:z})})]})},W={name:`Prescription detail`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(w,{className:`max-w-[1180px]`,children:[(0,F.jsx)(O,{titulo:`New prescription`,children:(0,F.jsx)(c,{registro:x(`Prescriptions`),nuevo:!0,onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Pending: editable`,children:(0,F.jsx)(c,{registro:B(`Prescriptions`,`Pending`),onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Active: View prescription`,nota:`Sólo lectura, sin Save. El documento se habilita en Active, Expired y Canceled (CON-2354).`,children:(0,F.jsx)(c,{registro:B(`Prescriptions`,`Active`),onVolver:z,onAccion:z})})]})},G={name:`Referral detail`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(w,{className:`max-w-[1180px]`,children:[(0,F.jsx)(O,{titulo:`New referral`,children:(0,F.jsx)(d,{registro:x(`Referrals`),nuevo:!0,onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Pending: editable`,children:(0,F.jsx)(d,{registro:B(`Referrals`,`Pending`),onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Requested: View referral`,nota:`Sólo lectura, sin Save. Requested suma Complete y Reject en el ⋮ (CON-2323).`,children:(0,F.jsx)(d,{registro:B(`Referrals`,`Requested`),onVolver:z,onAccion:z})})]})},K={parameters:{controls:{disable:!0}},render:()=>{let e=B(`Lab orders`,`Pending`);return(0,F.jsxs)(w,{children:[(0,F.jsx)(O,{titulo:`Parts`,children:(0,F.jsx)(k,{partes:[[`Panel`,`Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.`,`RegistrosPanel`],[`Título de la ficha`,`Volver, New / Edit / View y la entidad con su estado, quién y cuándo, el PDF y el ⋮.`,`EncabezadoFicha · tituloFicha · BotonDocumento`],[`Avisos`,`Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.`,`AvisosFicha`],[`Pie`,`Cancel y Save; en View, sólo Back.`,`FormFooter`],[`Procedimiento`,`Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.`,`ProcedimientoResumen · ProcedimientosVinculados`],[`Teeth & surface`,`Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).`,`ArcadaAnatomica · RuedaSuperficies`],[`Attachments`,`Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.`,`Adjuntos`],[`Credentials`,`Tipo, número y vencimiento del provider externo (New provider).`,`Credenciales`],[`Alta rápida`,`New laboratory y New provider, sin salir de la ficha.`,`NewLaboratoryDrawer · NewProviderDrawer`]]})}),(0,F.jsx)(O,{titulo:`Title actions`,children:(0,F.jsxs)(E,{children:[(0,F.jsx)(T,{rotulo:`PDF available`,children:(0,F.jsx)(g,{registro:{...e,pdf:!0},onAccion:z})}),(0,F.jsx)(T,{rotulo:`PDF not yet (tooltip with the reason)`,children:(0,F.jsx)(g,{registro:{...e,pdf:!1},onAccion:z})})]})}),(0,F.jsx)(O,{titulo:`Linked procedures`,children:(0,F.jsxs)(`div`,{className:`flex max-w-[520px] flex-col gap-3`,children:[(0,F.jsx)(p,{p:v[0]}),(0,F.jsx)(h,{items:b.slice(0,2),onRemove:z})]})}),(0,F.jsx)(O,{titulo:`Teeth & surface`,nota:`Tocá un diente para marcarlo y elegí sus superficies en la rueda.`,children:(0,F.jsx)(be,{})}),(0,F.jsx)(O,{titulo:`Attachments`,children:(0,F.jsx)(`div`,{className:`max-w-[520px]`,children:(0,F.jsx)(M,{inicial:[{nombre:`panoramic-2026-11.png`,bytes:482e3}]})})}),(0,F.jsx)(O,{titulo:`Credentials`,children:(0,F.jsx)(`div`,{className:`max-w-[640px]`,children:(0,F.jsx)(N,{})})})]})}},q={parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(w,{children:[(0,F.jsx)(O,{titulo:`Notices`,children:(0,F.jsxs)(`div`,{className:`flex max-w-[640px] flex-col gap-3`,children:[(0,F.jsx)(T,{rotulo:`Read only (outside Pending)`,children:(0,F.jsx)(m,{editable:!1,nombre:`lab order`})}),(0,F.jsx)(T,{rotulo:`Uncompleted fields`,children:(0,F.jsx)(m,{editable:!0,nombre:`prescription`,incompleto:!0})}),(0,F.jsx)(T,{rotulo:`Other error`,children:(0,F.jsx)(m,{editable:!0,nombre:`referral`,error:`Date cannot be in the past.`})}),(0,F.jsx)(T,{rotulo:`Update permission denied`,children:(0,F.jsx)(m,{editable:!0,nombre:`referral`,sinPermiso:`You do not have permission to update this referral.`})}),(0,F.jsx)(T,{rotulo:`Access denied (new record)`,children:(0,F.jsx)(m,{editable:!0,nombre:`referral`,nuevo:!0,sinPermiso:`You don't have permission to create referrals.`})})]})}),(0,F.jsx)(O,{titulo:`Teeth & surface`,children:(0,F.jsxs)(E,{children:[(0,F.jsx)(T,{rotulo:`No tooth: wheel off`,children:(0,F.jsx)(s,{diente:null,value:[],onChange:z,size:120})}),(0,F.jsx)(T,{rotulo:`Disabled (read only)`,children:(0,F.jsx)(s,{diente:`19`,value:[`O`,`D`],onChange:z,size:120,disabled:!0})}),(0,F.jsx)(T,{rotulo:`Primary dentition`,children:(0,F.jsx)(o,{denticion:`Primary`,marcados:[`K`],actual:`K`,onToggle:z,className:`w-[320px]`})})]})}),(0,F.jsx)(O,{titulo:`Attachments`,children:(0,F.jsxs)(E,{children:[(0,F.jsx)(T,{rotulo:`Empty`,children:(0,F.jsx)(`div`,{className:`w-[360px]`,children:(0,F.jsx)(M,{})})}),(0,F.jsx)(T,{rotulo:`Disabled`,children:(0,F.jsx)(`div`,{className:`w-[360px]`,children:(0,F.jsx)(M,{inicial:[{nombre:`xray.pdf`,bytes:12e4}],disabled:!0})})})]})}),(0,F.jsx)(O,{titulo:`Credentials with errors`,nota:`Después de intentar guardar con una fila incompleta.`,children:(0,F.jsx)(`div`,{className:`max-w-[640px]`,children:(0,F.jsx)(N,{intento:!0})})}),(0,F.jsx)(O,{titulo:`Linked procedures, read only`,children:(0,F.jsx)(`div`,{className:`max-w-[520px]`,children:(0,F.jsx)(h,{items:b.slice(0,2),onRemove:z,disabled:!0})})})]})},J={name:`Without permission`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:1600}}},render:()=>(0,F.jsx)(j,{sede:`Riverside Care`,children:(0,F.jsxs)(w,{className:`max-w-[1180px]`,children:[(0,F.jsx)(O,{titulo:`Panel: New disabled, ⋮ loads and disables`,nota:`Pasá el mouse por New y abrí el ⋮ de una fila: la primera vez muestra el spinner mientras pide los permisos; Request, Cancel y Delete quedan grises con el motivo, Edit abre la ficha de sólo lectura.`,children:(0,F.jsx)(f,{kind:`Referrals`})}),(0,F.jsx)(O,{titulo:`New referral: Access denied`,nota:`El aviso arriba, los campos apagados, Save con el motivo y Back.`,children:(0,F.jsx)(d,{registro:x(`Referrals`),nuevo:!0,onVolver:z,onAccion:z})}),(0,F.jsx)(O,{titulo:`Pending referral: Update permission denied`,nota:`Pending, pero sin update.referral: mismo trato que una ficha de sólo lectura, con el motivo del backend.`,children:(0,F.jsx)(d,{registro:B(`Referrals`,`Pending`),onVolver:z,onAccion:z})})]})})},Y={parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,F.jsx)(oe,{existentes:ce,onClose:z,onGuardar:z})},X={name:`New provider drawer`,parameters:{controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:760}}},render:()=>(0,F.jsx)(i,{onClose:z,onGuardar:z})},Z={parameters:{controls:{disable:!0}},render:()=>(0,F.jsx)(D,{piezas:[{nombre:`PDF button`,selector:`button`,children:(0,F.jsx)(g,{registro:{...B(`Lab orders`,`Pending`),pdf:!0},onAccion:z})},{nombre:`Procedure card`,children:(0,F.jsx)(p,{p:v[0]})},{nombre:`Notice`,children:(0,F.jsx)(m,{editable:!1,nombre:`lab order`})}]})},Q=[`Playground`,`EditOrView`,`LabOrderDetails`,`PrescriptionDetails`,`ReferralDetails`,`Parts`,`States`,`WithoutPermission`,`Drawers`,`NewProvider`,`Specs`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: ({
    kind,
    width
  }) => <div className="max-w-full" style={{
    width: ANCHOS[width]
  }}>
      <RegistrosPanel key={\`\${kind}-\${width}\`} kind={kind} />
    </div>
}`,...R.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Edit or View by state',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo className="max-w-[1180px]">
      <Bloque titulo="The ⋮ before and after Pending" nota="View ocupa el lugar de Edit, con el ojo en vez del lápiz. Nunca van los dos juntos.">
        <div className="flex flex-wrap items-start gap-8">
          {(['Pending', 'Requested', 'Delivered'] as const).map(estado => <Muestra key={estado} titulo={estado} nota={estado === 'Pending' ? 'Se puede modificar: Edit.' : estado === 'Requested' ? 'Ya se pidió: View y los pasos que siguen.' : 'Estado final: View y el documento.'} ancho={260}>
              <div className="flex justify-end pr-2" style={{
            height: 300
          }}>
                <RowActionsMenu label={\`lab order \${estado}\`} abierto><ItemsTarea task={de('Lab orders', estado)} onAccion={nada} pdf /></RowActionsMenu>
              </div>
            </Muestra>)}
        </div>
      </Bloque>
      <Bloque titulo="Every state" nota="Leído del código. View PDF se suma en segundo lugar cuando el registro ya tiene documento.">
        <Tabla encabezado={['Record', 'State', 'Title', '⋮', 'Footer']} minimo={820}>
          {ESTADOS.map(([kind, estados]) => <Fragment key={kind}>
              {estados.map(state => {
            const t = {
              ...de(kind, state),
              state
            };
            const acciones = accionesDe(t).map(etiquetaDe);
            return <tr key={state}>
                    <td className="font-semibold">{kind}</td>
                    <td>{state}</td>
                    <td>{tituloFicha(t)}</td>
                    <td>{acciones.join(' · ')}</td>
                    <td>{acciones[0] === 'Edit' ? 'Cancel · Save' : 'Back'}</td>
                  </tr>;
          })}
            </Fragment>)}
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Lab order detail',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New lab order" nota="Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista."><LabOrderDetail registro={nuevoRegistro('Lab orders')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><LabOrderDetail registro={de('Lab orders', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Delivered: View lab order" nota="Sólo lectura: el aviso dice por qué no se edita (CON-2218) y al pie queda sólo Back."><LabOrderDetail registro={de('Lab orders', 'Delivered')} onVolver={nada} onAccion={nada} /></Bloque>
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
      <Bloque titulo="Active: View prescription" nota="Sólo lectura, sin Save. El documento se habilita en Active, Expired y Canceled (CON-2354)."><PrescriptionDetail registro={de('Prescriptions', 'Active')} onVolver={nada} onAccion={nada} /></Bloque>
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
      <Bloque titulo="Requested: View referral" nota="Sólo lectura, sin Save. Requested suma Complete y Reject en el ⋮ (CON-2323)."><ReferralDetail registro={de('Referrals', 'Requested')} onVolver={nada} onAccion={nada} /></Bloque>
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
          <TablaPartes partes={[['Panel', 'Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.', 'RegistrosPanel'], ['Título de la ficha', 'Volver, New / Edit / View y la entidad con su estado, quién y cuándo, el PDF y el ⋮.', 'EncabezadoFicha · tituloFicha · BotonDocumento'], ['Avisos', 'Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.', 'AvisosFicha'], ['Pie', 'Cancel y Save; en View, sólo Back.', 'FormFooter'], ['Procedimiento', 'Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.', 'ProcedimientoResumen · ProcedimientosVinculados'], ['Teeth & surface', 'Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).', 'ArcadaAnatomica · RuedaSuperficies'], ['Attachments', 'Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.', 'Adjuntos'], ['Credentials', 'Tipo, número y vencimiento del provider externo (New provider).', 'Credenciales'], ['Alta rápida', 'New laboratory y New provider, sin salir de la ficha.', 'NewLaboratoryDrawer · NewProviderDrawer']]} />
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Drawers,H as EditOrView,U as LabOrderDetails,X as NewProvider,K as Parts,R as Playground,W as PrescriptionDetails,G as ReferralDetails,Z as Specs,q as States,J as WithoutPermission,Q as __namedExportsOrder,L as default};