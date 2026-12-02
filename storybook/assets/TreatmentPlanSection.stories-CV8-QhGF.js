import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{lt as n,st as r}from"./data-table-CJKSbbxL.js";import{f as i,i as a,l as o,t as s}from"./kit-Di92TvVK.js";import{a as c,i as l,n as u,o as d,r as f}from"./play-Dr1R_I1D.js";var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),f(),i(),p=t(),{userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Modules/Clinical/TreatmentPlanSection`,component:r,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:720},description:{component:[`El Treatment Plan de Clinical Mode, como red.dev: a la izquierda los planes por fecha de creación; a la derecha el caso elegido con sus visitas y procedimientos, o los procedimientos sin asignar.`,``,`**Según el estado del caso:** en Planning todo se edita; antes de aceptar el plan (Planning, Pending, Presented) **no hay consentimiento ni turno**: no se ven el bloque de consentimiento, la columna Consent ni el turno de cada visita. Desde Waiting for consent aparecen.`,``,`**Cada fila se despliega** (Unassigned y las visitas de cada caso) con el detalle de la Problem List: el caso, el estado del consentimiento de ese procedimiento, los hallazgos, derivaciones y órdenes. La tabla está en *Modules / Clinical / TreatmentPlanSection table*.`,``,`**Probalo:** en *Playground* elegí otro plan de la lista y abrí una fila; en *Accepted Case* se ven el consentimiento y los turnos.`].join(`
`)}}}},_={},v={args:{casoInicial:`c5`}},y={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,p.jsx)(a,{children:(0,p.jsx)(s,{titulo:`By case status`,children:(0,p.jsxs)(o,{encabezado:[`Status`,`Edit`,`Consent`,`Appointment`],minimo:560,children:[(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Planning`}),(0,p.jsx)(`td`,{children:`Todo: nombre, alternativa, Move to, categoría, arrastrar`}),(0,p.jsx)(`td`,{children:`—`}),(0,p.jsx)(`td`,{children:`—`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Pending`}),(0,p.jsx)(`td`,{children:`Preview`}),(0,p.jsx)(`td`,{children:`—`}),(0,p.jsx)(`td`,{children:`—`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Presented`}),(0,p.jsx)(`td`,{children:`—`}),(0,p.jsx)(`td`,{children:`—`}),(0,p.jsx)(`td`,{children:`—`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Waiting for consent`}),(0,p.jsx)(`td`,{children:`—`}),(0,p.jsx)(`td`,{children:`Bloque y columna Consent`}),(0,p.jsx)(`td`,{children:`Turno de cada visita`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Accepted`}),(0,p.jsx)(`td`,{children:`— (el consentimiento se genera solo)`}),(0,p.jsx)(`td`,{children:`Bloque y columna Consent`}),(0,p.jsx)(`td`,{children:`Turno de cada visita`})]})]})})})},b={name:`Row open`,play:async e=>{let[t]=await h(e.canvasElement).findAllByText(/^D0120 Periodic oral evaluation$/);await m.click(t),await u(/No treatment linked/)(e)}},x={play:c(`checkbox`,/select all procedures/i)},S={play:d(l(/new alternative case/i),l(/^save$/i),u(/required/i))},C=[`Playground`,`AcceptedCase`,`States`,`RowOpen`,`RowsSelected`,`MoveDialogWithError`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    casoInicial: 'c5'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
      <Bloque titulo="By case status">
        <Tabla encabezado={['Status', 'Edit', 'Consent', 'Appointment']} minimo={560}>
          <tr><td className="font-semibold">Planning</td><td>Todo: nombre, alternativa, Move to, categoría, arrastrar</td><td>—</td><td>—</td></tr>
          <tr><td className="font-semibold">Pending</td><td>Preview</td><td>—</td><td>—</td></tr>
          <tr><td className="font-semibold">Presented</td><td>—</td><td>—</td><td>—</td></tr>
          <tr><td className="font-semibold">Waiting for consent</td><td>—</td><td>Bloque y columna Consent</td><td>Turno de cada visita</td></tr>
          <tr><td className="font-semibold">Accepted</td><td>— (el consentimiento se genera solo)</td><td>Bloque y columna Consent</td><td>Turno de cada visita</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Row open',
  play: async c => {
    const [fila] = await within(c.canvasElement).findAllByText(/^D0120 Periodic oral evaluation$/);
    await userEvent.click(fila!);
    await esperar(/No treatment linked/)(c);
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: pulsarRol('checkbox', /select all procedures/i)
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: secuencia(pulsar(/new alternative case/i), pulsar(/^save$/i), esperar(/required/i))
}`,...S.parameters?.docs?.source}}}})))()}w();export{v as AcceptedCase,S as MoveDialogWithError,_ as Playground,b as RowOpen,x as RowsSelected,y as States,C as __namedExportsOrder,g as default};