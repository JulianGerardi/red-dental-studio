import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{g as n,u as r}from"./dropdown-menu-DIHO2sSu.js";import{n as ee,t as i}from"./createLucideIcon-CKQsau6G.js";import{n as a,t as o}from"./ban-DzUN43VC.js";import{n as te,t as s}from"./check-CIZB-Kh7.js";import{n as ne,t as re}from"./circle-check-DT0AJh4j.js";import{n as ie,t as ae}from"./circle-x-BbcHDHjN.js";import{n as oe,t as se}from"./clock-CvSd1j8k.js";import{n as ce,t as c}from"./copy-dBXN8jQm.js";import{n as le,t as ue}from"./eye-CsJuf43x.js";import{n as de,t as fe}from"./file-text-CVr5Fahc.js";import{n as pe,t as me}from"./log-in-Bht_mMM1.js";import{n as he,t as l}from"./package-check-OPrLoB-s.js";import{n as u,t as d}from"./pencil-MjfcJKGT.js";import{n as f,t as p}from"./play-D5rjnK3i.js";import{n as ge,t as m}from"./send-8zxCuNWS.js";import{n as _e,t as h}from"./trash-2-DEp31W5F.js";import{n as ve,t as g}from"./user-pen-B7I-9K7E.js";import{n as ye,t as _}from"./user-x-BWs9nmMs.js";import{n as be,t as v}from"./x-7aN9gktO.js";import{a as y,c as xe,i as b,l as x,n as S,o as C,r as w,s as T}from"./row-actions-menu-CGxHbfs5.js";import{om as E,sm as D}from"./iframe-UQwst-oe.js";import{a as O,d as k,f as A,i as j,l as M,r as N,s as Se,t as P,u as Ce}from"./kit-BQI-nggt.js";import{i as we,r as Te}from"./play-Dr1R_I1D.js";var F,I;function L(){return(L=e((()=>{ee(),F=[[`path`,{d:`m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71`,key:`yqzxt4`}],[`path`,{d:`m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71`,key:`4qinb0`}],[`line`,{x1:`8`,x2:`8`,y1:`2`,y2:`5`,key:`1041cp`}],[`line`,{x1:`2`,x2:`5`,y1:`8`,y2:`8`,key:`14m1p5`}],[`line`,{x1:`16`,x2:`16`,y1:`19`,y2:`22`,key:`rzdirn`}],[`line`,{x1:`19`,x2:`22`,y1:`16`,y2:`16`,key:`ox905f`}]],I=i(`unlink`,F)})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),D(),te(),ie(),ce(),le(),de(),he(),oe(),u(),f(),ge(),_e(),ve(),be(),L(),ne(),ye(),pe(),Te(),x(),n(),A(),R=t(),z={"Referral (no permission)":[{label:`Edit`,icon:d},{label:`Request`,icon:m,motivo:`You do not have permission to request this referral.`},{label:`Cancel`,icon:v,motivo:`You do not have permission to cancel this referral.`},{label:`Delete`,icon:h,motivo:`You do not have permission to delete this referral.`}],"Appointment (Booked)":[{label:`Edit appointment`,icon:d},{label:`Edit patient`,icon:g},{label:`Check in`,icon:me},{label:`No-show`,icon:_,motivo:`Available from the appointment time (10:30 AM).`},{label:`Cancel`,icon:v}],"Appointment (Waiting room)":[{label:`Edit appointment`,icon:d},{label:`Edit patient`,icon:g},{label:`Check out`,icon:re}],"Procedure (Planned)":[{label:`Edit`,icon:d},{label:`Start`,icon:p},{label:`Complete`,icon:s},{label:`Remove from visit`,icon:I},{label:`Remove from case`,icon:I},{label:`Delete`,icon:h}],Condition:[{label:`Edit`,icon:d},{label:`Monitor`,icon:E},{label:`Refer`,icon:p},{label:`Treated`,icon:s,motivo:`Link a Completed procedure first.`},{label:`Treated externally`,icon:s},{label:`No treatment needed`,icon:s},{label:`Patient declined`,icon:o},{label:`Delete`,icon:h}],Employee:[{label:`Edit`,icon:d},{label:`Disable clinical practitioner`,icon:_},{label:`Suspend`,icon:o},{label:`Terminate`,icon:v},{label:`Delete`,icon:h}],"Lab order (Pending)":[{label:`Edit`,icon:d},{label:`Request`,icon:m},{label:`Cancel`,icon:o},{label:`Delete`,icon:h}],"Lab order (Requested)":[{label:`View`,icon:ue},{label:`View PDF`,icon:fe},{label:`Delivered`,icon:l},{label:`Delayed`,icon:se},{label:`Reject`,icon:ae},{label:`Cancel`,icon:o}],"Fee schedule":[{label:`Edit`,icon:d},{label:`Duplicate`,icon:c},{label:`Compare fees`,icon:c},{label:`Archive`,icon:o}],"Nothing to do":[]},B={title:`Components/Actions/RowActionsMenu`,parameters:{layout:`padded`,docs:{jira:[`CON-4177`,`CON-1670`],decisionsFrom:`components/ui/row-actions-menu.tsx`,description:{component:["El **⋮ de acciones** de toda la app (`@/components/ui/row-actions-menu`): mismo botón, título *Actions*, ítems de 13 px con ícono gris de 16 px y ancho mínimo de 200 px. Ningún menú arma su ⋮ con `DropdownMenu` + `MoreVertical` a mano.",``,"- **Botoneras por entidad y estado** (README, 2026-12-01): `RowActionsItems` ordena las acciones en cuatro bloques, cada uno tras una línea: **acceso** (*Edit* o *View*, siempre primero) · **avanzar** (los pasos del flujo; en Condition, los resultados en un bloque aparte) · **cerrar** (rojo, *Cancel* último) · **borrar** (*Remove* normal, *Delete* rojo y último). Un bloque sin acciones no se dibuja.",`- **Edit o View** (README, 2026-12-26): *Edit* (lápiz) si el registro se puede modificar; si ya no, *View* (ojo) en el mismo lugar y siempre habilitado. Nunca los dos juntos. *View* abre la misma ficha en sólo lectura, sin *Save*. Hoy: Lab order, Prescription y Referral fuera de *Pending*.`,"- **Gris con tooltip** (`motivo`) sólo cuando la acción corresponde al estado pero falta una condición o el permiso; el tooltip dice cuál. Sin permiso, *Edit* queda: abre la ficha de sólo lectura (Patterns / Permissions, CON-4218, CON-4131).","- **Permisos al abrir** (`cargar`): el ⋮ muestra un spinner mientras llegan y el menú se abre solo; si fallan, toast de error y se reintenta al volver a tocarlo.",`- **Sin acciones:** *No actions available*, en vez de un menú vacío.`,`- **Textos con sólo la acción** (*Edit*, *Cancel*, *Delete*): la fila ya dice sobre qué se actúa. Sin "Mark as".`,``,`**Probalo:** en *Playground* elegí la entidad desde *Controls* y mirá cómo quedan los bloques, el rojo y el ítem gris.`].join(`
`)}}},args:{entity:`Appointment (Booked)`,label:`Sarah Stone`,open:!0},argTypes:{entity:{control:`select`,options:Object.keys(z),description:`Las acciones que da la app para esa entidad y estado.`},label:{control:`text`,description:`Nombre de la fila: lo lee el lector de pantalla ("Actions for …").`},open:{control:`boolean`,description:`Deja el menú abierto para verlo.`,table:{category:`Preview`}}}},V={controls:{disable:!0}},H=({entidad:e,abierto:t=!0,label:n=`Sarah Stone`})=>(0,R.jsx)(C,{label:n,abierto:t,children:(0,R.jsx)(y,{items:z[e]})}),U=({alto:e=300,children:t})=>(0,R.jsx)(`div`,{className:`flex justify-end pr-2`,style:{height:e},children:t}),W={render:e=>(0,R.jsx)(U,{alto:340,children:(0,R.jsx)(H,{entidad:e.entity,abierto:e.open,label:e.label},e.entity+e.open)})},G={parameters:V,render:()=>(0,R.jsxs)(j,{children:[(0,R.jsx)(P,{nota:`Un turno reservado del Dashboard: acceso, avanzar y cerrar; No-show gris hasta la hora del turno.`,children:(0,R.jsx)(U,{alto:260,children:(0,R.jsx)(H,{entidad:`Appointment (Booked)`})})}),(0,R.jsx)(Ce,{partes:[[`Trigger`,`El ⋮ de 28 px, sin caja; abierto queda con fondo gris para saber de qué fila es el menú.`,`DropdownMenuTrigger · ICONO_SUELTO`],[`Title`,`"Actions", 12 Semibold. Con más de una entidad, cada grupo lleva su subtítulo.`,`DropdownMenuLabel · RowActionsGroup`],[`Block`,`Acceso, avanzar, cerrar y borrar, cada uno tras una línea. Los arma bloqueDe() por la etiqueta.`,`RowActionsItems · porGrupo`],[`Item`,`Ícono gris de 16 px y texto de 13 px. Hover gris azulado.`,`DropdownMenuItem`],[`Red item`,`Cerrar (Cancel, Discard, Terminate…) y Delete. Hover rosado.`,`variant="destructive" · esRoja`],[`Blocked item`,`Válida en el estado pero le falta algo: gris y el tooltip dice qué.`,`ItemBloqueado · motivo`],[`Empty`,`Sin acciones en ese estado: "No actions available" en cursiva.`,`RowActionsEmpty`],[`Loading permissions`,`Spinner en el ⋮ mientras llegan los permisos de la fila (aria-busy); después se abre solo.`,`cargar · DataTable rowActionsLoad`]]})]})},K=[[`Edit`,`Acceso`],[`View`,`Acceso`],[`View PDF`,`Acceso`],[`Duplicate`,`Acceso`],[`Start`,`Avanzar`],[`Check in`,`Avanzar`],[`Archive`,`Avanzar`],[`Treated`,`Resultado (Condition)`],[`Discard`,`Cerrar`],[`No-show`,`Cerrar`],[`Cancel`,`Cerrar`],[`Remove from case`,`Borrar`],[`Delete`,`Borrar`]],q=[`Acceso`,`Avanzar`,`Resultado (Condition)`,`Cerrar`,`Borrar`],J={parameters:V,render:()=>(0,R.jsxs)(j,{children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,R.jsx)(O,{titulo:`Closed`,nota:`El ⋮ en reposo, al final de la fila.`,ancho:120,children:(0,R.jsx)(H,{entidad:`Employee`,abierto:!1})}),(0,R.jsx)(O,{titulo:`Hover on the trigger`,nota:`Fondo gris, como todo ícono suelto.`,ancho:120,children:(0,R.jsx)(N,{selector:`button`,estado:`hover`,children:(0,R.jsx)(H,{entidad:`Employee`,abierto:!1})})}),(0,R.jsx)(O,{titulo:`Focus (keyboard)`,nota:`Anillo dash-blue de 2 px.`,ancho:120,children:(0,R.jsx)(N,{selector:`button`,estado:`focus-visible`,children:(0,R.jsx)(H,{entidad:`Employee`,abierto:!1})})})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,R.jsx)(O,{titulo:`Open · four blocks`,nota:`Procedure en Planned: Remove desvincula (normal), Delete rojo y último.`,ancho:260,children:(0,R.jsx)(U,{alto:280,children:(0,R.jsx)(H,{entidad:`Procedure (Planned)`})})}),(0,R.jsx)(O,{titulo:`Blocked item (disabled)`,nota:`Treated sin procedimiento Completed: gris; el tooltip dice qué falta.`,ancho:260,children:(0,R.jsx)(U,{alto:340,children:(0,R.jsx)(H,{entidad:`Condition`})})}),(0,R.jsx)(O,{titulo:`Without permission`,nota:`Referral en Riverside Care: Edit queda; el resto, gris con el motivo del backend.`,ancho:260,children:(0,R.jsx)(U,{alto:240,children:(0,R.jsx)(H,{entidad:`Referral (no permission)`})})}),(0,R.jsx)(O,{titulo:`Empty`,nota:`Ninguna acción en ese estado.`,ancho:260,children:(0,R.jsx)(U,{alto:120,children:(0,R.jsx)(H,{entidad:`Nothing to do`})})}),(0,R.jsx)(O,{titulo:`Groups`,nota:`Caso y tratamiento en un mismo ⋮: subtítulo por grupo, sólo si los dos tienen acciones.`,ancho:260,children:(0,R.jsx)(U,{alto:260,children:(0,R.jsxs)(C,{label:`Case 1`,abierto:!0,children:[(0,R.jsx)(b,{children:`Case`}),(0,R.jsx)(y,{items:[{label:`Edit`,icon:d},{label:`Present`,icon:p}]}),(0,R.jsx)(r,{}),(0,R.jsx)(b,{children:`Treatment`}),(0,R.jsx)(y,{items:[{label:`Delete`,icon:h}]})]})})})]}),(0,R.jsx)(P,{titulo:`Edit or View`,nota:`Si el registro se puede modificar, Edit; si ya no, View en el mismo lugar. Nunca los dos juntos.`,children:(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,R.jsx)(O,{titulo:`Editable record`,nota:`Lab order en Pending: Edit primero, con el lápiz.`,ancho:260,children:(0,R.jsx)(U,{alto:240,children:(0,R.jsx)(H,{entidad:`Lab order (Pending)`})})}),(0,R.jsx)(O,{titulo:`Read-only record`,nota:`Lab order en Requested: View ocupa el lugar de Edit, con el ojo; View PDF, segundo.`,ancho:260,children:(0,R.jsx)(U,{alto:300,children:(0,R.jsx)(H,{entidad:`Lab order (Requested)`})})})]})}),(0,R.jsx)(P,{titulo:`Blocks by label`,nota:`bloqueDe() decide el bloque por la etiqueta y esRoja() el rojo. Leído del código: si cambia la regla, cambia esta tabla.`,children:(0,R.jsx)(M,{encabezado:[`Label`,`Expected`,`Block`,`Red`],minimo:480,children:K.map(([e,t])=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:e}),(0,R.jsx)(`td`,{children:t}),(0,R.jsx)(`td`,{children:q[T(e)]}),(0,R.jsx)(`td`,{children:xe(e)?`Yes`:`—`})]},e))})}),(0,R.jsx)(P,{titulo:`Pieces alone`,children:(0,R.jsxs)(`div`,{className:`flex flex-wrap gap-8`,children:[(0,R.jsx)(O,{titulo:`ItemBloqueado`,ancho:220,children:(0,R.jsx)(U,{alto:90,children:(0,R.jsx)(C,{label:`Pieza`,abierto:!0,children:(0,R.jsx)(S,{label:`No-show`,icon:_,motivo:`Available from the appointment time.`})})})}),(0,R.jsx)(O,{titulo:`RowActionsEmpty`,ancho:220,children:(0,R.jsx)(U,{alto:90,children:(0,R.jsx)(C,{label:`Pieza vacía`,abierto:!0,children:(0,R.jsx)(w,{children:`No actions available`})})})})]})})]})},Y={name:`Loading permissions`,parameters:V,render:()=>(0,R.jsx)(U,{alto:80,children:(0,R.jsx)(C,{label:`Referral to Dr. Priya Shah`,cargar:()=>new Promise(()=>{}),children:(0,R.jsx)(y,{items:z[`Referral (no permission)`]})})}),play:we(/^Actions for Referral/)},X=(0,R.jsx)(H,{entidad:`Employee`,abierto:!1}),Z={parameters:V,render:()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Se,{nota:`Medidas del ⋮ dibujado. El panel (portal) mide min. 200 px y max. 280 px; ítems de 13 px con ícono de 16 px y gap de 8.`,piezas:[{nombre:`Trigger`,selector:`button`,children:X}]}),(0,R.jsxs)(j,{children:[(0,R.jsx)(P,{titulo:`Colors`,children:(0,R.jsxs)(M,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Trigger open`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`surface-muted`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Item icon`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`ink-muted`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Item hover`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`accent`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Red item hover`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`dash-bad-bg`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Blocked item`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`ink-faint`})})]}),(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{className:`font-semibold`,children:`Tooltip`}),(0,R.jsx)(`td`,{children:(0,R.jsx)(k,{nombre:`tooltip`})})]})]})}),(0,R.jsx)(P,{titulo:`Shared rules`,children:(0,R.jsxs)(`ul`,{className:`flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium`,children:[(0,R.jsxs)(`li`,{children:[`Ningún menú pone separadores ni `,(0,R.jsx)(`code`,{children:`variant="destructive"`}),` a mano: todo pasa por `,(0,R.jsx)(`code`,{children:`RowActionsItems`}),`.`]}),(0,R.jsx)(`li`,{children:`En reposo los ítems no tienen fondo; rojo sólo en cerrar y Delete.`}),(0,R.jsx)(`li`,{children:`El ⋮ va en la última columna de la fila (en tablet, fijo a la derecha cuando la tabla no entra).`})]})})]})]})},Q=[`Playground`,`Parts`,`States`,`LoadingPermissions`,`Specs`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: a => <Espacio alto={340}><Menu key={a.entity + a.open} entidad={a.entity} abierto={a.open} label={a.label} /></Espacio>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="Un turno reservado del Dashboard: acceso, avanzar y cerrar; No-show gris hasta la hora del turno.">
        <Espacio alto={260}><Menu entidad="Appointment (Booked)" /></Espacio>
      </Bloque>
      <TablaPartes partes={[['Trigger', 'El ⋮ de 28 px, sin caja; abierto queda con fondo gris para saber de qué fila es el menú.', 'DropdownMenuTrigger · ICONO_SUELTO'], ['Title', '"Actions", 12 Semibold. Con más de una entidad, cada grupo lleva su subtítulo.', 'DropdownMenuLabel · RowActionsGroup'], ['Block', 'Acceso, avanzar, cerrar y borrar, cada uno tras una línea. Los arma bloqueDe() por la etiqueta.', 'RowActionsItems · porGrupo'], ['Item', 'Ícono gris de 16 px y texto de 13 px. Hover gris azulado.', 'DropdownMenuItem'], ['Red item', 'Cerrar (Cancel, Discard, Terminate…) y Delete. Hover rosado.', 'variant="destructive" · esRoja'], ['Blocked item', 'Válida en el estado pero le falta algo: gris y el tooltip dice qué.', 'ItemBloqueado · motivo'], ['Empty', 'Sin acciones en ese estado: "No actions available" en cursiva.', 'RowActionsEmpty'], ['Loading permissions', 'Spinner en el ⋮ mientras llegan los permisos de la fila (aria-busy); después se abre solo.', 'cargar · DataTable rowActionsLoad']]} />
    </Lienzo>
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Closed" nota="El ⋮ en reposo, al final de la fila." ancho={120}>
          <Menu entidad="Employee" abierto={false} />
        </Muestra>
        <Muestra titulo="Hover on the trigger" nota="Fondo gris, como todo ícono suelto." ancho={120}>
          <Forzar selector="button" estado="hover"><Menu entidad="Employee" abierto={false} /></Forzar>
        </Muestra>
        <Muestra titulo="Focus (keyboard)" nota="Anillo dash-blue de 2 px." ancho={120}>
          <Forzar selector="button" estado="focus-visible"><Menu entidad="Employee" abierto={false} /></Forzar>
        </Muestra>
      </div>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Open · four blocks" nota="Procedure en Planned: Remove desvincula (normal), Delete rojo y último." ancho={260}>
          <Espacio alto={280}><Menu entidad="Procedure (Planned)" /></Espacio>
        </Muestra>
        <Muestra titulo="Blocked item (disabled)" nota="Treated sin procedimiento Completed: gris; el tooltip dice qué falta." ancho={260}>
          <Espacio alto={340}><Menu entidad="Condition" /></Espacio>
        </Muestra>
        <Muestra titulo="Without permission" nota="Referral en Riverside Care: Edit queda; el resto, gris con el motivo del backend." ancho={260}>
          <Espacio alto={240}><Menu entidad="Referral (no permission)" /></Espacio>
        </Muestra>
        <Muestra titulo="Empty" nota="Ninguna acción en ese estado." ancho={260}>
          <Espacio alto={120}><Menu entidad="Nothing to do" /></Espacio>
        </Muestra>
        <Muestra titulo="Groups" nota="Caso y tratamiento en un mismo ⋮: subtítulo por grupo, sólo si los dos tienen acciones." ancho={260}>
          <Espacio alto={260}>
            <RowActionsMenu label="Case 1" abierto>
              <RowActionsGroup>Case</RowActionsGroup>
              <RowActionsItems items={[{
              label: 'Edit',
              icon: Pencil
            }, {
              label: 'Present',
              icon: Play
            }]} />
              <DropdownMenuSeparator />
              <RowActionsGroup>Treatment</RowActionsGroup>
              <RowActionsItems items={[{
              label: 'Delete',
              icon: Trash2
            }]} />
            </RowActionsMenu>
          </Espacio>
        </Muestra>
      </div>
      <Bloque titulo="Edit or View" nota="Si el registro se puede modificar, Edit; si ya no, View en el mismo lugar. Nunca los dos juntos.">
        <div className="flex flex-wrap items-start gap-8">
          <Muestra titulo="Editable record" nota="Lab order en Pending: Edit primero, con el lápiz." ancho={260}>
            <Espacio alto={240}><Menu entidad="Lab order (Pending)" /></Espacio>
          </Muestra>
          <Muestra titulo="Read-only record" nota="Lab order en Requested: View ocupa el lugar de Edit, con el ojo; View PDF, segundo." ancho={260}>
            <Espacio alto={300}><Menu entidad="Lab order (Requested)" /></Espacio>
          </Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Blocks by label" nota="bloqueDe() decide el bloque por la etiqueta y esRoja() el rojo. Leído del código: si cambia la regla, cambia esta tabla.">
        <Tabla encabezado={['Label', 'Expected', 'Block', 'Red']} minimo={480}>
          {FILAS_BLOQUES.map(([l, esperado]) => <tr key={l}>
              <td className="font-semibold">{l}</td>
              <td>{esperado}</td>
              <td>{NOMBRE_BLOQUE[bloqueDe(l)]}</td>
              <td>{esRoja(l) ? 'Yes' : '—'}</td>
            </tr>)}
        </Tabla>
      </Bloque>
      <Bloque titulo="Pieces alone">
        <div className="flex flex-wrap gap-8">
          <Muestra titulo="ItemBloqueado" ancho={220}>
            <Espacio alto={90}><RowActionsMenu label="Pieza" abierto><ItemBloqueado label="No-show" icon={UserX} motivo="Available from the appointment time." /></RowActionsMenu></Espacio>
          </Muestra>
          <Muestra titulo="RowActionsEmpty" ancho={220}>
            <Espacio alto={90}><RowActionsMenu label="Pieza vacía" abierto><RowActionsEmpty>No actions available</RowActionsEmpty></RowActionsMenu></Espacio>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Loading permissions',
  parameters: sinControles,
  render: () => <Espacio alto={80}>
      <RowActionsMenu label="Referral to Dr. Priya Shah" cargar={() => new Promise(() => {})}>
        <RowActionsItems items={ENTIDADES['Referral (no permission)']} />
      </RowActionsMenu>
    </Espacio>,
  play: pulsar(/^Actions for Referral/)
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas nota="Medidas del ⋮ dibujado. El panel (portal) mide min. 200 px y max. 280 px; ítems de 13 px con ícono de 16 px y gap de 8." piezas={[{
      nombre: 'Trigger',
      selector: 'button',
      children: trigger
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Trigger open</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Item icon</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Item hover</td><td><Token nombre="accent" /></td></tr>
            <tr><td className="font-semibold">Red item hover</td><td><Token nombre="dash-bad-bg" /></td></tr>
            <tr><td className="font-semibold">Blocked item</td><td><Token nombre="ink-faint" /></td></tr>
            <tr><td className="font-semibold">Tooltip</td><td><Token nombre="tooltip" /></td></tr>
          </Tabla>
        </Bloque>
        <Bloque titulo="Shared rules">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
            <li>Ningún menú pone separadores ni <code>variant="destructive"</code> a mano: todo pasa por <code>RowActionsItems</code>.</li>
            <li>En reposo los ítems no tienen fondo; rojo sólo en cerrar y Delete.</li>
            <li>El ⋮ va en la última columna de la fila (en tablet, fijo a la derecha cuando la tabla no entra).</li>
          </ul>
        </Bloque>
      </Lienzo>
    </>
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as LoadingPermissions,G as Parts,W as Playground,Z as Specs,J as States,Q as __namedExportsOrder,B as default};