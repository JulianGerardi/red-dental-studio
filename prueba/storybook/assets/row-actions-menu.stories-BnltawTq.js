import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{g as n,u as r}from"./dropdown-menu-BtOKT77R.js";import{n as ee,t as te}from"./createLucideIcon-CKQsau6G.js";import{n as i,t as a}from"./ban-DzUN43VC.js";import{n as ne,t as o}from"./check-CIZB-Kh7.js";import{n as s,t as c}from"./circle-check-DT0AJh4j.js";import{n as re,t as l}from"./copy-dBXN8jQm.js";import{n as ie,t as ae}from"./log-in-Bht_mMM1.js";import{n as oe,t as u}from"./pencil-MjfcJKGT.js";import{n as d,t as f}from"./play-D5rjnK3i.js";import{n as p,t as m}from"./trash-2-DEp31W5F.js";import{n as h,t as g}from"./user-pen-B7I-9K7E.js";import{n as _,t as v}from"./user-x-BWs9nmMs.js";import{n as se,t as y}from"./x-7aN9gktO.js";import{a as b,c as x,i as S,l as C,n as w,o as T,r as E,s as ce}from"./row-actions-menu-DOgHGz_r.js";import{Xp as le,Yp as D}from"./iframe-ZzkMs1-u.js";import{a as O,d as k,f as ue,i as A,l as j,r as M,s as N,t as P,u as F}from"./kit-BQI-nggt.js";var I,L;function R(){return(R=e((()=>{ee(),I=[[`path`,{d:`m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71`,key:`yqzxt4`}],[`path`,{d:`m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71`,key:`4qinb0`}],[`line`,{x1:`8`,x2:`8`,y1:`2`,y2:`5`,key:`1041cp`}],[`line`,{x1:`2`,x2:`5`,y1:`8`,y2:`8`,key:`14m1p5`}],[`line`,{x1:`16`,x2:`16`,y1:`19`,y2:`22`,key:`rzdirn`}],[`line`,{x1:`19`,x2:`22`,y1:`16`,y2:`16`,key:`ox905f`}]],L=te(`unlink`,I)})))()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),le(),ne(),re(),oe(),d(),p(),h(),se(),R(),s(),_(),ie(),C(),n(),ue(),z=t(),B={"Appointment (Booked)":[{label:`Edit appointment`,icon:u},{label:`Edit patient`,icon:g},{label:`Check in`,icon:ae},{label:`No-show`,icon:v,motivo:`Available from the appointment time (10:30 AM).`},{label:`Cancel`,icon:y}],"Appointment (Waiting room)":[{label:`Edit appointment`,icon:u},{label:`Edit patient`,icon:g},{label:`Check out`,icon:c}],"Procedure (Planned)":[{label:`Edit`,icon:u},{label:`Start`,icon:f},{label:`Complete`,icon:o},{label:`Remove from visit`,icon:L},{label:`Remove from case`,icon:L},{label:`Delete`,icon:m}],Condition:[{label:`Edit`,icon:u},{label:`Monitor`,icon:D},{label:`Refer`,icon:f},{label:`Treated`,icon:o,motivo:`Link a Completed procedure first.`},{label:`Treated externally`,icon:o},{label:`No treatment needed`,icon:o},{label:`Patient declined`,icon:a},{label:`Delete`,icon:m}],Employee:[{label:`Edit`,icon:u},{label:`Disable clinical practitioner`,icon:v},{label:`Suspend`,icon:a},{label:`Terminate`,icon:y},{label:`Delete`,icon:m}],"Lab order":[{label:`Edit`,icon:u},{label:`Delivered`,icon:o},{label:`Delayed`,icon:D},{label:`Cancel`,icon:y},{label:`Delete`,icon:m}],"Fee schedule":[{label:`Edit`,icon:u},{label:`Duplicate`,icon:l},{label:`Compare fees`,icon:l},{label:`Archive`,icon:a}],"Nothing to do":[]},V={title:`Components/Actions/RowActionsMenu`,parameters:{layout:`padded`,docs:{jira:[`CON-4177`,`CON-1670`],decisionsFrom:`components/ui/row-actions-menu.tsx`,description:{component:["El **⋮ de acciones** de toda la app (`@/components/ui/row-actions-menu`): mismo botón, título *Actions*, ítems de 13 px con ícono gris de 16 px y ancho mínimo de 200 px. Ningún menú arma su ⋮ con `DropdownMenu` + `MoreVertical` a mano.",``,"- **Botoneras por entidad y estado** (README, 2026-12-01): `RowActionsItems` ordena las acciones en cuatro bloques, cada uno tras una línea: **acceso** (*Edit* siempre primero, sin *View*) · **avanzar** (los pasos del flujo; en Condition, los resultados en un bloque aparte) · **cerrar** (rojo, *Cancel* último) · **borrar** (*Remove* normal, *Delete* rojo y último). Un bloque sin acciones no se dibuja.","- **Gris con tooltip** (`motivo`) sólo cuando la acción corresponde al estado pero falta una condición; el tooltip dice cuál.",`- **Sin acciones:** *No actions available*, en vez de un menú vacío.`,`- **Textos con sólo la acción** (*Edit*, *Cancel*, *Delete*): la fila ya dice sobre qué se actúa. Sin "Mark as".`,``,`**Probalo:** en *Playground* elegí la entidad desde *Controls* y mirá cómo quedan los bloques, el rojo y el ítem gris.`].join(`
`)}}},args:{entity:`Appointment (Booked)`,label:`Sarah Stone`,open:!0},argTypes:{entity:{control:`select`,options:Object.keys(B),description:`Las acciones que da la app para esa entidad y estado.`},label:{control:`text`,description:`Nombre de la fila: lo lee el lector de pantalla ("Actions for …").`},open:{control:`boolean`,description:`Deja el menú abierto para verlo.`,table:{category:`Preview`}}}},H={controls:{disable:!0}},U=({entidad:e,abierto:t=!0,label:n=`Sarah Stone`})=>(0,z.jsx)(T,{label:n,abierto:t,children:(0,z.jsx)(b,{items:B[e]})}),W=({alto:e=300,children:t})=>(0,z.jsx)(`div`,{className:`flex justify-end pr-2`,style:{height:e},children:t}),G={render:e=>(0,z.jsx)(W,{alto:340,children:(0,z.jsx)(U,{entidad:e.entity,abierto:e.open,label:e.label},e.entity+e.open)})},K={parameters:H,render:()=>(0,z.jsxs)(A,{children:[(0,z.jsx)(P,{nota:`Un turno reservado del Dashboard: acceso, avanzar y cerrar; No-show gris hasta la hora del turno.`,children:(0,z.jsx)(W,{alto:260,children:(0,z.jsx)(U,{entidad:`Appointment (Booked)`})})}),(0,z.jsx)(F,{partes:[[`Trigger`,`El ⋮ de 28 px, sin caja; abierto queda con fondo gris para saber de qué fila es el menú.`,`DropdownMenuTrigger · ICONO_SUELTO`],[`Title`,`"Actions", 12 Semibold. Con más de una entidad, cada grupo lleva su subtítulo.`,`DropdownMenuLabel · RowActionsGroup`],[`Block`,`Acceso, avanzar, cerrar y borrar, cada uno tras una línea. Los arma bloqueDe() por la etiqueta.`,`RowActionsItems · porGrupo`],[`Item`,`Ícono gris de 16 px y texto de 13 px. Hover gris azulado.`,`DropdownMenuItem`],[`Red item`,`Cerrar (Cancel, Discard, Terminate…) y Delete. Hover rosado.`,`variant="destructive" · esRoja`],[`Blocked item`,`Válida en el estado pero le falta algo: gris y el tooltip dice qué.`,`ItemBloqueado · motivo`],[`Empty`,`Sin acciones en ese estado: "No actions available" en cursiva.`,`RowActionsEmpty`]]})]})},q=[[`Edit`,`Acceso`],[`Duplicate`,`Acceso`],[`Start`,`Avanzar`],[`Check in`,`Avanzar`],[`Archive`,`Avanzar`],[`Treated`,`Resultado (Condition)`],[`Discard`,`Cerrar`],[`No-show`,`Cerrar`],[`Cancel`,`Cerrar`],[`Remove from case`,`Borrar`],[`Delete`,`Borrar`]],J=[`Acceso`,`Avanzar`,`Resultado (Condition)`,`Cerrar`,`Borrar`],Y={parameters:H,render:()=>(0,z.jsxs)(A,{children:[(0,z.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,z.jsx)(O,{titulo:`Closed`,nota:`El ⋮ en reposo, al final de la fila.`,ancho:120,children:(0,z.jsx)(U,{entidad:`Employee`,abierto:!1})}),(0,z.jsx)(O,{titulo:`Hover on the trigger`,nota:`Fondo gris, como todo ícono suelto.`,ancho:120,children:(0,z.jsx)(M,{selector:`button`,estado:`hover`,children:(0,z.jsx)(U,{entidad:`Employee`,abierto:!1})})}),(0,z.jsx)(O,{titulo:`Focus (keyboard)`,nota:`Anillo dash-blue de 2 px.`,ancho:120,children:(0,z.jsx)(M,{selector:`button`,estado:`focus-visible`,children:(0,z.jsx)(U,{entidad:`Employee`,abierto:!1})})})]}),(0,z.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,z.jsx)(O,{titulo:`Open · four blocks`,nota:`Procedure en Planned: Remove desvincula (normal), Delete rojo y último.`,ancho:260,children:(0,z.jsx)(W,{alto:280,children:(0,z.jsx)(U,{entidad:`Procedure (Planned)`})})}),(0,z.jsx)(O,{titulo:`Blocked item (disabled)`,nota:`Treated sin procedimiento Completed: gris; el tooltip dice qué falta.`,ancho:260,children:(0,z.jsx)(W,{alto:340,children:(0,z.jsx)(U,{entidad:`Condition`})})}),(0,z.jsx)(O,{titulo:`Empty`,nota:`Ninguna acción en ese estado.`,ancho:260,children:(0,z.jsx)(W,{alto:120,children:(0,z.jsx)(U,{entidad:`Nothing to do`})})}),(0,z.jsx)(O,{titulo:`Groups`,nota:`Caso y tratamiento en un mismo ⋮: subtítulo por grupo, sólo si los dos tienen acciones.`,ancho:260,children:(0,z.jsx)(W,{alto:260,children:(0,z.jsxs)(T,{label:`Case 1`,abierto:!0,children:[(0,z.jsx)(S,{children:`Case`}),(0,z.jsx)(b,{items:[{label:`Edit`,icon:u},{label:`Present`,icon:f}]}),(0,z.jsx)(r,{}),(0,z.jsx)(S,{children:`Treatment`}),(0,z.jsx)(b,{items:[{label:`Delete`,icon:m}]})]})})})]}),(0,z.jsx)(P,{titulo:`Blocks by label`,nota:`bloqueDe() decide el bloque por la etiqueta y esRoja() el rojo. Leído del código: si cambia la regla, cambia esta tabla.`,children:(0,z.jsx)(j,{encabezado:[`Label`,`Expected`,`Block`,`Red`],minimo:480,children:q.map(([e,t])=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:e}),(0,z.jsx)(`td`,{children:t}),(0,z.jsx)(`td`,{children:J[ce(e)]}),(0,z.jsx)(`td`,{children:x(e)?`Yes`:`—`})]},e))})}),(0,z.jsx)(P,{titulo:`Pieces alone`,children:(0,z.jsxs)(`div`,{className:`flex flex-wrap gap-8`,children:[(0,z.jsx)(O,{titulo:`ItemBloqueado`,ancho:220,children:(0,z.jsx)(W,{alto:90,children:(0,z.jsx)(T,{label:`Pieza`,abierto:!0,children:(0,z.jsx)(w,{label:`No-show`,icon:v,motivo:`Available from the appointment time.`})})})}),(0,z.jsx)(O,{titulo:`RowActionsEmpty`,ancho:220,children:(0,z.jsx)(W,{alto:90,children:(0,z.jsx)(T,{label:`Pieza vacía`,abierto:!0,children:(0,z.jsx)(E,{children:`No actions available`})})})})]})})]})},X=(0,z.jsx)(U,{entidad:`Employee`,abierto:!1}),Z={parameters:H,render:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(N,{nota:`Medidas del ⋮ dibujado. El panel (portal) mide min. 200 px y max. 280 px; ítems de 13 px con ícono de 16 px y gap de 8.`,piezas:[{nombre:`Trigger`,selector:`button`,children:X}]}),(0,z.jsxs)(A,{children:[(0,z.jsx)(P,{titulo:`Colors`,children:(0,z.jsxs)(j,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Trigger open`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`surface-muted`})})]}),(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Item icon`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`ink-muted`})})]}),(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Item hover`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`accent`})})]}),(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Red item hover`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`dash-bad-bg`})})]}),(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Blocked item`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`ink-faint`})})]}),(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{className:`font-semibold`,children:`Tooltip`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(k,{nombre:`tooltip`})})]})]})}),(0,z.jsx)(P,{titulo:`Shared rules`,children:(0,z.jsxs)(`ul`,{className:`flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium`,children:[(0,z.jsxs)(`li`,{children:[`Ningún menú pone separadores ni `,(0,z.jsx)(`code`,{children:`variant="destructive"`}),` a mano: todo pasa por `,(0,z.jsx)(`code`,{children:`RowActionsItems`}),`.`]}),(0,z.jsx)(`li`,{children:`En reposo los ítems no tienen fondo; rojo sólo en cerrar y Delete.`}),(0,z.jsx)(`li`,{children:`El ⋮ va en la última columna de la fila (en tablet, fijo a la derecha cuando la tabla no entra).`})]})})]})]})},Q=[`Playground`,`Parts`,`States`,`Specs`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: a => <Espacio alto={340}><Menu key={a.entity + a.open} entidad={a.entity} abierto={a.open} label={a.label} /></Espacio>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="Un turno reservado del Dashboard: acceso, avanzar y cerrar; No-show gris hasta la hora del turno.">
        <Espacio alto={260}><Menu entidad="Appointment (Booked)" /></Espacio>
      </Bloque>
      <TablaPartes partes={[['Trigger', 'El ⋮ de 28 px, sin caja; abierto queda con fondo gris para saber de qué fila es el menú.', 'DropdownMenuTrigger · ICONO_SUELTO'], ['Title', '"Actions", 12 Semibold. Con más de una entidad, cada grupo lleva su subtítulo.', 'DropdownMenuLabel · RowActionsGroup'], ['Block', 'Acceso, avanzar, cerrar y borrar, cada uno tras una línea. Los arma bloqueDe() por la etiqueta.', 'RowActionsItems · porGrupo'], ['Item', 'Ícono gris de 16 px y texto de 13 px. Hover gris azulado.', 'DropdownMenuItem'], ['Red item', 'Cerrar (Cancel, Discard, Terminate…) y Delete. Hover rosado.', 'variant="destructive" · esRoja'], ['Blocked item', 'Válida en el estado pero le falta algo: gris y el tooltip dice qué.', 'ItemBloqueado · motivo'], ['Empty', 'Sin acciones en ese estado: "No actions available" en cursiva.', 'RowActionsEmpty']]} />
    </Lienzo>
}`,...K.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Parts,G as Playground,Z as Specs,Y as States,Q as __namedExportsOrder,V as default};