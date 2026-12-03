import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./calendar-check-9hsaj56T.js";import{n as i,t as a}from"./dollar-sign-CAQWhg7h.js";import{n as o,t as s}from"./users-DciDZrSY.js";import{D as c,k as l}from"./estilos-C9UKuI3a.js";import{n as u,t as d}from"./stat-card-k3NGlAf0.js";import{mp as f,pp as p}from"./iframe-7EtmM6PZ.js";import{f as m,i as h,n as g,o as _,s as v,t as y,u as b}from"./kit-BQI-nggt.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),i(),o(),f(),m(),l(),u(),x=t(),S={title:`Components/Text and data display/StatCard`,parameters:{layout:`padded`,docs:{description:{component:["La métrica **estándar**: ícono, rótulo, ⓘ con qué cuenta el número y el valor destacado. Ledger (Patient balance, Unapplied credits…), Billing (Today) y el resumen de *Compare fees*. La métrica **compacta** del Dashboard (rótulo y número en una línea) es `StatStrip`.",``,"Sobre el fondo gris va como card de página; adentro de otra card, con `interna` (InnerCard). `enFila` alinea los valores aunque un rótulo ocupe dos líneas; `filaSiNoEntra` la pasa a una fila cuando el panel es bajo (Today de Billing).",``,"**Probalo:** en *Playground* cambiá el rótulo, el valor y prendé `interna`."].join(`
`)}}},args:{label:`Patient balance`,value:`$10,998.00`,info:`What the patient owes after insurance.`,interna:!1},argTypes:{label:{control:`text`},value:{control:`text`},info:{control:`text`,description:`El ⓘ: qué cuenta el número. Toda métrica lleva el suyo.`},interna:{control:`boolean`,description:`Adentro de otra card.`}}},C={render:e=>(0,x.jsx)(`div`,{className:e.interna?`${c} w-[320px] p-4`:`w-[280px]`,children:(0,x.jsx)(d,{icon:a,...e})})},w={parameters:{controls:{disable:!0}},render:()=>(0,x.jsx)(h,{children:(0,x.jsx)(y,{titulo:`Parts`,children:(0,x.jsx)(b,{partes:[[`Ícono`,`En su cuadrado celeste, arriba a la izquierda.`,`LucideIcon`],[`Rótulo`,`13px ink-muted; hasta dos líneas.`,`span`],[`ⓘ`,`Qué cuenta el número.`,`InfoTip`],[`Valor`,`26px Bold, cifras del mismo ancho.`,`span`]]})})})},T={parameters:{controls:{disable:!0}},render:()=>(0,x.jsxs)(h,{children:[(0,x.jsx)(y,{titulo:`Variants`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(g,{rotulo:`Page card`,children:(0,x.jsx)(`div`,{className:`w-[260px]`,children:(0,x.jsx)(d,{icon:p,label:`Unapplied credits`,value:`$150.00`,info:`Payments not applied to a charge yet.`})})}),(0,x.jsx)(g,{rotulo:`Inside a card (interna)`,children:(0,x.jsx)(`div`,{className:`${c} w-[300px] p-4`,children:(0,x.jsx)(d,{interna:!0,icon:r,label:`Payments today`,value:`12`,info:`Payments posted today.`})})}),(0,x.jsx)(g,{rotulo:`Long label`,children:(0,x.jsx)(`div`,{className:`w-[220px]`,children:(0,x.jsx)(d,{icon:s,label:`Open charges older than 90 days`,value:`8`,info:`Charges with balance older than 90 days.`})})})]})}),(0,x.jsx)(y,{titulo:`In a row (enFila)`,nota:`Los valores quedan alineados aunque un rótulo ocupe dos líneas.`,children:(0,x.jsxs)(`div`,{className:`grid max-w-[720px] grid-cols-3 gap-4`,children:[(0,x.jsx)(d,{enFila:!0,icon:a,label:`Patient balance`,value:`$10,998.00`,info:`Balance`}),(0,x.jsx)(d,{enFila:!0,icon:s,label:`Patient responsibility after insurance`,value:`$6,308.00`,info:`Responsibility`}),(0,x.jsx)(d,{enFila:!0,icon:p,label:`Unapplied credits`,value:`$150.00`,info:`Credits`})]})})]})},E={parameters:{controls:{disable:!0}},render:()=>(0,x.jsx)(v,{piezas:[{nombre:`StatCard`,children:(0,x.jsx)(d,{icon:a,label:`Patient balance`,value:`$10,998.00`,info:`Balance`})}]})},D=[`Playground`,`Parts`,`States`,`Specs`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:"{\n  render: a => <div className={a.interna ? `${TARJETA_PANEL} w-[320px] p-4` : 'w-[280px]'}><StatCard icon={DollarSign} {...a} /></div>\n}",...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Ícono', 'En su cuadrado celeste, arriba a la izquierda.', 'LucideIcon'], ['Rótulo', '13px ink-muted; hasta dos líneas.', 'span'], ['ⓘ', 'Qué cuenta el número.', 'InfoTip'], ['Valor', '26px Bold, cifras del mismo ancho.', 'span']]} />
      </Bloque>
    </Lienzo>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Variants">
        <Muestras>
          <ConRotulo rotulo="Page card"><div className="w-[260px]"><StatCard icon={Wallet} label="Unapplied credits" value="$150.00" info="Payments not applied to a charge yet." /></div></ConRotulo>
          <ConRotulo rotulo="Inside a card (interna)"><div className={\`\${TARJETA_PANEL} w-[300px] p-4\`}><StatCard interna icon={CalendarCheck} label="Payments today" value="12" info="Payments posted today." /></div></ConRotulo>
          <ConRotulo rotulo="Long label"><div className="w-[220px]"><StatCard icon={Users} label="Open charges older than 90 days" value="8" info="Charges with balance older than 90 days." /></div></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="In a row (enFila)" nota="Los valores quedan alineados aunque un rótulo ocupe dos líneas.">
        <div className="grid max-w-[720px] grid-cols-3 gap-4">
          <StatCard enFila icon={DollarSign} label="Patient balance" value="$10,998.00" info="Balance" />
          <StatCard enFila icon={Users} label="Patient responsibility after insurance" value="$6,308.00" info="Responsibility" />
          <StatCard enFila icon={Wallet} label="Unapplied credits" value="$150.00" info="Credits" />
        </div>
      </Bloque>
    </Lienzo>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SpecsMedidas piezas={[{
    nombre: 'StatCard',
    children: <StatCard icon={DollarSign} label="Patient balance" value="$10,998.00" info="Balance" />
  }]} />
}`,...E.parameters?.docs?.source}}}})))()}O();export{w as Parts,C as Playground,E as Specs,T as States,D as __namedExportsOrder,S as default};