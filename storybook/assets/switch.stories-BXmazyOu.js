import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./switch-DbEDTxFo.js";import{n as a,r as o}from"./primitives-CkDAuNBB.js";import{f as s,i as c,l,m as u,n as d,o as f,t as p,u as m}from"./kit-Di92TvVK.js";function h({titulo:e,bajada:t,children:n}){return(0,y.jsxs)(`div`,{className:`flex w-full max-w-[560px] flex-wrap items-start justify-between gap-4 rounded-lg bg-surface p-4 shadow-xs`,children:[(0,y.jsxs)(`div`,{className:`min-w-0 max-w-[400px]`,children:[(0,y.jsx)(`p`,{className:`text-[13px] font-semibold text-ink`,children:e}),(0,y.jsx)(`p`,{className:`mt-1 text-xs leading-relaxed text-ink-muted`,children:t})]}),n]})}function g({forma:e,label:t,checked:n,size:r,disabled:o,invalid:s}){let[c,l]=(0,v.useState)(n),[u,d]=(0,v.useState)(n);return u!==n&&(d(n),l(n)),e===`form`?(0,y.jsx)(a,{label:t,on:c,onChange:l,disabled:o}):e===`row`?(0,y.jsx)(h,{titulo:t,bajada:`Set the billing identity, contacts and credentials this location uses on claims.`,children:(0,y.jsx)(i,{checked:c,onCheckedChange:l,size:r,disabled:o,"aria-invalid":s||void 0,"aria-label":t})}):(0,y.jsxs)(`label`,{className:`flex w-fit items-center gap-2 text-[13px] text-ink`,children:[(0,y.jsx)(`span`,{className:o?`opacity-60`:void 0,children:t}),(0,y.jsx)(i,{checked:c,onCheckedChange:l,size:r,disabled:o,"aria-invalid":s||void 0})]})}function _({size:e}){let{ref:t,m:n}=u();return(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:e}),(0,y.jsx)(`td`,{children:(0,y.jsx)(`div`,{ref:t,className:`inline-flex`,children:(0,y.jsx)(i,{size:e,defaultChecked:!0,"aria-label":e})})}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:n?`${n.ancho} × ${n.alto}`:`—`}),(0,y.jsx)(`td`,{className:`tabular-nums`,children:n?.radio})]})}var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{v=t(),r(),o(),s(),y=n(),b={title:`Components/Forms and input/Switch`,parameters:{layout:`padded`,docs:{description:{component:["Prende o apaga algo que tiene efecto enseguida (`@/components/ui/switch`, 36×20; sm 28×16). Para elegir opciones que se guardan después con Save, casilla.",``,"**Siempre con nombre:** un rótulo al lado o, si el título de la fila ya lo dice, `aria-label`. El switch solo no dice qué prende.",``,`**Dónde va (#310, 2026-12-01): dos formas, nada más.**`,"- **En un formulario**, entre otros campos: rótulo arriba, como el resto, y el switch con *Yes / No* al lado (`Toggle` de Settings). Employee, Prescription, New room.","- **En el resto**: rótulo a la izquierda y el switch después (`Toggle inline`), o en una fila con título y bajada, el switch al borde derecho con `aria-label`. Sin *Yes / No*: la posición ya dice el estado. Show plan history, Is clinical practitioner, Billing profile, Insurance defaults.",`- **En una tabla**: su columna al final, antes del ⋮ (excepto Working hours y Predeterminations). Ver *Specs › Placement*.`,``,`**Probalo:** en *Playground* cambiá la forma, el rótulo, el tamaño y el estado desde *Controls*.`].join(`
`)}}},args:{forma:`inline`,label:`Show plan history`,checked:!0,size:`default`,disabled:!1,invalid:!1},argTypes:{forma:{control:`inline-radio`,options:[`form`,`inline`,`row`],description:`form: rótulo arriba y Yes / No · inline: rótulo a la izquierda · row: título y bajada, switch al borde.`},label:{control:`text`,description:`Qué prende o apaga.`},checked:{control:`boolean`,description:`Cómo arranca. Se puede tocar.`},size:{control:`inline-radio`,options:[`default`,`sm`],description:`default en formularios y filas · sm en listas densas.`},disabled:{control:`boolean`,description:`Sin permiso o mientras falta otro dato.`},invalid:{control:`boolean`,description:`Borde rojo cuando falta elegir.`}}},x={render:e=>(0,y.jsx)(g,{...e})},S={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(c,{children:[(0,y.jsx)(p,{titulo:`Switch`,nota:`Pista y círculo. Azul prendido, gris apagado; el círculo se estira al apretar.`,children:(0,y.jsxs)(f,{children:[(0,y.jsx)(d,{rotulo:`default · off`,children:(0,y.jsx)(i,{"aria-label":`Off`})}),(0,y.jsx)(d,{rotulo:`default · on`,children:(0,y.jsx)(i,{defaultChecked:!0,"aria-label":`On`})}),(0,y.jsx)(d,{rotulo:`sm · on`,children:(0,y.jsx)(i,{size:`sm`,defaultChecked:!0,"aria-label":`Small on`})})]})}),(0,y.jsx)(m,{partes:[[`Label`,`Qué prende o apaga. Arriba en un formulario; a la izquierda en el resto.`,`Toggle label`],[`Switch`,`El control. Toda la fila del rótulo lo prende y lo apaga.`,`ui/switch`],[`Yes / No`,`Sólo en un formulario: repite el estado junto a los demás campos.`,`Toggle`],[`aria-label`,`Cuando el título de la fila ya lo dice y el switch va al borde.`,`Toggle ariaLabel`]]})]})},C={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(l,{encabezado:[`State`,`Sample`,`What it means`],minimo:720,children:[(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Off`}),(0,y.jsx)(`td`,{children:(0,y.jsx)(i,{"aria-label":`Off`})}),(0,y.jsx)(`td`,{className:`text-ink-medium`,children:`Apagado.`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`On`}),(0,y.jsx)(`td`,{children:(0,y.jsx)(i,{defaultChecked:!0,"aria-label":`On`})}),(0,y.jsx)(`td`,{className:`text-ink-medium`,children:`Prendido: el cambio ya se aplicó.`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Disabled`}),(0,y.jsx)(`td`,{children:(0,y.jsxs)(`div`,{className:`flex gap-3`,children:[(0,y.jsx)(i,{disabled:!0,"aria-label":`Disabled off`}),(0,y.jsx)(i,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled on`})]})}),(0,y.jsx)(`td`,{className:`text-ink-medium`,children:`Sin permiso o falta otro dato; el rótulo baja al 60%.`})]}),(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`font-semibold`,children:`Invalid`}),(0,y.jsx)(`td`,{children:(0,y.jsxs)(`div`,{className:`flex gap-3`,children:[(0,y.jsx)(i,{"aria-invalid":!0,"aria-label":`Invalid off`}),(0,y.jsx)(i,{"aria-invalid":!0,defaultChecked:!0,"aria-label":`Invalid on`})]})}),(0,y.jsx)(`td`,{className:`text-ink-medium`,children:`Falta elegir: borde rojo (aria-invalid).`})]})]})},w={parameters:{controls:{disable:!0}},render:()=>(0,y.jsxs)(c,{children:[(0,y.jsx)(p,{titulo:`Placement`,nota:`Dos formas, nada más (#310). En un formulario, rótulo arriba y Yes / No. En el resto, rótulo a la izquierda y el switch después, o al borde de una fila con título y bajada, sin Yes / No. En una tabla, su columna al final, antes del ⋮.`,children:(0,y.jsxs)(`div`,{className:`flex flex-col gap-5`,children:[(0,y.jsx)(d,{rotulo:`In a form · Employee, Prescription, New room`,children:(0,y.jsx)(a,{label:`Is active`,on:!0,onChange:()=>{}})}),(0,y.jsx)(d,{rotulo:`Label first · Show plan history, Is clinical practitioner`,children:(0,y.jsx)(a,{inline:!0,label:`Is clinical practitioner`,on:!0,onChange:()=>{}})}),(0,y.jsx)(d,{rotulo:`Row with a description · Billing profile, Insurance defaults`,children:(0,y.jsx)(h,{titulo:`Warn when the selected provider is not contracted`,bajada:`Show a warning when the provider used for PPO write-offs is not contracted with the patient's carrier.`,children:(0,y.jsx)(a,{on:!0,onChange:()=>{},ariaLabel:`Warn when the selected provider is not contracted`})})})]})}),(0,y.jsx)(p,{titulo:`Don't`,nota:`El switch antes del rótulo, o el Yes / No fuera de un formulario: se leía “[switch] Yes Is clinical practitioner”.`,children:(0,y.jsxs)(`label`,{className:`flex w-fit items-center gap-2 text-[13px] text-ink-muted line-through decoration-field-error`,children:[(0,y.jsx)(i,{defaultChecked:!0,"aria-label":`Wrong order`}),` Yes Is clinical practitioner`]})}),(0,y.jsx)(p,{titulo:`Switch`,nota:`Medidas leídas del switch dibujado.`,children:(0,y.jsxs)(l,{encabezado:[`Size`,`Sample`,`Size`,`Radius`],minimo:480,children:[(0,y.jsx)(_,{size:`default`}),(0,y.jsx)(_,{size:`sm`})]})})]})},T=[`Playground`,`Parts`,`States`,`Specs`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Switch" nota="Pista y círculo. Azul prendido, gris apagado; el círculo se estira al apretar.">
        <Muestras>
          <ConRotulo rotulo="default · off"><Switch aria-label="Off" /></ConRotulo>
          <ConRotulo rotulo="default · on"><Switch defaultChecked aria-label="On" /></ConRotulo>
          <ConRotulo rotulo="sm · on"><Switch size="sm" defaultChecked aria-label="Small on" /></ConRotulo>
        </Muestras>
      </Bloque>
      <TablaPartes partes={[['Label', 'Qué prende o apaga. Arriba en un formulario; a la izquierda en el resto.', 'Toggle label'], ['Switch', 'El control. Toda la fila del rótulo lo prende y lo apaga.', 'ui/switch'], ['Yes / No', 'Sólo en un formulario: repite el estado junto a los demás campos.', 'Toggle'], ['aria-label', 'Cuando el título de la fila ya lo dice y el switch va al borde.', 'Toggle ariaLabel']]} />
    </Lienzo>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
      <tr><td className="font-semibold">Off</td><td><Switch aria-label="Off" /></td><td className="text-ink-medium">Apagado.</td></tr>
      <tr><td className="font-semibold">On</td><td><Switch defaultChecked aria-label="On" /></td><td className="text-ink-medium">Prendido: el cambio ya se aplicó.</td></tr>
      <tr><td className="font-semibold">Disabled</td><td><div className="flex gap-3"><Switch disabled aria-label="Disabled off" /><Switch disabled defaultChecked aria-label="Disabled on" /></div></td><td className="text-ink-medium">Sin permiso o falta otro dato; el rótulo baja al 60%.</td></tr>
      <tr><td className="font-semibold">Invalid</td><td><div className="flex gap-3"><Switch aria-invalid aria-label="Invalid off" /><Switch aria-invalid defaultChecked aria-label="Invalid on" /></div></td><td className="text-ink-medium">Falta elegir: borde rojo (aria-invalid).</td></tr>
    </Tabla>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Placement" nota="Dos formas, nada más (#310). En un formulario, rótulo arriba y Yes / No. En el resto, rótulo a la izquierda y el switch después, o al borde de una fila con título y bajada, sin Yes / No. En una tabla, su columna al final, antes del ⋮.">
        <div className="flex flex-col gap-5">
          <ConRotulo rotulo="In a form · Employee, Prescription, New room">
            <Toggle label="Is active" on onChange={() => {}} />
          </ConRotulo>
          <ConRotulo rotulo="Label first · Show plan history, Is clinical practitioner">
            <Toggle inline label="Is clinical practitioner" on onChange={() => {}} />
          </ConRotulo>
          <ConRotulo rotulo="Row with a description · Billing profile, Insurance defaults">
            <FilaConSwitch titulo="Warn when the selected provider is not contracted" bajada="Show a warning when the provider used for PPO write-offs is not contracted with the patient's carrier.">
              <Toggle on onChange={() => {}} ariaLabel="Warn when the selected provider is not contracted" />
            </FilaConSwitch>
          </ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Don't" nota="El switch antes del rótulo, o el Yes / No fuera de un formulario: se leía “[switch] Yes Is clinical practitioner”.">
        <label className="flex w-fit items-center gap-2 text-[13px] text-ink-muted line-through decoration-field-error">
          <Switch defaultChecked aria-label="Wrong order" /> Yes Is clinical practitioner
        </label>
      </Bloque>
      <Bloque titulo="Switch" nota="Medidas leídas del switch dibujado.">
        <Tabla encabezado={['Size', 'Sample', 'Size', 'Radius']} minimo={480}>
          <Medida size="default" />
          <Medida size="sm" />
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as Parts,x as Playground,w as Specs,C as States,T as __namedExportsOrder,b as default};