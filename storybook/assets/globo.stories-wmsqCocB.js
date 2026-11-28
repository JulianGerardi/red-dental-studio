import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./utils-D-bRdWGo.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{n as i,t as a}from"./createLucideIcon-CKQsau6G.js";import{n as o,t as s}from"./chevron-down-BGVf7U5Y.js";import{n as c,t as l}from"./clipboard-CdvxvrC0.js";import{n as u,t as d}from"./list-filter-Cd1k-3-g.js";import{n as f,t as p}from"./pill-CiHwQnq1.js";import{v as m,y as h}from"./estilos-De0uCoJt.js";import{n as g,t as _}from"./globo-DN572-kR.js";import{if as v,rf as y}from"./iframe-CQe0BfZT.js";import{d as b,f as x,i as S,l as C,m as w,n as T,o as E,t as D}from"./kit-Di92TvVK.js";var O,k;function A(){return(A=e((()=>{i(),O=[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]],k=a(`bell`,O)})))()}function j({rotulo:e,n:t,size:n}){let{ref:r,m:i}=w();return(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{children:(0,M.jsx)(`div`,{ref:r,className:`inline-block`,children:(0,M.jsx)(_,{n:t,size:n,sinTooltip:!0,texto:[`item`,`items`]})})}),(0,M.jsx)(`td`,{className:`font-semibold`,children:e}),(0,M.jsx)(`td`,{className:`tabular-nums`,children:i?.alto}),(0,M.jsx)(`td`,{className:`tabular-nums`,children:i?.ancho}),(0,M.jsx)(`td`,{className:`tabular-nums`,children:i?.padding}),(0,M.jsxs)(`td`,{className:`tabular-nums`,children:[i?.texto,` · `,i?.peso]}),(0,M.jsx)(`td`,{className:`tabular-nums`,children:i?.radio})]})}var M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{A(),o(),c(),u(),v(),f(),g(),x(),h(),t(),M=r(),N={title:`Elements/Counts`,component:_,parameters:{layout:`padded`,docs:{description:{component:['El único contador de la app (`@/components/ui/globo`), el de la campana: azul con el número en blanco. En cero no se muestra, arriba de 99 dice "99+" y el lector de pantalla oye qué se cuenta (`texto`). *md* (20 px) va junto a un título; *sm* (16 px) sobre un ícono o dentro de un botón.',``,`**Probalo:** en *Playground* cambiá el número, el tamaño y *invertido* desde *Controls*.`].join(`
`)}}},args:{n:4,texto:[`item`,`items`],size:`md`,invertido:!1,sinTooltip:!1},argTypes:{n:{control:`number`,description:`Lo que se cuenta. En cero no se dibuja; arriba de 99, "99+".`},size:{control:`inline-radio`,options:[`md`,`sm`],description:`md junto a un título; sm sobre un ícono o dentro de un botón.`},invertido:{control:`boolean`,description:`Sobre un fondo azul: fondo claro y número azul.`},sinTooltip:{control:`boolean`,description:`Dentro de un botón: sin tooltip, sólo el texto para el lector.`},valor:{control:`text`,description:`Lo que se ve en vez del número, para una proporción ("7/9").`},texto:{table:{disable:!0}},className:{table:{disable:!0}}}},P={},F={parameters:{controls:{disable:!0}},render:()=>(0,M.jsx)(S,{children:(0,M.jsx)(D,{nota:`El ancho se adapta al número. En cero no hay globo; con valor (una proporción) sí.`,children:(0,M.jsxs)(E,{children:[(0,M.jsxs)(T,{rotulo:`Zero`,children:[(0,M.jsx)(`span`,{className:`text-[11px] text-ink-faint`,children:`(hidden)`}),(0,M.jsx)(_,{n:0,texto:[`item`,`items`]})]}),(0,M.jsx)(T,{rotulo:`One digit`,children:(0,M.jsx)(_,{n:4,texto:[`item`,`items`]})}),(0,M.jsx)(T,{rotulo:`Two digits`,children:(0,M.jsx)(_,{n:12,texto:[`item`,`items`]})}),(0,M.jsx)(T,{rotulo:`Over 99`,children:(0,M.jsx)(_,{n:140,texto:[`item`,`items`]})}),(0,M.jsx)(T,{rotulo:`Ratio`,children:(0,M.jsx)(_,{n:9,valor:`7/9`,texto:[`column visible`,`columns visible`]})}),(0,M.jsx)(T,{rotulo:`Small`,children:(0,M.jsx)(_,{n:8,size:`sm`,texto:[`item`,`items`]})}),(0,M.jsx)(T,{rotulo:`Inverted`,children:(0,M.jsx)(`span`,{className:`flex h-9 items-center rounded-lg bg-dash-blue px-3`,children:(0,M.jsx)(_,{n:4,invertido:!0,texto:[`item`,`items`]})})})]})})})},I=[{titulo:`Allergies`,Icono:y,cuenta:4},{titulo:`Medical conditions`,Icono:l,cuenta:4},{titulo:`Medication`,Icono:p,cuenta:12}],L={name:`In context`,parameters:{controls:{disable:!0}},render:()=>(0,M.jsx)(S,{children:(0,M.jsxs)(D,{nota:`El mismo globo en la campana, en un botón de filtro y junto al título de las cards clínicas.`,children:[(0,M.jsxs)(E,{children:[(0,M.jsx)(T,{rotulo:`Bell`,children:(0,M.jsxs)(`span`,{className:`relative inline-flex p-1 text-ink-soft`,children:[(0,M.jsx)(k,{className:`size-5`}),(0,M.jsx)(_,{n:8,size:`sm`,sinTooltip:!0,className:`absolute -top-0.5 -right-0.5`,texto:[`unread notification`,`unread notifications`]})]})}),(0,M.jsx)(T,{rotulo:`Filter`,children:(0,M.jsxs)(`span`,{className:`inline-flex h-8 items-center gap-1.5 rounded-md border border-dash-blue bg-info-bg px-3 text-[13px] text-dash-blue`,children:[(0,M.jsx)(d,{className:`size-4`}),`Filter`,(0,M.jsx)(_,{n:2,size:`sm`,sinTooltip:!0,texto:[`filter applied`,`filters applied`]})]})})]}),(0,M.jsx)(`div`,{className:`mt-4 grid gap-3 sm:grid-cols-3`,children:I.map(({titulo:e,Icono:t,cuenta:r},i)=>(0,M.jsxs)(`div`,{className:n(m,`flex items-center gap-2.5 px-4 py-3`,i===0&&`bg-dash-blue`),children:[(0,M.jsx)(t,{className:n(`size-4 shrink-0`,i===0?`text-white`:`text-ink`)}),(0,M.jsx)(`span`,{className:n(`truncate text-[13px] font-semibold`,i===0?`text-white`:`text-ink`),children:e}),(0,M.jsx)(_,{n:r,invertido:i===0,sinTooltip:!0,texto:[`item on record`,`items on record`]}),(0,M.jsx)(s,{className:n(`ml-auto size-4 shrink-0`,i===0?`rotate-180 text-white`:`text-ink-muted`)})]},e))})]})})},R={parameters:{controls:{disable:!0}},render:()=>(0,M.jsxs)(S,{children:[(0,M.jsx)(D,{titulo:`Size`,nota:`Medidas leídas del globo dibujado. El ancho mínimo es igual al alto: un dígito es un círculo.`,children:(0,M.jsxs)(C,{encabezado:[`Sample`,`Case`,`Height`,`Width`,`Padding`,`Text`,`Radius`],minimo:700,children:[(0,M.jsx)(j,{rotulo:`md · one digit`,n:4,size:`md`}),(0,M.jsx)(j,{rotulo:`md · two digits`,n:12,size:`md`}),(0,M.jsx)(j,{rotulo:`sm · one digit`,n:4,size:`sm`}),(0,M.jsx)(j,{rotulo:`sm · 99+`,n:140,size:`sm`})]})}),(0,M.jsx)(D,{titulo:`Colors`,nota:`Tokens de globo.tsx y src/index.css.`,children:(0,M.jsxs)(C,{encabezado:[`Case`,`Sample`,`Fill`,`Text`],minimo:560,children:[(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Default`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(_,{n:4,sinTooltip:!0,texto:[`item`,`items`]})}),(0,M.jsx)(`td`,{children:(0,M.jsx)(b,{nombre:`dash-blue`})}),(0,M.jsx)(`td`,{children:(0,M.jsx)(b,{nombre:`white`})})]}),(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Inverted`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(`span`,{className:`inline-flex rounded-md bg-dash-blue p-1.5`,children:(0,M.jsx)(_,{n:4,invertido:!0,sinTooltip:!0,texto:[`item`,`items`]})})}),(0,M.jsx)(`td`,{children:(0,M.jsx)(b,{nombre:`info-bg`})}),(0,M.jsx)(`td`,{children:(0,M.jsx)(b,{nombre:`dash-blue`})})]})]})})]})},z=[`Playground`,`States`,`InContext`,`Specs`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque nota="El ancho se adapta al número. En cero no hay globo; con valor (una proporción) sí.">
        <Muestras>
          <ConRotulo rotulo="Zero"><span className="text-[11px] text-ink-faint">(hidden)</span><Globo n={0} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="One digit"><Globo n={4} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Two digits"><Globo n={12} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Over 99"><Globo n={140} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Ratio"><Globo n={9} valor="7/9" texto={['column visible', 'columns visible']} /></ConRotulo>
          <ConRotulo rotulo="Small"><Globo n={8} size="sm" texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Inverted">
            <span className="flex h-9 items-center rounded-lg bg-dash-blue px-3"><Globo n={4} invertido texto={['item', 'items']} /></span>
          </ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'In context',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque nota="El mismo globo en la campana, en un botón de filtro y junto al título de las cards clínicas.">
        <Muestras>
          <ConRotulo rotulo="Bell"><span className="relative inline-flex p-1 text-ink-soft"><Bell className="size-5" /><Globo n={8} size="sm" sinTooltip className="absolute -top-0.5 -right-0.5" texto={['unread notification', 'unread notifications']} /></span></ConRotulo>
          <ConRotulo rotulo="Filter"><span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-dash-blue bg-info-bg px-3 text-[13px] text-dash-blue"><ListFilter className="size-4" />Filter<Globo n={2} size="sm" sinTooltip texto={['filter applied', 'filters applied']} /></span></ConRotulo>
        </Muestras>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {CARDS.map(({
          titulo,
          Icono,
          cuenta
        }, i) => <div key={titulo} className={cn(TARJETA_PANEL, 'flex items-center gap-2.5 px-4 py-3', i === 0 && 'bg-dash-blue')}>
              <Icono className={cn('size-4 shrink-0', i === 0 ? 'text-white' : 'text-ink')} />
              <span className={cn('truncate text-[13px] font-semibold', i === 0 ? 'text-white' : 'text-ink')}>{titulo}</span>
              <Globo n={cuenta} invertido={i === 0} sinTooltip texto={['item on record', 'items on record']} />
              <ChevronDown className={cn('ml-auto size-4 shrink-0', i === 0 ? 'rotate-180 text-white' : 'text-ink-muted')} />
            </div>)}
        </div>
      </Bloque>
    </Lienzo>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Size" nota="Medidas leídas del globo dibujado. El ancho mínimo es igual al alto: un dígito es un círculo.">
        <Tabla encabezado={['Sample', 'Case', 'Height', 'Width', 'Padding', 'Text', 'Radius']} minimo={700}>
          <FilaMedidas rotulo="md · one digit" n={4} size="md" />
          <FilaMedidas rotulo="md · two digits" n={12} size="md" />
          <FilaMedidas rotulo="sm · one digit" n={4} size="sm" />
          <FilaMedidas rotulo="sm · 99+" n={140} size="sm" />
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors" nota="Tokens de globo.tsx y src/index.css.">
        <Tabla encabezado={['Case', 'Sample', 'Fill', 'Text']} minimo={560}>
          <tr><td className="font-semibold">Default</td><td><Globo n={4} sinTooltip texto={['item', 'items']} /></td><td><Token nombre="dash-blue" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Inverted</td><td><span className="inline-flex rounded-md bg-dash-blue p-1.5"><Globo n={4} invertido sinTooltip texto={['item', 'items']} /></span></td><td><Token nombre="info-bg" /></td><td><Token nombre="dash-blue" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...R.parameters?.docs?.source}}}})))()}B();export{L as InContext,P as Playground,R as Specs,F as States,z as __namedExportsOrder,N as default};