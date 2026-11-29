import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{S as n,w as r,x as i}from"./estilos-Cnh9IcHd.js";import{i as a,n as o,r as s,t as c}from"./Page-ZeHg-Vs5.js";import{f as l,l as u}from"./iframe-DYzGrE_P.js";import{a as d,o as f}from"./tokens-BPSxqKrL.js";import{a as p,i as m,o as h}from"./audit-DC0g7uE8.js";var g,_,v,y;function b(){return(b=e((()=>{d(),m(),a(),l(),r(),g=t(),_={title:`Foundations/Radius and shadows`,parameters:{layout:`fullscreen`,options:{showPanel:!1}}},v={name:`Radius and shadows`,render:()=>(0,g.jsxs)(o,{titulo:`Radius and shadows`,bajada:`Los tokens del sistema y lo que el código escribe a mano.`,children:[(0,g.jsx)(s,{titulo:`Radio (tokens)`,nota:`Salen de --radius en src/index.css. avatar es un porcentaje (27%): la esquina crece con el tamaño (Components / Text and data display / Avatars).`,children:(0,g.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:[`sm`,`md`,`lg`,`xl`,`2xl`,`avatar`].map(e=>(0,g.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,g.jsx)(`div`,{className:`size-16 border border-line bg-surface-subtle rounded-${e}`}),(0,g.jsxs)(c,{children:[`rounded-`,e]})]},e))})}),(0,g.jsx)(s,{titulo:`Sombras (tokens)`,children:(0,g.jsx)(`div`,{className:`flex flex-wrap gap-6`,children:f.map(({nombre:e,valor:t})=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,g.jsx)(`div`,{className:`h-16 w-40 rounded-lg bg-white`,style:{boxShadow:`var(--${e})`}}),(0,g.jsx)(c,{children:e.replace(`shadow-`,`shadow-`)}),(0,g.jsx)(`span`,{className:`max-w-40 text-[11px] text-ink-muted`,children:t})]},e))})}),(0,g.jsx)(s,{titulo:`Radios escritos a mano`,nota:`rounded-[…] con valor propio. Cada uno es una decisión que no pasa por un token.`,children:(0,g.jsx)(`ul`,{className:`text-[13px]`,children:p.map(e=>(0,g.jsxs)(`li`,{className:`flex gap-4 border-t border-line-soft py-1.5 first:border-t-0`,children:[(0,g.jsx)(c,{children:e.valor}),(0,g.jsxs)(`span`,{className:`text-ink-muted`,children:[e.usos,` usos en `,e.archivos,` archivos`]})]},e.valor))})}),(0,g.jsx)(s,{titulo:`Sombras escritas a mano`,children:(0,g.jsx)(`ul`,{className:`text-[13px]`,children:h.map(e=>(0,g.jsxs)(`li`,{className:`flex flex-wrap gap-x-4 border-t border-line-soft py-1.5 first:border-t-0`,children:[(0,g.jsx)(c,{children:e.valor.length>90?`${e.valor.slice(0,90)}…`:e.valor}),(0,g.jsxs)(`span`,{className:`text-ink-muted`,children:[e.usos,` usos en `,e.archivos,` archivos`]})]},e.valor))})}),(0,g.jsx)(s,{titulo:`Do / Don't`,children:(0,g.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,g.jsx)(u,{si:{texto:`Dos alturas: la card de página (shadow-panel) y la interna con su filo (shadow-inner-card).`,ejemplo:(0,g.jsx)(`div`,{className:`${n} w-[220px] p-4`,children:(0,g.jsx)(`div`,{className:`${i} p-3 text-[13px]`,children:`Inner card`})})},no:{texto:`Sombras o radios sueltos (shadow-lg, rounded-[5px]).`,ejemplo:(0,g.jsx)(`div`,{className:`w-[220px] rounded-[5px] bg-surface p-4 shadow-lg`,children:(0,g.jsx)(`div`,{className:`rounded-[3px] border border-line p-3 text-[13px] shadow-md`,children:`Inner card`})})}}),(0,g.jsx)(u,{si:{texto:`Campos y botones secondary con shadow-xs.`,ejemplo:(0,g.jsx)(`span`,{className:`inline-flex h-9 items-center rounded-md border border-line bg-surface px-3 text-[13px] shadow-xs`,children:`Field`})},no:{texto:`La sombra escrita como clase arbitraria.`,ejemplo:(0,g.jsx)(`code`,{className:`text-[12px]`,children:`shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]`})}})]})})]})},y=[`Efectos`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Radius and shadows',
  render: () => <Page titulo="Radius and shadows" bajada="Los tokens del sistema y lo que el código escribe a mano.">
      <Seccion titulo="Radio (tokens)" nota="Salen de --radius en src/index.css. avatar es un porcentaje (27%): la esquina crece con el tamaño (Components / Text and data display / Avatars).">
        <div className="flex flex-wrap gap-4">
          {['sm', 'md', 'lg', 'xl', '2xl', 'avatar'].map(r => <div key={r} className="flex flex-col items-center gap-2">
              <div className={\`size-16 border border-line bg-surface-subtle rounded-\${r}\`} />
              <Codigo>rounded-{r}</Codigo>
            </div>)}
        </div>
      </Seccion>

      <Seccion titulo="Sombras (tokens)">
        <div className="flex flex-wrap gap-6">
          {sombrasDeTema.map(({
          nombre,
          valor
        }) => <div key={nombre} className="flex flex-col gap-2">
              <div className="h-16 w-40 rounded-lg bg-white" style={{
            boxShadow: \`var(--\${nombre})\`
          }} />
              <Codigo>{nombre.replace('shadow-', 'shadow-')}</Codigo>
              <span className="max-w-40 text-[11px] text-ink-muted">{valor}</span>
            </div>)}
        </div>
      </Seccion>

      <Seccion titulo="Radios escritos a mano" nota="rounded-[…] con valor propio. Cada uno es una decisión que no pasa por un token.">
        <ul className="text-[13px]">
          {radios.map(r => <li key={r.valor} className="flex gap-4 border-t border-line-soft py-1.5 first:border-t-0">
              <Codigo>{r.valor}</Codigo>
              <span className="text-ink-muted">{r.usos} usos en {r.archivos} archivos</span>
            </li>)}
        </ul>
      </Seccion>

      <Seccion titulo="Sombras escritas a mano">
        <ul className="text-[13px]">
          {sombras.map(s => <li key={s.valor} className="flex flex-wrap gap-x-4 border-t border-line-soft py-1.5 first:border-t-0">
              <Codigo>{s.valor.length > 90 ? \`\${s.valor.slice(0, 90)}…\` : s.valor}</Codigo>
              <span className="text-ink-muted">{s.usos} usos en {s.archivos} archivos</span>
            </li>)}
        </ul>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <div className="flex flex-col gap-4">
          <SiNo si={{
          texto: 'Dos alturas: la card de página (shadow-panel) y la interna con su filo (shadow-inner-card).',
          ejemplo: <div className={\`\${TARJETA_PANEL} w-[220px] p-4\`}><div className={\`\${TARJETA_INTERNA} p-3 text-[13px]\`}>Inner card</div></div>
        }} no={{
          texto: 'Sombras o radios sueltos (shadow-lg, rounded-[5px]).',
          ejemplo: <div className="w-[220px] rounded-[5px] bg-surface p-4 shadow-lg"><div className="rounded-[3px] border border-line p-3 text-[13px] shadow-md">Inner card</div></div>
        }} />
          <SiNo si={{
          texto: 'Campos y botones secondary con shadow-xs.',
          ejemplo: <span className="inline-flex h-9 items-center rounded-md border border-line bg-surface px-3 text-[13px] shadow-xs">Field</span>
        }} no={{
          texto: 'La sombra escrita como clase arbitraria.',
          ejemplo: <code className="text-[12px]">shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]</code>
        }} />
        </div>
      </Seccion>
    </Page>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Efectos,y as __namedExportsOrder,_ as default};