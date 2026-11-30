import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,g as i}from"./dropdown-menu-DUepX-bB.js";import{g as a,h as o,r as s,s as c}from"./Assignments-CbT7fsNu.js";import{a as l,r as u}from"./button-CTFqj8Pa.js";import{a as d,i as f,r as p,s as m,t as h}from"./ListaEditor-Cob0p5S7.js";import{R as g,t as _}from"./finanzas-B1jUTuGm.js";import{f as v,i as y,n as b,o as x,s as S,t as C,u as w}from"./kit-Di92TvVK.js";import{n as T,t as E}from"./finanzasStore-BG1w7wY1.js";import{n as D,r as O}from"./roles-Cb2FR7-u.js";import{i as k,n as A,r as j,t as M}from"./RoleCard-BIDs-gbV.js";function N(){let[e,t]=(0,F.useState)(``),[n,r]=(0,F.useState)(_[0].id),i=_.filter(t=>t.nombre.toLowerCase().includes(e.toLowerCase()));return(0,I.jsxs)(`div`,{className:`grid max-w-[1000px] gap-4 md:grid-cols-[320px_1fr]`,children:[(0,I.jsx)(f,{titulo:`Fee schedules`,q:e,onQ:t,placeholder:`Search fee schedules`,vacio:!i.length,children:i.map(e=>(0,I.jsx)(p,{nombre:e.nombre,activo:e.estado===`Active`,elegido:e.id===n,onElegir:()=>r(e.id),onAlternar:R,onBorrar:R},e.id))}),(0,I.jsxs)(`div`,{className:`flex flex-col gap-4 rounded-lg bg-surface p-5 shadow-panel`,children:[(0,I.jsx)(h,{titulo:_.find(e=>e.id===n)?.nombre??``,activo:!0}),(0,I.jsx)(`p`,{className:`m-0 text-[13px] text-ink-muted`,children:`The editor of the chosen item.`}),(0,I.jsx)(d,{onCancelar:R,onGuardar:R})]})]})}function P({readOnly:e}){let[t,n]=(0,F.useState)(D[0].permisos.slice(0,5));return(0,I.jsx)(j,{value:t,onChange:n,readOnly:e})}var F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{F=t(),l(),i(),v(),g(),T(),O(),c(),a(),m(),k(),A(),I=n(),L={title:`Modules/Settings/List and editor`,parameters:{layout:`padded`,docs:{jira:[`CON-3130`,`CON-3131`,`CON-3411`,`CON-4065`,`CON-57`,`CON-1151`,`CON-1369`,`CON-497`,`CON-1108`],description:{component:["**Lista y editor en una pantalla** (Consents, Fee schedules, Coverage tables): el panel de la izquierda (`PanelLista`, con buscador, Filter y pestañas), cada ítem (`ItemLista`: nombre, ⋮, estado y datos), el título del editor con el **nombre del ítem elegido** y su estado (`EncabezadoEditor`) y el pie fijo (`PieEditor`). El rastro y el H1 terminan en la sección; el panel **no lleva título propio** (repetiría el de la página, README *Regla corregida*, 2026-11-30): `titulo` queda como nombre accesible.",``,"**Billing** (`BillingHeader`): título, la acción de la sección y debajo *Fee schedules · Carriers · Coverage tables* con `TabLinks`. **Assignments** de un fee schedule: Locations, Insurance plans, Providers y Patients con *Remove*.",``,'**Roles:** cada rol en una card (`RoleCard`) con su estado, *System role*, permisos y Updated; la página del rol (`/settings/roles/:id`, también *New role* y *Duplicate*; el drawer de antes se borró) con los permisos por categoría (`PermissionsPicker`: plegable, "3/12" y *All permissions*). Un rol del sistema es sólo lectura (CON-4065).',``,`**Probalo:** en *Playground* buscá y elegí un ítem; en *Roles* tildá permisos.`].join(`
`)}}}},R=()=>{},z={render:()=>(0,I.jsx)(N,{})},B={render:()=>(0,I.jsxs)(y,{children:[(0,I.jsx)(C,{titulo:`Parts`,children:(0,I.jsx)(w,{partes:[[`Panel de la lista`,`Buscador sm, Filter y pestañas opcionales, la lista con scroll y el vacío. Sin título visible: titulo es el nombre accesible.`,`PanelLista`],[`Ítem`,`Nombre y ⋮ (Activate / Deactivate, Delete en rojo), estado y datos; elegido con TARJETA_SELECCIONADA.`,`ItemLista`],[`Título del editor`,`El nombre del ítem o New …, con su estado al lado.`,`EncabezadoEditor`],[`Pie del editor`,`Fijo abajo: Preview a la izquierda, Cancel y Save a la derecha.`,`PieEditor`],[`Billing`,`Título, acción y las tres secciones como TabLinks.`,`BillingHeader`],[`Roles`,`Card del rol y los permisos por categoría.`,`RoleCard · PermissionsPicker`]]})}),(0,I.jsx)(C,{titulo:`Billing header`,children:(0,I.jsx)(o,{accion:(0,I.jsx)(u,{size:`md`,children:`New fee schedule`})})})]})},V={render:()=>(0,I.jsxs)(y,{children:[(0,I.jsx)(C,{titulo:`Items`,children:(0,I.jsxs)(`div`,{className:`flex max-w-[320px] flex-col gap-2`,children:[(0,I.jsx)(b,{rotulo:`Selected`,children:(0,I.jsx)(p,{nombre:`UCR - Red`,activo:!0,elegido:!0,onElegir:R,estado:{nombre:`Default`,tono:`info`}})}),(0,I.jsx)(b,{rotulo:`Inactive`,children:(0,I.jsx)(p,{nombre:`PPO Premium`,activo:!1,elegido:!1,onElegir:R})}),(0,I.jsx)(b,{rotulo:`Blocked (reason)`,children:(0,I.jsx)(p,{nombre:`Standard`,activo:!0,elegido:!1,onElegir:R,bloqueado:`Assigned to 3 locations.`})})]})}),(0,I.jsx)(C,{titulo:`Empty list`,children:(0,I.jsx)(`div`,{className:`w-[320px]`,children:(0,I.jsx)(f,{titulo:`Consents`,q:`zzz`,onQ:R,placeholder:`Search templates`,vacio:!0,children:null})})}),(0,I.jsx)(C,{titulo:`Editor footer`,children:(0,I.jsxs)(x,{children:[(0,I.jsx)(b,{rotulo:`Save disabled (no changes)`,children:(0,I.jsx)(`div`,{className:`w-[520px]`,children:(0,I.jsx)(d,{onCancelar:R,onGuardar:R,guardarDeshabilitado:!0})})}),(0,I.jsx)(b,{rotulo:`Publish`,children:(0,I.jsx)(`div`,{className:`w-[520px]`,children:(0,I.jsx)(d,{onCancelar:R,onGuardar:R,etiquetaGuardar:`Publish`,izquierda:(0,I.jsx)(u,{variant:`secondary`,size:`lg`,children:`Preview`})})})})]})})]})},H={render:()=>(0,I.jsx)(S,{piezas:[{nombre:`PanelLista`,selector:`section`,children:(0,I.jsx)(f,{titulo:`Fee schedules`,q:``,onQ:R,placeholder:`Search fee schedules`,vacio:!1,children:(0,I.jsx)(p,{nombre:`UCR - Red`,activo:!0,elegido:!1,onElegir:R})})},{nombre:`ItemLista`,selector:`li`,children:(0,I.jsx)(`ul`,{className:`m-0 list-none p-0`,children:(0,I.jsx)(p,{nombre:`UCR - Red`,activo:!0,elegido:!0,onElegir:R,estado:{nombre:`Default`,tono:`info`}})})},{nombre:`EncabezadoEditor`,selector:`h2`,children:(0,I.jsx)(h,{titulo:`UCR - Red`,activo:!0})}]})},U={render:()=>(0,I.jsx)(E,{children:(0,I.jsx)(`div`,{className:`max-w-[900px]`,children:(0,I.jsx)(s,{arancel:_[0]})})})},W={render:()=>(0,I.jsxs)(y,{children:[(0,I.jsx)(C,{titulo:`Role cards`,children:(0,I.jsx)(`div`,{className:`grid max-w-[900px] gap-4 sm:grid-cols-2`,children:D.slice(0,2).map(e=>(0,I.jsx)(M,{rol:e,to:`/settings/roles/${e.id}`,acciones:(0,I.jsx)(r,{children:`Duplicate`})},e.id))})}),(0,I.jsx)(C,{titulo:`Permissions`,children:(0,I.jsx)(`div`,{className:`max-w-[640px]`,children:(0,I.jsx)(P,{})})}),(0,I.jsx)(C,{titulo:`Permissions, system role (read only)`,children:(0,I.jsx)(`div`,{className:`max-w-[640px]`,children:(0,I.jsx)(P,{readOnly:!0})})})]})},G=[`Playground`,`Parts`,`States`,`Specs`,`Assignments`,`Roles`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <Lista />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Panel de la lista', 'Buscador sm, Filter y pestañas opcionales, la lista con scroll y el vacío. Sin título visible: titulo es el nombre accesible.', 'PanelLista'], ['Ítem', 'Nombre y ⋮ (Activate / Deactivate, Delete en rojo), estado y datos; elegido con TARJETA_SELECCIONADA.', 'ItemLista'], ['Título del editor', 'El nombre del ítem o New …, con su estado al lado.', 'EncabezadoEditor'], ['Pie del editor', 'Fijo abajo: Preview a la izquierda, Cancel y Save a la derecha.', 'PieEditor'], ['Billing', 'Título, acción y las tres secciones como TabLinks.', 'BillingHeader'], ['Roles', 'Card del rol y los permisos por categoría.', 'RoleCard · PermissionsPicker']]} />
      </Bloque>
      <Bloque titulo="Billing header"><BillingHeader accion={<Button size="md">New fee schedule</Button>} /></Bloque>
    </Lienzo>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <Lienzo>
      <Bloque titulo="Items">
        <div className="flex max-w-[320px] flex-col gap-2">
          <ConRotulo rotulo="Selected"><ItemLista nombre="UCR - Red" activo elegido onElegir={nada} estado={{
            nombre: 'Default',
            tono: 'info'
          }} /></ConRotulo>
          <ConRotulo rotulo="Inactive"><ItemLista nombre="PPO Premium" activo={false} elegido={false} onElegir={nada} /></ConRotulo>
          <ConRotulo rotulo="Blocked (reason)"><ItemLista nombre="Standard" activo elegido={false} onElegir={nada} bloqueado="Assigned to 3 locations." /></ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Empty list"><div className="w-[320px]"><PanelLista titulo="Consents" q="zzz" onQ={nada} placeholder="Search templates" vacio>{null}</PanelLista></div></Bloque>
      <Bloque titulo="Editor footer">
        <Muestras>
          <ConRotulo rotulo="Save disabled (no changes)"><div className="w-[520px]"><PieEditor onCancelar={nada} onGuardar={nada} guardarDeshabilitado /></div></ConRotulo>
          <ConRotulo rotulo="Publish"><div className="w-[520px]"><PieEditor onCancelar={nada} onGuardar={nada} etiquetaGuardar="Publish" izquierda={<Button variant="secondary" size="lg">Preview</Button>} /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <SpecsMedidas piezas={[{
    nombre: 'PanelLista',
    selector: 'section',
    children: <PanelLista titulo="Fee schedules" q="" onQ={nada} placeholder="Search fee schedules" vacio={false}><ItemLista nombre="UCR - Red" activo elegido={false} onElegir={nada} /></PanelLista>
  }, {
    nombre: 'ItemLista',
    selector: 'li',
    children: <ul className="m-0 list-none p-0"><ItemLista nombre="UCR - Red" activo elegido onElegir={nada} estado={{
        nombre: 'Default',
        tono: 'info'
      }} /></ul>
  }, {
    nombre: 'EncabezadoEditor',
    selector: 'h2',
    children: <EncabezadoEditor titulo="UCR - Red" activo />
  }]} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <FinanzasProvider><div className="max-w-[900px]"><AssignmentsTab arancel={ARANCELES[0]!} /></div></FinanzasProvider>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Lienzo>
        <Bloque titulo="Role cards">
          <div className="grid max-w-[900px] gap-4 sm:grid-cols-2">
            {ROLES_INICIALES.slice(0, 2).map(r => <RoleCard key={r.id} rol={r} to={\`/settings/roles/\${r.id}\`} acciones={<DropdownMenuItem>Duplicate</DropdownMenuItem>} />)}
          </div>
        </Bloque>
        <Bloque titulo="Permissions"><div className="max-w-[640px]"><Permisos /></div></Bloque>
        <Bloque titulo="Permissions, system role (read only)"><div className="max-w-[640px]"><Permisos readOnly /></div></Bloque>
      </Lienzo>;
  }
}`,...W.parameters?.docs?.source}}}})))()}K();export{U as Assignments,B as Parts,z as Playground,W as Roles,H as Specs,V as States,G as __namedExportsOrder,L as default};