import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./patientsStore-CC9oAK2c.js";import{vt as i,yt as a}from"./iframe-CzKqJIwJ.js";import{a as o,d as s,f as c,i as l,l as u,r as d,s as f,t as p,u as m}from"./kit-BQI-nggt.js";import{n as h,t as g}from"./RecentPatientsPanel-CWAcHlD-.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{h(),a(),n(),c(),_=t(),v=r.slice(0,10),y={id:`maria-de-los-angeles`,name:`María de los Ángeles Fernández-Castillo`,initials:`mf`,birthday:`09/12/1990`,email:`maria.delosangeles.fernandez@clinicamail.com`,status:`Active`},b=()=>{},x={title:`Modules/Patients/Recent patients`,parameters:{layout:`padded`,docs:{description:{component:["El panel **Recent patients** de la barra de Patients (`@/components/patients/RecentPatientsPanel`, patients.md, 2026-11-30): los últimos pacientes cargados, cada uno en su card (`PatientCard`), para volver a uno sin buscarlo en la tabla.",``,'- **Igual que Today appointments:** el mismo `Panel` del Dashboard, el globo azul con el total, su buscador y **4 cards fijas**; "Show N more" abre el resto con scroll adentro y va al pie del panel, así la barra termina en el borde de la tabla.',`- **La card:** avatar (o la foto, si se cargó), el nombre que abre el dashboard del paciente, la pill de estado, el mail y el ⋮ con *Overview*, *Edit patient* y, si está Active, *Deactivate patient*. El cumpleaños queda afuera: ya está en la tabla de al lado.`,`- **Los recientes:** los 10 primeros del store (los nuevos entran primero). El buscador filtra sólo este panel, no la tabla.`,``,`**Probalo:** en *Playground* cambiá cuántos pacientes hay y el tope desde *Controls*; escribí en el buscador y usá "Show N more".`].join(`
`)}}},args:{patients:10,limit:4,inactive:!0},argTypes:{patients:{control:{type:`range`,min:0,max:10},description:`Cuántos pacientes recientes hay (0 muestra el vacío).`},limit:{control:{type:`range`,min:1,max:10},description:`Cuántas cards se ven antes de "Show N more". En la app, 4.`},inactive:{control:`boolean`,description:`Incluir pacientes inactivos (pill gris).`}}},S={controls:{disable:!0}},C=({children:e})=>(0,_.jsx)(`div`,{className:`w-[336px] max-w-full`,children:e}),w={render:e=>{let t=(e.inactive?v:v.filter(e=>e.status===`Active`)).slice(0,e.patients);return(0,_.jsx)(C,{children:(0,_.jsx)(g,{patients:t,limit:e.limit,onEdit:b},`${e.patients}-${e.limit}-${e.inactive}`)})}},T={parameters:S,render:()=>(0,_.jsxs)(l,{children:[(0,_.jsx)(p,{nota:`El panel con sus 10 recientes: se ven 4 y el resto detrás de Show 6 more.`,children:(0,_.jsx)(C,{children:(0,_.jsx)(g,{patients:v,onEdit:b})})}),(0,_.jsx)(m,{partes:[[`Panel`,`La caja blanca del Dashboard, con el título y el total en el globo azul (tooltip "N recent patients"; en cero no se ve).`,`Panel · Globo`],[`Search`,`Filtra por nombre sólo este panel. Sin resultados muestra el vacío con "Try a different name."`,`SearchInput sm`],[`Card`,`Un paciente por card: avatar o foto, nombre, pill de estado, mail y ⋮.`,`PatientCard`],[`Name`,`Link azul al dashboard del paciente; si no entra, se corta con "…".`,`Link`],[`Status`,`Active en verde, Inactive en gris: la misma pill de la tabla.`,`Pill sm · STATUS_TONO`],[`Actions`,`Overview abre la ficha; Edit patient, su formulario; Deactivate patient lo desactiva al momento, con Undo en el aviso (sólo en un paciente Active).`,`RowActionsMenu`],[`Show more`,`Las 4 primeras y el resto con scroll adentro; va al pie del panel.`,`ShowMore enCaja alPie`]]})]})},E={parameters:S,render:()=>(0,_.jsxs)(l,{children:[(0,_.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,_.jsx)(o,{titulo:`Default`,nota:`4 cards y Show 6 more.`,ancho:336,children:(0,_.jsx)(g,{patients:v,onEdit:b})}),(0,_.jsx)(o,{titulo:`Show more open`,nota:`El resto con scroll adentro, sin estirar la barra; Show less vuelve.`,ancho:336,children:(0,_.jsx)(d,{selector:`[data-show-more]`,estado:`click`,children:(0,_.jsx)(g,{patients:v,onEdit:b})})}),(0,_.jsx)(o,{titulo:`Few patients`,nota:`Con 4 o menos no hay Show more.`,ancho:336,children:(0,_.jsx)(g,{patients:v.slice(0,3),onEdit:b})}),(0,_.jsx)(o,{titulo:`Empty`,nota:`Todavía no se cargó ningún paciente.`,ancho:336,children:(0,_.jsx)(g,{patients:[],onEdit:b})})]}),(0,_.jsx)(p,{titulo:`Card`,children:(0,_.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,_.jsx)(o,{titulo:`Active`,ancho:312,children:(0,_.jsx)(i,{row:v[0],onEdit:b})}),(0,_.jsx)(o,{titulo:`Inactive`,ancho:312,children:(0,_.jsx)(i,{row:v[2],onEdit:b})}),(0,_.jsx)(o,{titulo:`Hover on the name`,nota:`Subrayado: abre el dashboard del paciente.`,ancho:312,children:(0,_.jsx)(d,{selector:`a`,estado:`hover`,children:(0,_.jsx)(i,{row:v[0],onEdit:b})})}),(0,_.jsx)(o,{titulo:`Long name and email`,nota:`Se cortan con …; la pill y el ⋮ no se mueven.`,ancho:312,children:(0,_.jsx)(i,{row:y,onEdit:b})}),(0,_.jsx)(o,{titulo:`Actions open`,nota:`Un paciente Active: las tres acciones.`,ancho:312,children:(0,_.jsx)(`div`,{className:`pb-14`,children:(0,_.jsx)(i,{row:v[1],onEdit:b,menuAbierto:!0})})})]})})]})},D=(0,_.jsx)(C,{children:(0,_.jsx)(g,{patients:v,onEdit:b})}),O=(0,_.jsx)(`div`,{className:`w-[312px]`,children:(0,_.jsx)(i,{row:v[0],onEdit:b})}),k={parameters:S,render:()=>(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(f,{nota:`Medidas leídas del panel y de la card ya dibujados, al ancho de la barra (336px). Entre cards, 8px.`,piezas:[{nombre:`Panel`,selector:`section, div`,children:D},{nombre:`Card`,selector:`article`,children:O},{nombre:`Avatar`,selector:`article > :first-child`,children:O},{nombre:`Name`,selector:`article a`,children:O},{nombre:`Email`,selector:`article > span > span:last-child`,children:O},{nombre:`Status pill`,selector:`article a + *`,children:O}]}),(0,_.jsx)(l,{children:(0,_.jsx)(p,{titulo:`Colors`,children:(0,_.jsxs)(u,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Card`}),(0,_.jsxs)(`td`,{children:[(0,_.jsx)(s,{nombre:`white`}),` · hairline and soft shadow (TARJETA_INTERNA)`]})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Name`}),(0,_.jsx)(`td`,{children:(0,_.jsx)(s,{nombre:`dash-blue`})})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Email and icon`}),(0,_.jsx)(`td`,{children:(0,_.jsx)(s,{nombre:`ink-muted`})})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Count`}),(0,_.jsxs)(`td`,{children:[`Globo · `,(0,_.jsx)(s,{nombre:`dash-blue`})]})]})]})})})]})},A=[`Playground`,`Parts`,`States`,`Specs`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: a => {
    const lista = (a.inactive ? RECIENTES : RECIENTES.filter(r => r.status === 'Active')).slice(0, a.patients);
    return <Barra><RecentPatientsPanel key={\`\${a.patients}-\${a.limit}-\${a.inactive}\`} patients={lista} limit={a.limit} onEdit={editar} /></Barra>;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="El panel con sus 10 recientes: se ven 4 y el resto detrás de Show 6 more.">
        <Barra><RecentPatientsPanel patients={RECIENTES} onEdit={editar} /></Barra>
      </Bloque>
      <TablaPartes partes={[['Panel', 'La caja blanca del Dashboard, con el título y el total en el globo azul (tooltip "N recent patients"; en cero no se ve).', 'Panel · Globo'], ['Search', 'Filtra por nombre sólo este panel. Sin resultados muestra el vacío con "Try a different name."', 'SearchInput sm'], ['Card', 'Un paciente por card: avatar o foto, nombre, pill de estado, mail y ⋮.', 'PatientCard'], ['Name', 'Link azul al dashboard del paciente; si no entra, se corta con "…".', 'Link'], ['Status', 'Active en verde, Inactive en gris: la misma pill de la tabla.', 'Pill sm · STATUS_TONO'], ['Actions', 'Overview abre la ficha; Edit patient, su formulario; Deactivate patient lo desactiva al momento, con Undo en el aviso (sólo en un paciente Active).', 'RowActionsMenu'], ['Show more', 'Las 4 primeras y el resto con scroll adentro; va al pie del panel.', 'ShowMore enCaja alPie']]} />
    </Lienzo>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Default" nota="4 cards y Show 6 more." ancho={336}>
          <RecentPatientsPanel patients={RECIENTES} onEdit={editar} />
        </Muestra>
        <Muestra titulo="Show more open" nota="El resto con scroll adentro, sin estirar la barra; Show less vuelve." ancho={336}>
          <Forzar selector="[data-show-more]" estado="click"><RecentPatientsPanel patients={RECIENTES} onEdit={editar} /></Forzar>
        </Muestra>
        <Muestra titulo="Few patients" nota="Con 4 o menos no hay Show more." ancho={336}>
          <RecentPatientsPanel patients={RECIENTES.slice(0, 3)} onEdit={editar} />
        </Muestra>
        <Muestra titulo="Empty" nota="Todavía no se cargó ningún paciente." ancho={336}>
          <RecentPatientsPanel patients={[]} onEdit={editar} />
        </Muestra>
      </div>
      <Bloque titulo="Card">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Active" ancho={312}><PatientCard row={RECIENTES[0]!} onEdit={editar} /></Muestra>
          <Muestra titulo="Inactive" ancho={312}><PatientCard row={RECIENTES[2]!} onEdit={editar} /></Muestra>
          <Muestra titulo="Hover on the name" nota="Subrayado: abre el dashboard del paciente." ancho={312}>
            <Forzar selector="a" estado="hover"><PatientCard row={RECIENTES[0]!} onEdit={editar} /></Forzar>
          </Muestra>
          <Muestra titulo="Long name and email" nota="Se cortan con …; la pill y el ⋮ no se mueven." ancho={312}>
            <PatientCard row={LARGO} onEdit={editar} />
          </Muestra>
          <Muestra titulo="Actions open" nota="Un paciente Active: las tres acciones." ancho={312}>
            <div className="pb-14"><PatientCard row={RECIENTES[1]!} onEdit={editar} menuAbierto /></div>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
}`,...E.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas nota="Medidas leídas del panel y de la card ya dibujados, al ancho de la barra (336px). Entre cards, 8px." piezas={[{
      nombre: 'Panel',
      selector: 'section, div',
      children: panel
    }, {
      nombre: 'Card',
      selector: 'article',
      children: card
    }, {
      nombre: 'Avatar',
      selector: 'article > :first-child',
      children: card
    }, {
      nombre: 'Name',
      selector: 'article a',
      children: card
    }, {
      nombre: 'Email',
      selector: 'article > span > span:last-child',
      children: card
    }, {
      nombre: 'Status pill',
      selector: 'article a + *',
      children: card
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Card</td><td><Token nombre="white" /> · hairline and soft shadow (TARJETA_INTERNA)</td></tr>
            <tr><td className="font-semibold">Name</td><td><Token nombre="dash-blue" /></td></tr>
            <tr><td className="font-semibold">Email and icon</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Count</td><td>Globo · <Token nombre="dash-blue" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...k.parameters?.docs?.source}}}})))()}j();export{T as Parts,w as Playground,k as Specs,E as States,A as __namedExportsOrder,x as default};