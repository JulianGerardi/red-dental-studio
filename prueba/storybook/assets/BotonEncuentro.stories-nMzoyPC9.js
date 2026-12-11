import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./plus-Cbf0BrW0.js";import{a as i,r as a}from"./button-DZ_UgDvQ.js";import{i as o,r as s,t as c}from"./encuentro-BMp-UMJP.js";import{rn as l,un as u}from"./iframe-BNgxSI8M.js";import{a as d,d as f,f as p,i as m,l as h,r as g,s as _,t as v,u as y}from"./kit-BQI-nggt.js";import{n as b,r as x,t as S}from"./AvisoEncuentro-B6_oHcIi.js";var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),u(),x(),i(),o(),p(),C=t(),w=[`sinEmpezar`,`enCurso`,`enPausa`,`completado`],T=()=>{},E={title:`Modules/Clinical/Encounter button`,parameters:{layout:`padded`,docs:{jira:[`CON-1612`],decisionsFrom:[`components/clinical/ClinicalTopBar.tsx`,`components/clinical/AvisoEncuentro.tsx`],description:{component:["El **botón del encuentro** (`BotonEncuentro` en `ClinicalTopBar.tsx`): uno solo para la barra de Clinical Mode y para la ficha del paciente, con los estados de red.dev.",``,`- **Sin encuentro no hay botón.** *Planned* dice *Start encounter* (verde, con el trazo del foco en verde al pasar el mouse) y su menú sólo ofrece *Cancel encounter*, que pide el motivo.`,`- *In progress* dice *Complete encounter*; el menú da *Pause encounter* y *Discharge patient*. *On hold* dice *Resume encounter* (ámbar) y sólo da el alta. *Completed* queda apagado, sin menú.`,"- **Sin encuentro en curso**, las acciones de un examen se apagan y `MotivoSinEncuentro` pone en cada una el tooltip de red.dev: *You cannot perform actions without an active encounter.*",``,`**Probalo:** en *Playground* elegí el estado y si va a todo el ancho (la ficha) desde *Controls*; tocá la flecha para ver el menú.`].join(`
`)}}},args:{estado:`sinEmpezar`,ancho:!1,abierto:!1},argTypes:{estado:{control:`select`,options:[`sinEncuentro`,...w],description:`sinEncuentro · sinEmpezar (Planned) · enCurso · enPausa (On hold) · completado.`},ancho:{control:`boolean`,description:`A todo el ancho, como en la ficha del paciente.`},abierto:{control:`boolean`,description:`Deja el menú abierto.`,table:{category:`Preview`}}}},D={controls:{disable:!0}},O=({estado:e,ancho:t,abierto:n})=>(0,C.jsx)(l,{estado:e,ancho:t,abierto:n,onCambiar:T,onCompletar:T}),k={render:e=>(0,C.jsx)(`div`,{className:e.ancho?`w-[320px]`:``,style:{minHeight:e.abierto?160:void 0},children:e.estado===`sinEncuentro`?(0,C.jsx)(`p`,{className:`text-[12px] text-ink-muted italic`,children:`Sin encuentro: no hay botón.`}):(0,C.jsx)(O,{...e},e.estado+e.abierto)})},A={parameters:D,render:()=>(0,C.jsxs)(m,{children:[(0,C.jsx)(v,{nota:`El encuentro en curso, con su menú abierto.`,children:(0,C.jsx)(`div`,{className:`h-36`,children:(0,C.jsx)(O,{estado:`enCurso`,abierto:!0})})}),(0,C.jsx)(y,{partes:[[`Main action`,`Start, Complete, Resume o Completed (apagado). El color dice el estado.`,`button · BOTON_ENCUENTRO`],[`Chevron`,`Abre las otras opciones del estado; gira al abrir. Completed no lo tiene.`,`DropdownMenuTrigger`],[`Options`,`Planned: Cancel encounter (rojo). In progress: Pause y Discharge. On hold: Discharge.`,`OpcionesEncuentro`],[`Cancel dialog`,`Pregunta con el motivo obligatorio (el enum de red.dev).`,`ConfirmDialog · SelectField`],[`Reason tooltip`,`Sin encuentro en curso, cada control apagado del examen dice por qué.`,`MotivoSinEncuentro`]]})]})},j={parameters:D,render:()=>(0,C.jsxs)(m,{children:[(0,C.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[w.map(e=>(0,C.jsx)(d,{titulo:s[e],nota:c[e].label,children:(0,C.jsx)(O,{estado:e})},e)),(0,C.jsx)(d,{titulo:`No encounter`,nota:`Sin botón.`,children:(0,C.jsx)(`span`,{className:`text-[12px] text-ink-faint`,children:`—`})})]}),(0,C.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,C.jsx)(d,{titulo:`Hover on Start (anillo)`,nota:`El trazo del foco en verde, sin mover la flecha.`,children:(0,C.jsx)(g,{selector:`span`,estado:`hover`,children:(0,C.jsx)(O,{estado:`sinEmpezar`})})}),(0,C.jsx)(d,{titulo:`Focus (keyboard)`,children:(0,C.jsx)(g,{selector:`button`,estado:`focus-visible`,children:(0,C.jsx)(O,{estado:`enCurso`})})}),(0,C.jsx)(d,{titulo:`Planned menu`,nota:`Sólo Cancel encounter, en rojo.`,children:(0,C.jsx)(`div`,{className:`h-24`,children:(0,C.jsx)(O,{estado:`sinEmpezar`,abierto:!0})})}),(0,C.jsx)(d,{titulo:`On hold menu`,nota:`Sólo el alta.`,children:(0,C.jsx)(`div`,{className:`h-24`,children:(0,C.jsx)(O,{estado:`enPausa`,abierto:!0})})}),(0,C.jsx)(d,{titulo:`Full width (patient record)`,ancho:300,children:(0,C.jsx)(O,{estado:`sinEmpezar`,ancho:!0})})]}),(0,C.jsx)(v,{titulo:`Disabled without an encounter`,nota:`MotivoSinEncuentro envuelve el control apagado: el span recibe el hover y muestra el motivo.`,children:(0,C.jsxs)(`div`,{className:`flex flex-wrap items-start gap-8`,children:[(0,C.jsx)(d,{titulo:`Control apagado`,children:(0,C.jsx)(S,{activo:!0,children:(0,C.jsxs)(a,{size:`sm`,variant:`secondary`,disabled:!0,children:[(0,C.jsx)(r,{}),`Add finding`]})})}),(0,C.jsx)(d,{titulo:`Tooltip`,nota:b,children:(0,C.jsx)(`div`,{className:`pb-12`,children:(0,C.jsx)(g,{selector:`span`,estado:`click`,children:(0,C.jsx)(S,{activo:!0,children:(0,C.jsxs)(a,{size:`sm`,variant:`secondary`,disabled:!0,children:[(0,C.jsx)(r,{}),`Add finding`]})})})})}),(0,C.jsx)(d,{titulo:`With an encounter`,nota:`activo=false: el control queda como está.`,children:(0,C.jsx)(S,{activo:!1,children:(0,C.jsxs)(a,{size:`sm`,variant:`secondary`,children:[(0,C.jsx)(r,{}),`Add finding`]})})})]})})]})},M={parameters:D,render:()=>(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(_,{piezas:w.map(e=>({nombre:s[e],selector:`span`,children:(0,C.jsx)(O,{estado:e})}))}),(0,C.jsx)(m,{children:(0,C.jsx)(v,{titulo:`Colors`,children:(0,C.jsxs)(h,{encabezado:[`State`,`Fill`,`Text`],minimo:420,children:[(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`td`,{className:`font-semibold`,children:`Planned · In progress`}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`green`})}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`white`})})]}),(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`td`,{className:`font-semibold`,children:`On hold`}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`amber`})}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`amber-fg`})})]}),(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`td`,{className:`font-semibold`,children:`Completed`}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`surface-muted`})}),(0,C.jsx)(`td`,{children:(0,C.jsx)(f,{nombre:`ink-faint`})})]})]})})})]})},N=[`Playground`,`Parts`,`States`,`Specs`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: a => <div className={a.ancho ? 'w-[320px]' : ''} style={{
    minHeight: a.abierto ? 160 : undefined
  }}>
      {a.estado === 'sinEncuentro' ? <p className="text-[12px] text-ink-muted italic">Sin encuentro: no hay botón.</p> : <Boton key={a.estado + a.abierto} {...a} />}
    </div>
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque nota="El encuentro en curso, con su menú abierto."><div className="h-36"><Boton estado="enCurso" abierto /></div></Bloque>
      <TablaPartes partes={[['Main action', 'Start, Complete, Resume o Completed (apagado). El color dice el estado.', 'button · BOTON_ENCUENTRO'], ['Chevron', 'Abre las otras opciones del estado; gira al abrir. Completed no lo tiene.', 'DropdownMenuTrigger'], ['Options', 'Planned: Cancel encounter (rojo). In progress: Pause y Discharge. On hold: Discharge.', 'OpcionesEncuentro'], ['Cancel dialog', 'Pregunta con el motivo obligatorio (el enum de red.dev).', 'ConfirmDialog · SelectField'], ['Reason tooltip', 'Sin encuentro en curso, cada control apagado del examen dice por qué.', 'MotivoSinEncuentro']]} />
    </Lienzo>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        {ESTADOS.map(e => <Muestra key={e} titulo={NOMBRE_ESTADO[e]} nota={BOTON_ENCUENTRO[e].label}>
            <Boton estado={e} />
          </Muestra>)}
        <Muestra titulo="No encounter" nota="Sin botón."><span className="text-[12px] text-ink-faint">—</span></Muestra>
      </div>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Hover on Start (anillo)" nota="El trazo del foco en verde, sin mover la flecha.">
          <Forzar selector="span" estado="hover"><Boton estado="sinEmpezar" /></Forzar>
        </Muestra>
        <Muestra titulo="Focus (keyboard)">
          <Forzar selector="button" estado="focus-visible"><Boton estado="enCurso" /></Forzar>
        </Muestra>
        <Muestra titulo="Planned menu" nota="Sólo Cancel encounter, en rojo.">
          <div className="h-24"><Boton estado="sinEmpezar" abierto /></div>
        </Muestra>
        <Muestra titulo="On hold menu" nota="Sólo el alta.">
          <div className="h-24"><Boton estado="enPausa" abierto /></div>
        </Muestra>
        <Muestra titulo="Full width (patient record)" ancho={300}><Boton estado="sinEmpezar" ancho /></Muestra>
      </div>
      <Bloque titulo="Disabled without an encounter" nota="MotivoSinEncuentro envuelve el control apagado: el span recibe el hover y muestra el motivo.">
        <div className="flex flex-wrap items-start gap-8">
          <Muestra titulo="Control apagado">
            <MotivoSinEncuentro activo><Button size="sm" variant="secondary" disabled><Plus />Add finding</Button></MotivoSinEncuentro>
          </Muestra>
          <Muestra titulo="Tooltip" nota={SIN_ENCUENTRO_ACCIONES}>
            <div className="pb-12"><Forzar selector="span" estado="click"><MotivoSinEncuentro activo><Button size="sm" variant="secondary" disabled><Plus />Add finding</Button></MotivoSinEncuentro></Forzar></div>
          </Muestra>
          <Muestra titulo="With an encounter" nota="activo=false: el control queda como está.">
            <MotivoSinEncuentro activo={false}><Button size="sm" variant="secondary"><Plus />Add finding</Button></MotivoSinEncuentro>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <>
      <SpecsMedidas piezas={ESTADOS.map(e => ({
      nombre: NOMBRE_ESTADO[e],
      selector: 'span',
      children: <Boton estado={e} />
    }))} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['State', 'Fill', 'Text']} minimo={420}>
            <tr><td className="font-semibold">Planned · In progress</td><td><Token nombre="green" /></td><td><Token nombre="white" /></td></tr>
            <tr><td className="font-semibold">On hold</td><td><Token nombre="amber" /></td><td><Token nombre="amber-fg" /></td></tr>
            <tr><td className="font-semibold">Completed</td><td><Token nombre="surface-muted" /></td><td><Token nombre="ink-faint" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...M.parameters?.docs?.source}}}})))()}P();export{A as Parts,k as Playground,M as Specs,j as States,N as __namedExportsOrder,E as default};