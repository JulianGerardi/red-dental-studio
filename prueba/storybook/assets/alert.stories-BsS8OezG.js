import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./button-Cr5ZcV2r.js";import{n as i,r as a,t as o}from"./alert-K2d3cqoS.js";import{_ as s,a as c,d as l,f as u,g as d,i as f,l as p,s as m,t as h,u as g}from"./kit-BQI-nggt.js";var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),n(),u(),d(),_=t(),v=Object.keys(o),y={info:`Algo para saber, sin acción: una verificación en curso.`,success:`Salió bien: se guardó, se envió.`,warning:`Hay que tenerlo en cuenta: acceso limitado, un dato que falta.`,danger:`Algo falló o se bloqueó: no se pudo guardar.`,neutral:`Sólo lectura: una versión expirada, un fee schedule archivado.`},b={title:`Components/Messaging/Alert`,component:i,parameters:{layout:`padded`,docs:{description:{component:["El aviso de la app (`@/components/ui/alert`): un mensaje dentro de la pantalla, con ícono, título y texto, en los colores de los estados. Por ejemplo, *Limited access to this treatment case* en Treatment Plan o *Guarantor not assigned* en el detalle del turno. Para algo que pasó y se va solo, el toast (`aviso`).",``,"**Es el único aviso de la app.** No se arman franjas con barra a la izquierda (`border-l-[3px]`) para un mensaje: desde el 2026-11-18 los avisos de Guardian, New Hours, Assign Role, Vitals y el detalle del turno usan `Alert`, y `Section notice` dejó de existir. Las tarjetas con barra de color (turnos, findings) no son avisos.",``,"**Aparece quieto** (#304): ni la caja ni el ícono se animan ni se sacuden; se lee enseguida. Con acción (`action`), el botón va a la derecha y baja a otro renglón si no entra (#295).",``,`**Probalo:** en *Playground* cambiá tono, título y texto desde *Controls*.`].join(`
`)}}},args:{tone:`warning`,title:`Limited access to this treatment case`,children:`You do not have permission to update treatment plans for this location.`},argTypes:{tone:{control:`inline-radio`,options:v,description:`Color según lo que dice.`},title:{control:`text`,description:`Qué pasa, en una línea.`},children:{control:`text`,description:`El detalle o qué hacer. Vacío, no se muestra.`},className:{table:{disable:!0}}}},x={},S={parameters:{controls:{disable:!0}},render:()=>(0,_.jsxs)(f,{children:[(0,_.jsx)(`div`,{className:`max-w-[560px]`,children:(0,_.jsx)(i,{tone:`warning`,title:`Attention needed`,children:`Select the location assigned to the provider, then set the start and end times in the location's local time zone.`})}),(0,_.jsx)(g,{partes:[[`Box`,`Caja redondeada (8px) con borde de 1px y fondo del tono. Ocupa el ancho de su contenedor.`,`Alert`],[`Icon`,`Uno por tono, 16px, del color del título: Info, CircleCheck, TriangleAlert, CircleAlert.`,`ALERT_TONES[tone].icono`],[`Title`,`Qué pasa, en una línea corta. 13px Semibold, del color del tono. Obligatorio.`,`title`],[`Text`,`El detalle o qué hacer. 13px, color de texto. Opcional: sin texto, el aviso es sólo el título.`,`children`]]})]})},C={parameters:{controls:{disable:!0}},render:()=>(0,_.jsxs)(f,{children:[(0,_.jsx)(h,{titulo:`Tones`,nota:`El tono sale de lo que dice el aviso, no del lugar donde va.`,children:(0,_.jsx)(`div`,{className:`flex max-w-[640px] flex-col gap-3`,children:v.map(e=>(0,_.jsx)(i,{tone:e,title:e[0].toUpperCase()+e.slice(1),children:y[e]},e))})}),(0,_.jsx)(h,{titulo:`Content`,children:(0,_.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,_.jsx)(c,{titulo:`Title and text`,nota:`Guardian de New Patient: el título dice qué pasa y el texto, qué hacer.`,ancho:440,children:(0,_.jsx)(i,{tone:`warning`,title:`This patient is under 18.`,children:`Add at least one guardian: search for a person in the system or add a new one.`})}),(0,_.jsx)(c,{titulo:`Title only`,nota:`Cuando una línea alcanza: perfil de facturación inactivo.`,ancho:440,children:(0,_.jsx)(i,{tone:`info`,title:`This billing profile is inactive and cannot be edited.`})}),(0,_.jsx)(c,{titulo:`Narrow`,nota:`En la card del detalle del turno (300px): sólo título.`,ancho:300,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`})}),(0,_.jsx)(c,{titulo:`With action`,nota:`El botón a la derecha, centrado contra el texto.`,ancho:520,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`,action:(0,_.jsx)(r,{size:`sm`,variant:`secondary`,children:`Assign`}),children:`The ledger needs a guarantor to post payments.`})}),(0,_.jsx)(c,{titulo:`With action, narrow`,nota:`Si no entra, el botón baja a otro renglón (#295).`,ancho:300,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`,action:(0,_.jsx)(r,{size:`sm`,variant:`secondary`,children:`Assign`}),children:`The ledger needs a guarantor to post payments.`})}),(0,_.jsx)(c,{titulo:`Long content`,nota:`El texto largo baja de línea; el ícono queda arriba, alineado al título.`,ancho:300,children:(0,_.jsx)(i,{tone:`warning`,title:`Attention needed`,children:`Select the location assigned to the provider, then set the start and end times in the location's local time zone. The system will automatically convert and store the shift in Coordinated Universal Time (UTC).`})})]})}),(0,_.jsx)(h,{titulo:`In the app`,nota:`Dónde se usa cada tono hoy.`,children:(0,_.jsx)(p,{encabezado:[`Tone`,`Screen`,`Title`],minimo:640,children:[[`warning`,`Scheduling › Appointment details`,`Guarantor not assigned`],[`warning`,`Patients › New Patient › Guardian`,`This patient is under 18.`],[`warning`,`Settings › Employees › New Hours`,`Attention needed`],[`warning`,`Clinical › Treatment Plan`,`Limited access to this treatment case`],[`info`,`Settings › Employees › New Hours`,`This will update the hours for all selected days…`],[`info`,`Settings › Employees › Assign Role`,`Global access`],[`info`,`Settings › Billing Profile`,`This billing profile is inactive and cannot be edited.`],[`info`,`Clinical › Vitals`,`Blood pressure`],[`danger`,`Settings › Finance, Patients › Insurance`,`Uncompleted fields`]].map(([e,t,n])=>(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold capitalize`,children:e}),(0,_.jsx)(`td`,{className:`text-ink-medium`,children:t}),(0,_.jsx)(`td`,{className:`text-ink-medium`,children:n})]},t+n))})})]})},w={parameters:{controls:{disable:!0}},render:()=>(0,_.jsxs)(f,{children:[(0,_.jsx)(m,{piezas:[{nombre:`Box`,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`,className:`w-[240px]`})},{nombre:`Title`,selector:`p`,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`,className:`w-[240px]`})},{nombre:`Icon`,selector:`svg`,children:(0,_.jsx)(i,{tone:`warning`,title:`Guarantor not assigned`,className:`w-[240px]`})}]}),(0,_.jsx)(h,{titulo:`Colors`,nota:`Tokens de cada tono, de alert.tsx y src/index.css. El borde es el color del título al 25%.`,children:(0,_.jsx)(p,{encabezado:[`Tone`,`Fill`,`Border (25%)`,`Title and icon`],minimo:560,children:v.map(e=>{let t=s(`border ${o[e].caja} ${o[e].color}`);return(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold capitalize`,children:e}),(0,_.jsx)(`td`,{children:(0,_.jsx)(l,{nombre:t.fondo})}),(0,_.jsx)(`td`,{children:(0,_.jsx)(l,{nombre:t.texto})}),(0,_.jsx)(`td`,{children:(0,_.jsx)(l,{nombre:t.texto})})]},e)})})})]})},T=[`Playground`,`Parts`,`States`,`Specs`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <div className="max-w-[560px]">
        <Alert tone="warning" title="Attention needed">
          Select the location assigned to the provider, then set the start and end times in the location&apos;s local time zone.
        </Alert>
      </div>
      <TablaPartes partes={[['Box', 'Caja redondeada (8px) con borde de 1px y fondo del tono. Ocupa el ancho de su contenedor.', 'Alert'], ['Icon', 'Uno por tono, 16px, del color del título: Info, CircleCheck, TriangleAlert, CircleAlert.', 'ALERT_TONES[tone].icono'], ['Title', 'Qué pasa, en una línea corta. 13px Semibold, del color del tono. Obligatorio.', 'title'], ['Text', 'El detalle o qué hacer. 13px, color de texto. Opcional: sin texto, el aviso es sólo el título.', 'children']]} />
    </Lienzo>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Tones" nota="El tono sale de lo que dice el aviso, no del lugar donde va.">
        <div className="flex max-w-[640px] flex-col gap-3">
          {TONOS.map(t => <Alert key={t} tone={t} title={t[0]!.toUpperCase() + t.slice(1)}>{USO[t]}</Alert>)}
        </div>
      </Bloque>
      <Bloque titulo="Content">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Title and text" nota="Guardian de New Patient: el título dice qué pasa y el texto, qué hacer." ancho={440}>
            <Alert tone="warning" title="This patient is under 18.">Add at least one guardian: search for a person in the system or add a new one.</Alert>
          </Muestra>
          <Muestra titulo="Title only" nota="Cuando una línea alcanza: perfil de facturación inactivo." ancho={440}>
            <Alert tone="info" title="This billing profile is inactive and cannot be edited." />
          </Muestra>
          <Muestra titulo="Narrow" nota="En la card del detalle del turno (300px): sólo título." ancho={300}>
            <Alert tone="warning" title="Guarantor not assigned" />
          </Muestra>
          <Muestra titulo="With action" nota="El botón a la derecha, centrado contra el texto." ancho={520}>
            <Alert tone="warning" title="Guarantor not assigned" action={<Button size="sm" variant="secondary">Assign</Button>}>The ledger needs a guarantor to post payments.</Alert>
          </Muestra>
          <Muestra titulo="With action, narrow" nota="Si no entra, el botón baja a otro renglón (#295)." ancho={300}>
            <Alert tone="warning" title="Guarantor not assigned" action={<Button size="sm" variant="secondary">Assign</Button>}>The ledger needs a guarantor to post payments.</Alert>
          </Muestra>
          <Muestra titulo="Long content" nota="El texto largo baja de línea; el ícono queda arriba, alineado al título." ancho={300}>
            <Alert tone="warning" title="Attention needed">
              Select the location assigned to the provider, then set the start and end times in the location&apos;s local time zone. The system will automatically convert and store the shift in Coordinated Universal Time (UTC).
            </Alert>
          </Muestra>
        </div>
      </Bloque>
      <Bloque titulo="In the app" nota="Dónde se usa cada tono hoy.">
        <Tabla encabezado={['Tone', 'Screen', 'Title']} minimo={640}>
          {[['warning', 'Scheduling › Appointment details', 'Guarantor not assigned'], ['warning', 'Patients › New Patient › Guardian', 'This patient is under 18.'], ['warning', 'Settings › Employees › New Hours', 'Attention needed'], ['warning', 'Clinical › Treatment Plan', 'Limited access to this treatment case'], ['info', 'Settings › Employees › New Hours', 'This will update the hours for all selected days…'], ['info', 'Settings › Employees › Assign Role', 'Global access'], ['info', 'Settings › Billing Profile', 'This billing profile is inactive and cannot be edited.'], ['info', 'Clinical › Vitals', 'Blood pressure'], ['danger', 'Settings › Finance, Patients › Insurance', 'Uncompleted fields']].map(([t, pantalla, titulo]) => <tr key={pantalla + titulo}>
              <td className="font-semibold capitalize">{t}</td>
              <td className="text-ink-medium">{pantalla}</td>
              <td className="text-ink-medium">{titulo}</td>
            </tr>)}
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <SpecsMedidas piezas={[{
      nombre: 'Box',
      children: <Alert tone="warning" title="Guarantor not assigned" className="w-[240px]" />
    }, {
      nombre: 'Title',
      selector: 'p',
      children: <Alert tone="warning" title="Guarantor not assigned" className="w-[240px]" />
    }, {
      nombre: 'Icon',
      selector: 'svg',
      children: <Alert tone="warning" title="Guarantor not assigned" className="w-[240px]" />
    }]} />
      <Bloque titulo="Colors" nota="Tokens de cada tono, de alert.tsx y src/index.css. El borde es el color del título al 25%.">
        <Tabla encabezado={['Tone', 'Fill', 'Border (25%)', 'Title and icon']} minimo={560}>
          {TONOS.map(t => {
          const k = tokensDe(\`border \${ALERT_TONES[t].caja} \${ALERT_TONES[t].color}\`);
          return <tr key={t}>
                <td className="font-semibold capitalize">{t}</td>
                <td><Token nombre={k.fondo} /></td>
                <td><Token nombre={k.texto} /></td>
                <td><Token nombre={k.texto} /></td>
              </tr>;
        })}
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as Parts,x as Playground,w as Specs,C as States,T as __namedExportsOrder,b as default};