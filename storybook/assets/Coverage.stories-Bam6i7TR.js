import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,n as r,r as i,t as a}from"./Page-ZeHg-Vs5.js";import{n as o,r as s}from"./iframe-DBs1LwA-.js";function c({n:e,de:t,titulo:n,nota:r,ok:i}){return(0,l.jsxs)(`div`,{className:`rounded-lg border border-line bg-white p-4`,children:[(0,l.jsxs)(`p`,{className:`text-[26px] font-bold tabular-nums`,children:[e,t!==void 0&&(0,l.jsxs)(`span`,{className:`text-ink-faint`,children:[` / `,t]})]}),(0,l.jsx)(`p`,{className:`text-[13px] font-semibold ${i?`text-dash-ok-fg`:`text-warn-fg`}`,children:n}),r&&(0,l.jsx)(`p`,{className:`mt-1 text-[12px] text-ink-muted`,children:r})]})}var l,u,d,f,p,m;function h(){return(h=e((()=>{s(),n(),l=t(),u={title:`Resources/Audit/Documentation coverage`,parameters:{layout:`fullscreen`,options:{showPanel:!1}}},d=[`disabled`,`error`,`loading`,`empty`,`selected`],f={story:{texto:`✓`,clase:`bg-dash-ok-bg text-dash-ok-fg`,ayuda:`Un story lo muestra`},exenta:{texto:`≈`,clase:`bg-dash-count-bg text-dash-blue-hover`,ayuda:`Lo muestra otro story (ver exenciones)`},na:{texto:`n/a`,clase:`bg-surface-muted text-ink-muted`,ayuda:`No aplica (ver motivo)`},falta:{texto:`✗`,clase:`bg-dash-bad-bg text-dash-bad-fg`,ayuda:`Falta documentarlo`}},p={name:`Documentation coverage`,render:()=>{let e=o;return(0,l.jsxs)(r,{titulo:`Documentation coverage`,bajada:`Qué parte del código tiene su documentación en Storybook. Se recalcula en cada build leyendo los archivos; si un componente, una pantalla o un estado nuevo no está documentado, acá figura como faltante y npm run ds:check falla.`,children:[(0,l.jsx)(i,{titulo:`Summary`,children:(0,l.jsxs)(`div`,{className:`grid grid-cols-2 gap-3 lg:grid-cols-5`,children:[(0,l.jsx)(c,{n:e.componentes.conStory+e.componentes.enAnfitrion,de:e.componentes.total,titulo:`Component files`,nota:`${e.componentes.enAnfitrion} se ven dentro de su anfitrión`,ok:e.componentes.sinStory.length===0}),(0,l.jsx)(c,{n:e.rutas.conStory,de:e.rutas.total,titulo:`Screens (routes)`,ok:e.rutas.sinStory.length===0}),(0,l.jsx)(c,{n:e.internos.conStory,de:e.internos.total,titulo:`React components incl. internal pieces`,ok:e.internos.sinStory.length===0}),(0,l.jsx)(c,{n:e.estados.matriz.length-e.estados.sinCubrir.length,de:e.estados.matriz.length,titulo:`Components with all their states shown`,nota:`disabled, error, loading, empty, selected`,ok:e.estados.sinCubrir.length===0}),(0,l.jsx)(c,{n:e.colores.sinToken,titulo:`Hand-written colors without a token`,nota:`Tope actual: ${e.colores.baseline}`,ok:e.colores.sinToken===0})]})}),(0,l.jsxs)(i,{titulo:`Confidentally UI checklist`,nota:`Lo que tiene que tener cada página de componente: poder probarlo (Playground con controles) y explicar por qué es así (decisiones escritas en su código). Todas las páginas muestran además cómo se ve en celular, tablet y escritorio, y dónde se usa en la app.`,children:[(0,l.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2`,children:[(0,l.jsx)(c,{n:e.biblia.total-e.biblia.sinPlayground.length,de:e.biblia.total,titulo:`With a Playground to try it`,nota:`Un Playground propio o controles en su página, o una página de Elements que lo documenta`,ok:e.biblia.sinPlayground.length===0}),(0,l.jsx)(c,{n:e.biblia.total-e.biblia.sinDecisiones.length,de:e.biblia.total,titulo:`With design decisions in code`,nota:`Comentarios que explican por qué`,ok:e.biblia.sinDecisiones.length===0})]}),(0,l.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-[12px] font-semibold text-ink-muted`,children:`Still without a Playground`}),(0,l.jsx)(`ul`,{className:`mt-1 flex flex-col gap-0.5 text-[12.5px]`,children:e.biblia.sinPlayground.map(e=>(0,l.jsx)(`li`,{children:(0,l.jsx)(a,{children:e.replace(`components/`,``)})},e))})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-[12px] font-semibold text-ink-muted`,children:`Still without written decisions`}),(0,l.jsx)(`ul`,{className:`mt-1 flex flex-col gap-0.5 text-[12.5px]`,children:e.biblia.sinDecisiones.map(e=>(0,l.jsx)(`li`,{children:(0,l.jsx)(a,{children:e.replace(`components/`,``)})},e))})]})]})]}),(0,l.jsx)(i,{titulo:`States matrix`,nota:`Cada componente con story y los estados que su código soporta. Hover y foco se ven en Components / Actions / Buttons y Components / Forms and input / Fields; acá van los que cambian el contenido o la interacción.`,children:(0,l.jsx)(`div`,{className:`overflow-x-auto rounded-lg border border-line`,children:(0,l.jsxs)(`table`,{className:`w-full text-left text-[12px]`,children:[(0,l.jsx)(`thead`,{className:`bg-surface-subtle text-[11px] tracking-wide text-ink-muted uppercase`,children:(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`th`,{className:`px-3 py-2`,children:`Component`}),d.map(e=>(0,l.jsx)(`th`,{className:`px-3 py-2 text-center`,children:e},e))]})}),(0,l.jsx)(`tbody`,{children:e.estados.matriz.map(e=>(0,l.jsxs)(`tr`,{className:`border-t border-line-soft`,children:[(0,l.jsx)(`td`,{className:`px-3 py-1.5 font-mono text-[11.5px]`,children:e.archivo.replace(`components/`,``)}),d.map(t=>{let n=e.estados[t];return(0,l.jsx)(`td`,{className:`px-3 py-1.5 text-center`,children:n?(0,l.jsx)(`span`,{title:f[n].ayuda,className:`inline-block min-w-7 rounded px-1.5 py-0.5 text-[11px] font-semibold ${f[n].clase}`,children:f[n].texto}):(0,l.jsx)(`span`,{className:`text-ink-faint`,children:`·`})},t)})]},e.archivo))})]})})}),(0,l.jsx)(i,{titulo:`Exemptions`,nota:`Estados que un componente soporta pero no tienen story propio, con el motivo. Cada una se valida: si apunta a un story que ya no existe, ds:check falla.`,children:(0,l.jsx)(`ul`,{className:`flex flex-col gap-2 text-[12.5px]`,children:Object.entries(e.estados.exenciones).flatMap(([e,t])=>Object.entries(t).map(([t,n])=>(0,l.jsxs)(`li`,{className:`rounded-lg border border-line bg-white p-3`,children:[(0,l.jsxs)(`p`,{children:[(0,l.jsx)(a,{children:e.replace(`components/`,``)}),` · `,(0,l.jsx)(`b`,{children:t}),` · `,n.na?`n/a`:(0,l.jsxs)(l.Fragment,{children:[`lo muestra `,(0,l.jsx)(a,{children:n.story})]})]}),(0,l.jsx)(`p`,{className:`mt-1 text-ink-muted`,children:n.reason})]},`${e}-${t}`)))})}),(0,l.jsx)(i,{titulo:`Exported but not used by the app`,nota:`${e.sinUso.length} componentes exportados que ninguna pantalla importa (sólo los importan stories). Son candidatos a borrarse o a conectarse; siguen documentados hasta decidirlo.`,children:(0,l.jsx)(`ul`,{className:`grid grid-cols-1 gap-1 text-[12px] sm:grid-cols-2`,children:e.sinUso.map(e=>(0,l.jsx)(`li`,{children:(0,l.jsx)(a,{children:e})},e))})})]})}},m=[`Cobertura`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Documentation coverage',
  render: () => {
    const c = cobertura;
    return <Page titulo="Documentation coverage" bajada="Qué parte del código tiene su documentación en Storybook. Se recalcula en cada build leyendo los archivos; si un componente, una pantalla o un estado nuevo no está documentado, acá figura como faltante y npm run ds:check falla.">
        <Seccion titulo="Summary">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <Cifra n={c.componentes.conStory + c.componentes.enAnfitrion} de={c.componentes.total} titulo="Component files" nota={\`\${c.componentes.enAnfitrion} se ven dentro de su anfitrión\`} ok={c.componentes.sinStory.length === 0} />
            <Cifra n={c.rutas.conStory} de={c.rutas.total} titulo="Screens (routes)" ok={c.rutas.sinStory.length === 0} />
            <Cifra n={c.internos.conStory} de={c.internos.total} titulo="React components incl. internal pieces" ok={c.internos.sinStory.length === 0} />
            <Cifra n={c.estados.matriz.length - c.estados.sinCubrir.length} de={c.estados.matriz.length} titulo="Components with all their states shown" nota="disabled, error, loading, empty, selected" ok={c.estados.sinCubrir.length === 0} />
            <Cifra n={c.colores.sinToken} titulo="Hand-written colors without a token" nota={\`Tope actual: \${c.colores.baseline}\`} ok={c.colores.sinToken === 0} />
          </div>
        </Seccion>

        <Seccion titulo="Confidentally UI checklist" nota="Lo que tiene que tener cada página de componente: poder probarlo (Playground con controles) y explicar por qué es así (decisiones escritas en su código). Todas las páginas muestran además cómo se ve en celular, tablet y escritorio, y dónde se usa en la app.">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Cifra n={c.biblia.total - c.biblia.sinPlayground.length} de={c.biblia.total} titulo="With a Playground to try it" nota="Un Playground propio o controles en su página, o una página de Elements que lo documenta" ok={c.biblia.sinPlayground.length === 0} />
            <Cifra n={c.biblia.total - c.biblia.sinDecisiones.length} de={c.biblia.total} titulo="With design decisions in code" nota="Comentarios que explican por qué" ok={c.biblia.sinDecisiones.length === 0} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-[12px] font-semibold text-ink-muted">Still without a Playground</p>
              <ul className="mt-1 flex flex-col gap-0.5 text-[12.5px]">{c.biblia.sinPlayground.map(a => <li key={a}><Codigo>{a.replace('components/', '')}</Codigo></li>)}</ul>
            </div>
            <div>
              <p className="text-[12px] font-semibold text-ink-muted">Still without written decisions</p>
              <ul className="mt-1 flex flex-col gap-0.5 text-[12.5px]">{c.biblia.sinDecisiones.map(a => <li key={a}><Codigo>{a.replace('components/', '')}</Codigo></li>)}</ul>
            </div>
          </div>
        </Seccion>

        <Seccion titulo="States matrix" nota="Cada componente con story y los estados que su código soporta. Hover y foco se ven en Components / Actions / Buttons y Components / Forms and input / Fields; acá van los que cambian el contenido o la interacción.">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-left text-[12px]">
              <thead className="bg-surface-subtle text-[11px] tracking-wide text-ink-muted uppercase">
                <tr><th className="px-3 py-2">Component</th>{ESTADOS.map(e => <th key={e} className="px-3 py-2 text-center">{e}</th>)}</tr>
              </thead>
              <tbody>
                {c.estados.matriz.map(f => <tr key={f.archivo} className="border-t border-line-soft">
                    <td className="px-3 py-1.5 font-mono text-[11.5px]">{f.archivo.replace('components/', '')}</td>
                    {ESTADOS.map(e => {
                  const r = (f.estados as unknown as Record<string, Resultado>)[e];
                  return <td key={e} className="px-3 py-1.5 text-center">{r ? <span title={ETIQUETA[r].ayuda} className={\`inline-block min-w-7 rounded px-1.5 py-0.5 text-[11px] font-semibold \${ETIQUETA[r].clase}\`}>{ETIQUETA[r].texto}</span> : <span className="text-ink-faint">·</span>}</td>;
                })}
                  </tr>)}
              </tbody>
            </table>
          </div>
        </Seccion>

        <Seccion titulo="Exemptions" nota="Estados que un componente soporta pero no tienen story propio, con el motivo. Cada una se valida: si apunta a un story que ya no existe, ds:check falla.">
          <ul className="flex flex-col gap-2 text-[12.5px]">
            {Object.entries(c.estados.exenciones).flatMap(([archivo, estados]) => Object.entries(estados as Record<string, {
            na?: boolean;
            story?: string;
            reason: string;
          }>).map(([estado, ex]) => <li key={\`\${archivo}-\${estado}\`} className="rounded-lg border border-line bg-white p-3">
                  <p><Codigo>{archivo.replace('components/', '')}</Codigo> · <b>{estado}</b> · {ex.na ? 'n/a' : <>lo muestra <Codigo>{ex.story}</Codigo></>}</p>
                  <p className="mt-1 text-ink-muted">{ex.reason}</p>
                </li>))}
          </ul>
        </Seccion>

        <Seccion titulo="Exported but not used by the app" nota={\`\${c.sinUso.length} componentes exportados que ninguna pantalla importa (sólo los importan stories). Son candidatos a borrarse o a conectarse; siguen documentados hasta decidirlo.\`}>
          <ul className="grid grid-cols-1 gap-1 text-[12px] sm:grid-cols-2">
            {c.sinUso.map(n => <li key={n}><Codigo>{n}</Codigo></li>)}
          </ul>
        </Seccion>
      </Page>;
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Cobertura,m as __namedExportsOrder,u as default};