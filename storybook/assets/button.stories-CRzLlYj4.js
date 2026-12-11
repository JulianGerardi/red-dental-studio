import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./arrow-right-BmZVgUe0.js";import{n as i,t as a}from"./plus-Cbf0BrW0.js";import{n as o,t as s}from"./send-8zxCuNWS.js";import{n as c,t as l}from"./trash-2-DEp31W5F.js";import{a as u,n as d,r as f,t as p}from"./button-DZ_UgDvQ.js";import{Hp as m,Vp as h}from"./iframe-CNPsGTLk.js";import{_ as g,d as _,f as v,g as y,i as b,l as x,m as S,n as C,o as w,t as T}from"./kit-BQI-nggt.js";function E({icon:e,iconPosition:t,label:n,state:r,...i}){let o=k[e]??(i.iconOnly?a:null),s=o?(0,O.jsx)(o,{}):null;return(0,O.jsx)(`div`,{className:F[r],children:(0,O.jsx)(f,{...i,"aria-label":i.iconOnly?n:void 0,children:i.iconOnly?s:(0,O.jsxs)(O.Fragment,{children:[t===`start`&&s,n,t===`end`&&s]})})})}function D({s:e}){let{ref:t,m:n}=S();return(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{children:(0,O.jsx)(`div`,{ref:t,children:(0,O.jsxs)(f,{size:e,children:[(0,O.jsx)(a,{}),`Save`]})})}),(0,O.jsx)(`td`,{className:`font-semibold`,children:e}),(0,O.jsx)(`td`,{className:`tabular-nums`,children:n?.alto}),(0,O.jsx)(`td`,{className:`tabular-nums`,children:n?.padding}),(0,O.jsxs)(`td`,{className:`tabular-nums`,children:[n?.texto,` · `,n?.peso]}),(0,O.jsx)(`td`,{className:`tabular-nums`,children:n?.radio}),(0,O.jsx)(`td`,{className:`tabular-nums`,children:n?.gap}),(0,O.jsx)(`td`,{className:`tabular-nums`,children:n?.icono})]})}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),m(),i(),o(),c(),u(),v(),y(),O=t(),k={none:null,Plus:a,Download:h,Send:s,Trash2:l,ArrowRight:r},A=Object.keys(d),j=Object.keys(p),M={primary:`The main action of the screen or dialog. Only one per view.`,secondary:`Next to the primary one: Cancel, Back, Export.`,ghost:`Low emphasis, no box: toolbars and row actions.`,tonal:`Secondary action that has to stand out without competing with the primary: Clinical Mode, Apply credit, Generate narrative.`,link:`Reads as a link: navigate or see more.`,destructive:`Deletes or discards. Usually inside a confirmation dialog.`,success:`Starts or arrives: Check In on an appointment. Same green as the Check In pill.`},N={destructive:`Delete`,success:`Check in`,tonal:`Clinical Mode`},P={sm:`28px`,md:`32px`,lg:`36px`},F={default:``,hover:`pseudo-hover-all`,pressed:`pseudo-active-all`,focus:`pseudo-focus-visible-all pseudo-focus-all`},I={title:`Components/Actions/Buttons`,component:f,parameters:{layout:`padded`,docs:{description:{component:["El botón estándar de la app (`@/components/ui/button`). Cada variante es el look más usado en el código para ese tipo de botón y los tamaños son las tres alturas más usadas.",``,`**Cuál usar:** *Primary* para la acción principal (una por vista) · *Secondary* para la alternativa (Cancel, Back) · *Ghost* para acciones de poco peso · *Link* para navegar · *Destructive* para borrar, descartar o cancelar un turno · *Success* para lo que arranca o llega (Check In del turno). En los turnos del Dashboard el color dice la acción: Check In verde, Check Out azul, Cancel rojo (2026-10-13).`,``,`**Probalo:** en *Playground* cambiá variante, tamaño, texto, ícono y estado desde el panel *Controls*.`].join(`
`)}}},args:{variant:`primary`,size:`lg`,label:`Save`,icon:`none`,iconPosition:`start`,iconOnly:!1,disabled:!1,loading:!1,state:`default`},argTypes:{variant:{control:`inline-radio`,options:A,description:`Tipo de botón.`},size:{control:`inline-radio`,options:j,description:`sm 28px · md 32px · lg 36px.`},label:{control:`text`,description:`Texto del botón.`},icon:{control:`select`,options:Object.keys(k),description:`Ícono de lucide-react.`},iconPosition:{control:`inline-radio`,options:[`start`,`end`],description:`Antes o después del texto.`},iconOnly:{control:`boolean`,description:`Botón cuadrado con sólo el ícono. Necesita aria-label.`},disabled:{control:`boolean`},loading:{control:`boolean`,description:`Spinner y deshabilitado mientras dura la acción.`},motivo:{control:`text`,description:`Por qué no se puede (sin permiso, falta algo): lo apaga y lo dice en un tooltip. Ver Patterns / Permissions.`},state:{control:`inline-radio`,options:[`default`,`hover`,`pressed`,`focus`],description:`Fuerza un estado para verlo sin interactuar.`,table:{category:`Preview`}},children:{table:{disable:!0}},className:{table:{disable:!0}}}},L={render:e=>(0,O.jsx)(E,{...e})},R={parameters:{controls:{include:[`size`,`label`]}},render:({size:e,label:t})=>(0,O.jsx)(b,{children:(0,O.jsx)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6`,children:A.map(n=>(0,O.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,O.jsx)(f,{variant:n,size:e,children:N[n]??t}),(0,O.jsx)(`p`,{className:`text-[12px] font-semibold capitalize`,children:n}),(0,O.jsx)(`p`,{className:`text-[12px] leading-snug text-ink-muted`,children:M[n]})]},n))})})},z={parameters:{controls:{include:[`variant`,`label`]}},render:({variant:e,label:t})=>(0,O.jsx)(b,{children:(0,O.jsxs)(w,{children:[j.map(n=>(0,O.jsx)(C,{rotulo:`${n} · ${P[n]}`,children:(0,O.jsx)(f,{variant:e,size:n,children:t})},n)),j.map(t=>(0,O.jsx)(C,{rotulo:`icon ${t}`,children:(0,O.jsx)(f,{variant:e,size:t,iconOnly:!0,"aria-label":`Add`,children:(0,O.jsx)(a,{})})},`i-${t}`))]})})},B=[[`Default`,`default`],[`Hover`,`hover`],[`Pressed`,`pressed`],[`Focus (keyboard)`,`focus`],[`Disabled`,`disabled`],[`Loading`,`loading`],[`Disabled with reason`,`motivo`]],V={parameters:{controls:{include:[`size`]}},render:({size:e})=>(0,O.jsx)(b,{children:(0,O.jsx)(x,{encabezado:[`Variant`,...B.map(([e])=>e)],minimo:940,children:A.map(t=>(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{className:`font-semibold capitalize`,children:t}),B.map(([n,r])=>(0,O.jsx)(`td`,{children:(0,O.jsx)(`div`,{className:r===`disabled`||r===`loading`||r===`motivo`?``:F[r],children:(0,O.jsx)(f,{variant:t,size:e,disabled:r===`disabled`,loading:r===`loading`,motivo:r===`motivo`?`You do not have permission to perform this action.`:void 0,children:N[t]??`Save`})})},n))]},t))})})},H={parameters:{controls:{include:[`variant`,`size`]}},render:({variant:e,size:t})=>(0,O.jsxs)(w,{children:[(0,O.jsx)(C,{rotulo:`Icon first`,children:(0,O.jsxs)(f,{variant:e,size:t,children:[(0,O.jsx)(a,{}),`New patient`]})}),(0,O.jsx)(C,{rotulo:`Icon last`,children:(0,O.jsxs)(f,{variant:e,size:t,children:[`Next`,(0,O.jsx)(r,{})]})}),(0,O.jsx)(C,{rotulo:`Icon only`,children:(0,O.jsx)(f,{variant:e,size:t,iconOnly:!0,"aria-label":`Download`,children:(0,O.jsx)(h,{})})})]})},U={parameters:{controls:{disable:!0}},render:()=>(0,O.jsxs)(b,{children:[(0,O.jsx)(T,{titulo:`Sizes`,nota:`Medidas leídas del botón ya dibujado.`,children:(0,O.jsx)(x,{encabezado:[`Sample`,`Size`,`Height`,`Padding`,`Text`,`Radius`,`Gap`,`Icon`],minimo:760,children:j.map(e=>(0,O.jsx)(D,{s:e},e))})}),(0,O.jsx)(T,{titulo:`Colors`,nota:`Los tokens de cada variante. Salen de button.tsx y su valor de src/index.css: si cambia uno, cambia acá.`,children:(0,O.jsx)(x,{encabezado:[`Variant`,`Fill`,`Text`,`Border`,`Hover fill`,`Focus ring`],minimo:900,children:A.map(e=>{let t=g(d[e]);return(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{className:`font-semibold capitalize`,children:e}),(0,O.jsx)(`td`,{children:(0,O.jsx)(_,{nombre:t.fondo})}),(0,O.jsx)(`td`,{children:(0,O.jsx)(_,{nombre:t.texto})}),(0,O.jsx)(`td`,{children:(0,O.jsx)(_,{nombre:t.borde})}),(0,O.jsx)(`td`,{children:(0,O.jsx)(_,{nombre:t.fondoHover})}),(0,O.jsx)(`td`,{children:(0,O.jsx)(_,{nombre:t.foco})})]},e)})})}),(0,O.jsx)(T,{titulo:`Shared rules`,children:(0,O.jsxs)(`ul`,{className:`flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium`,children:[(0,O.jsx)(`li`,{children:`Radius 6px and Medium weight on every size.`}),(0,O.jsx)(`li`,{children:`Focus with the keyboard: 2px ring, 2px away from the button, in the variant’s color.`}),(0,O.jsx)(`li`,{children:`Disabled and loading: 40% opacity and no pointer events.`}),(0,O.jsxs)(`li`,{children:[`Disabled with a reason (`,(0,O.jsx)(`code`,{children:`motivo`}),`): same look, and the reason in a tooltip on hover or Tab. Never disabled without saying why when it is a permission.`]})]})})]})},W=[`Playground`,`Variants`,`Sizes`,`States`,`WithIcon`,`Specs`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ['size', 'label']
    }
  },
  render: ({
    size,
    label
  }) => <Lienzo>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {VARIANTES.map(v => <div key={v} className="flex flex-col items-start gap-2">
            <Button variant={v} size={size}>{TEXTO[v] ?? label}</Button>
            <p className="text-[12px] font-semibold capitalize">{v}</p>
            <p className="text-[12px] leading-snug text-ink-muted">{USO[v]}</p>
          </div>)}
      </div>
    </Lienzo>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ['variant', 'label']
    }
  },
  render: ({
    variant,
    label
  }) => <Lienzo>
      <Muestras>
        {TAMANOS.map(s => <ConRotulo key={s} rotulo={\`\${s} · \${ALTO[s]}\`}><Button variant={variant} size={s}>{label}</Button></ConRotulo>)}
        {TAMANOS.map(s => <ConRotulo key={\`i-\${s}\`} rotulo={\`icon \${s}\`}><Button variant={variant} size={s} iconOnly aria-label="Add"><Plus /></Button></ConRotulo>)}
      </Muestras>
    </Lienzo>
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ['size']
    }
  },
  render: ({
    size
  }) => <Lienzo>
      <Tabla encabezado={['Variant', ...COLUMNAS_ESTADO.map(([n]) => n)]} minimo={940}>
        {VARIANTES.map(v => <tr key={v}>
            <td className="font-semibold capitalize">{v}</td>
            {COLUMNAS_ESTADO.map(([n, e]) => <td key={n}>
                <div className={e === 'disabled' || e === 'loading' || e === 'motivo' ? '' : PSEUDO[e]}>
                  <Button variant={v} size={size} disabled={e === 'disabled'} loading={e === 'loading'} motivo={e === 'motivo' ? 'You do not have permission to perform this action.' : undefined}>{TEXTO[v] ?? 'Save'}</Button>
                </div>
              </td>)}
          </tr>)}
      </Tabla>
    </Lienzo>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ['variant', 'size']
    }
  },
  render: ({
    variant,
    size
  }) => <Muestras>
      <ConRotulo rotulo="Icon first"><Button variant={variant} size={size}><Plus />New patient</Button></ConRotulo>
      <ConRotulo rotulo="Icon last"><Button variant={variant} size={size}>Next<ArrowRight /></Button></ConRotulo>
      <ConRotulo rotulo="Icon only"><Button variant={variant} size={size} iconOnly aria-label="Download"><Download /></Button></ConRotulo>
    </Muestras>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Sizes" nota="Medidas leídas del botón ya dibujado.">
        <Tabla encabezado={['Sample', 'Size', 'Height', 'Padding', 'Text', 'Radius', 'Gap', 'Icon']} minimo={760}>
          {TAMANOS.map(s => <FilaTamano key={s} s={s} />)}
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors" nota="Los tokens de cada variante. Salen de button.tsx y su valor de src/index.css: si cambia uno, cambia acá.">
        <Tabla encabezado={['Variant', 'Fill', 'Text', 'Border', 'Hover fill', 'Focus ring']} minimo={900}>
          {VARIANTES.map(v => {
          const t = tokensDe(BUTTON_VARIANTS[v]);
          return <tr key={v}>
                <td className="font-semibold capitalize">{v}</td>
                <td><Token nombre={t.fondo} /></td>
                <td><Token nombre={t.texto} /></td>
                <td><Token nombre={t.borde} /></td>
                <td><Token nombre={t.fondoHover} /></td>
                <td><Token nombre={t.foco} /></td>
              </tr>;
        })}
        </Tabla>
      </Bloque>
      <Bloque titulo="Shared rules">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
          <li>Radius 6px and Medium weight on every size.</li>
          <li>Focus with the keyboard: 2px ring, 2px away from the button, in the variant’s color.</li>
          <li>Disabled and loading: 40% opacity and no pointer events.</li>
          <li>Disabled with a reason (<code>motivo</code>): same look, and the reason in a tooltip on hover or Tab. Never disabled without saying why when it is a permission.</li>
        </ul>
      </Bloque>
    </Lienzo>
}`,...U.parameters?.docs?.source}}}})))()}G();export{L as Playground,z as Sizes,U as Specs,V as States,R as Variants,H as WithIcon,W as __namedExportsOrder,I as default};