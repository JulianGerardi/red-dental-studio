import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,n as r,r as i,t as a}from"./Page-ZeHg-Vs5.js";import{s as o,u as s}from"./iframe-DjHOPco7.js";import{a as c,c as l,i as u,n as d,r as f,t as p}from"./tokens-D_GGD2gr.js";function m(e){return e.endsWith(`foreground`)?`text-${e}`:`bg-${e}`}var h,g,_,v,y;function b(){return(b=e((()=>{c(),n(),s(),h=t(),g={title:`Foundations/Colors`,parameters:{layout:`fullscreen`,options:{showPanel:!1}}},_=({color:e})=>(0,h.jsx)(`span`,{className:`inline-block size-9 shrink-0 rounded-md border border-black/10`,style:{background:e}}),v={name:`Colors`,render:()=>(0,h.jsxs)(r,{titulo:`Colors`,bajada:`Salen de src/index.css. Si cambiás un valor ahí, esta página y la app se actualizan juntas.`,children:[(0,h.jsx)(i,{titulo:`Sistema base`,nota:`Convención shadcn/ui: cada token tiene su versión clara y oscura. En Tailwind se usan como bg-primary, text-primary-foreground, border-border, etc.`,children:(0,h.jsx)(`div`,{className:`flex flex-col gap-8`,children:f().map(({grupo:e,filas:t})=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`h3`,{className:`mb-2 text-[13px] font-semibold text-ink-medium`,children:e}),(0,h.jsx)(`div`,{className:`overflow-hidden rounded-lg border border-line`,children:(0,h.jsxs)(`table`,{className:`w-full text-left text-[12.5px]`,children:[(0,h.jsx)(`thead`,{className:`bg-surface-subtle text-[11px] tracking-wide text-ink-muted uppercase`,children:(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Claro`}),(0,h.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Oscuro`}),(0,h.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Token`}),(0,h.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Clase`}),(0,h.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Valor`})]})}),(0,h.jsx)(`tbody`,{children:t.map(e=>(0,h.jsxs)(`tr`,{className:`border-t border-line-soft`,children:[(0,h.jsx)(`td`,{className:`px-3 py-2`,children:(0,h.jsx)(_,{color:p(e.claro)})}),(0,h.jsx)(`td`,{className:`px-3 py-2`,children:e.oscuro?(0,h.jsx)(_,{color:p(e.oscuro)}):(0,h.jsx)(`span`,{className:`text-ink-faint`,children:`-`})}),(0,h.jsx)(`td`,{className:`px-3 py-2`,children:(0,h.jsxs)(a,{children:[`--`,e.nombre]})}),(0,h.jsx)(`td`,{className:`px-3 py-2`,children:(0,h.jsx)(a,{children:m(e.nombre)})}),(0,h.jsxs)(`td`,{className:`px-3 py-2 font-mono text-[12px] text-ink-medium`,children:[u(e.claro)??e.claro,e.oscuro&&(0,h.jsxs)(`span`,{className:`text-ink-faint`,children:[` · `,u(e.oscuro)??e.oscuro]})]})]},e.nombre))})]})})]},e))})}),(0,h.jsx)(i,{titulo:`Tokens de la app`,nota:`Los que se agregaron al rediseño: el azul del Figma (dash-*), estados y neutros semánticos. Viven en el bloque @theme de src/index.css.`,children:(0,h.jsx)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3`,children:d.map(({nombre:e,valor:t})=>(0,h.jsxs)(`div`,{className:`flex items-center gap-3 rounded-lg border border-line p-3`,children:[(0,h.jsx)(_,{color:`var(--${e})`}),(0,h.jsxs)(`div`,{className:`min-w-0`,children:[(0,h.jsxs)(`p`,{className:`truncate font-mono text-[12px] font-medium`,children:[`--`,e]}),(0,h.jsxs)(`p`,{className:`truncate text-[11.5px] text-ink-muted`,children:[`bg-`,e.replace(`color-`,``),` · `,t]})]})]},e))})}),(0,h.jsx)(i,{titulo:`Radio base`,children:(0,h.jsxs)(`p`,{className:`text-[13px] text-ink-medium`,children:[(0,h.jsxs)(a,{children:[`--radius: `,l.radius]}),` - de ahí salen `,(0,h.jsx)(a,{children:`rounded-sm`}),`, `,(0,h.jsx)(a,{children:`rounded-md`}),` y `,(0,h.jsx)(a,{children:`rounded-lg`}),`.`]})}),(0,h.jsx)(i,{titulo:`Do / Don't`,nota:`Sólo los tokens que ya existen; no se suman colores ni se cambia el de una pieza sin aprobación.`,children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,h.jsx)(o,{si:{texto:`El token del rol: dash-bad-fg para borrar, dash-ok-fg para lo que está bien.`,ejemplo:(0,h.jsx)(`span`,{className:`text-[13px] font-semibold text-dash-bad-fg`,children:`Delete`})},no:{texto:`Un hex a mano, aunque se parezca: no sigue el modo oscuro.`,ejemplo:(0,h.jsx)(`span`,{className:`text-[13px] font-semibold`,style:{color:`#d20319`},children:`Delete`})}}),(0,h.jsx)(o,{si:{texto:`Celeste sólo para estado (elegido, actual, sin leer).`,ejemplo:(0,h.jsx)(`span`,{className:`rounded-md bg-dash-count-bg px-3 py-1.5 text-[13px]`,children:`Selected row`})},no:{texto:`Celeste como hover: el hover es gris.`,ejemplo:(0,h.jsx)(`span`,{className:`rounded-md bg-info-bg px-3 py-1.5 text-[13px] text-ink-muted`,children:`Hovered row`})}})]})})]})},y=[`Tokens`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Colors',
  render: () => <Page titulo="Colors" bajada="Salen de src/index.css. Si cambiás un valor ahí, esta página y la app se actualizan juntas.">
      <Seccion titulo="Sistema base" nota="Convención shadcn/ui: cada token tiene su versión clara y oscura. En Tailwind se usan como bg-primary, text-primary-foreground, border-border, etc.">
        <div className="flex flex-col gap-8">
          {gruposDeTokens().map(({
          grupo,
          filas
        }) => <div key={grupo}>
              <h3 className="mb-2 text-[13px] font-semibold text-ink-medium">{grupo}</h3>
              <div className="overflow-hidden rounded-lg border border-line">
                <table className="w-full text-left text-[12.5px]">
                  <thead className="bg-surface-subtle text-[11px] tracking-wide text-ink-muted uppercase">
                    <tr>
                      <th className="px-3 py-2 font-medium">Claro</th>
                      <th className="px-3 py-2 font-medium">Oscuro</th>
                      <th className="px-3 py-2 font-medium">Token</th>
                      <th className="px-3 py-2 font-medium">Clase</th>
                      <th className="px-3 py-2 font-medium">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map(f => <tr key={f.nombre} className="border-t border-line-soft">
                        <td className="px-3 py-2"><Muestra color={aCss(f.claro)} /></td>
                        <td className="px-3 py-2">{f.oscuro ? <Muestra color={aCss(f.oscuro)} /> : <span className="text-ink-faint">-</span>}</td>
                        <td className="px-3 py-2"><Codigo>--{f.nombre}</Codigo></td>
                        <td className="px-3 py-2"><Codigo>{utilidad(f.nombre)}</Codigo></td>
                        <td className="px-3 py-2 font-mono text-[12px] text-ink-medium">
                          {hslAHex(f.claro) ?? f.claro}
                          {f.oscuro && <span className="text-ink-faint"> · {hslAHex(f.oscuro) ?? f.oscuro}</span>}
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
            </div>)}
        </div>
      </Seccion>

      <Seccion titulo="Tokens de la app" nota="Los que se agregaron al rediseño: el azul del Figma (dash-*), estados y neutros semánticos. Viven en el bloque @theme de src/index.css.">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coloresDeTema.map(({
          nombre,
          valor
        }) => <div key={nombre} className="flex items-center gap-3 rounded-lg border border-line p-3">
              <Muestra color={\`var(--\${nombre})\`} />
              <div className="min-w-0">
                <p className="truncate font-mono text-[12px] font-medium">--{nombre}</p>
                <p className="truncate text-[11.5px] text-ink-muted">bg-{nombre.replace('color-', '')} · {valor}</p>
              </div>
            </div>)}
        </div>
      </Seccion>

      <Seccion titulo="Radio base">
        <p className="text-[13px] text-ink-medium">
          <Codigo>--radius: {tokensClaros.radius}</Codigo> - de ahí salen <Codigo>rounded-sm</Codigo>, <Codigo>rounded-md</Codigo> y <Codigo>rounded-lg</Codigo>.
        </p>
      </Seccion>

      <Seccion titulo="Do / Don't" nota="Sólo los tokens que ya existen; no se suman colores ni se cambia el de una pieza sin aprobación.">
        <div className="flex flex-col gap-4">
          <SiNo si={{
          texto: 'El token del rol: dash-bad-fg para borrar, dash-ok-fg para lo que está bien.',
          ejemplo: <span className="text-[13px] font-semibold text-dash-bad-fg">Delete</span>
        }} no={{
          texto: 'Un hex a mano, aunque se parezca: no sigue el modo oscuro.',
          ejemplo: <span className="text-[13px] font-semibold" style={{
            color: '#d20319'
          }}>Delete</span>
        }} />
          <SiNo si={{
          texto: 'Celeste sólo para estado (elegido, actual, sin leer).',
          ejemplo: <span className="rounded-md bg-dash-count-bg px-3 py-1.5 text-[13px]">Selected row</span>
        }} no={{
          texto: 'Celeste como hover: el hover es gris.',
          ejemplo: <span className="rounded-md bg-info-bg px-3 py-1.5 text-[13px] text-ink-muted">Hovered row</span>
        }} />
        </div>
      </Seccion>
    </Page>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Tokens,y as __namedExportsOrder,g as default};