import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,n as r,r as i,t as a}from"./Page-ZeHg-Vs5.js";import{f as o,l as s,u as c}from"./iframe-DYzGrE_P.js";import{a as l,l as u}from"./tokens-BPSxqKrL.js";import{i as d,s as f}from"./audit-DC0g7uE8.js";var p,m,h,g,_;function v(){return(v=e((()=>{l(),d(),n(),o(),p=t(),m={title:`Foundations/Typography`,parameters:{layout:`fullscreen`,options:{showPanel:!1}}},h=`Sarah Stone, treatment plan accepted`,g={name:`Typography`,render:()=>(0,p.jsxs)(r,{titulo:`Typography`,bajada:`Una sola familia, Inter. La escala sale de lo que el código usa hoy: cada tamaño con la cantidad de veces que aparece.`,children:[(0,p.jsxs)(i,{titulo:`Familia`,children:[(0,p.jsx)(`p`,{className:`text-[32px] leading-tight font-semibold`,children:`Inter`}),(0,p.jsx)(`p`,{className:`mt-1 text-[13px] text-ink-muted`,children:(0,p.jsxs)(a,{children:[`--font-sans: `,u[`font-sans`]]})}),(0,p.jsx)(`div`,{className:`mt-4 flex flex-wrap gap-6 text-[20px]`,children:[400,500,600,700].map(e=>(0,p.jsxs)(`span`,{style:{fontWeight:e},children:[`Aa `,e]},e))})]}),(0,p.jsx)(i,{titulo:`Tamaños en uso`,nota:`Lo que el código usa hoy, contado. Los que casi no se usan son ilustraciones (Help, Login, odontograma) o candidatos a unificarse.`,children:(0,p.jsx)(`div`,{className:`overflow-hidden rounded-lg border border-line`,children:f.map(e=>{let t=parseFloat(e.valor.replace(`text-[`,``));return(0,p.jsxs)(`div`,{className:`flex items-baseline gap-4 border-t border-line-soft px-4 py-2.5 first:border-t-0`,children:[(0,p.jsx)(`span`,{className:`w-24 shrink-0`,children:(0,p.jsx)(a,{children:e.valor})}),(0,p.jsxs)(`span`,{className:`w-24 shrink-0 text-[12px] text-ink-muted`,children:[e.usos,` usos`]}),(0,p.jsx)(`span`,{className:`min-w-0 truncate`,style:{fontSize:t},children:h})]},e.valor)})})}),(0,p.jsx)(i,{titulo:`La escala`,nota:`Normalización del 2026-11-20 (figma/README.md): mínimo 11 px para texto común y pills; 10 px sólo para rótulos en mayúscula y números dentro de un círculo.`,children:(0,p.jsx)(c,{filas:[[`PageTitle · 20 / 600`,(0,p.jsx)(`span`,{className:`text-[20px] font-semibold`,children:`Patients`}),`El título de la pantalla (ui/page-title).`],[`Card · 15 / 700`,(0,p.jsx)(`span`,{className:`text-[15px] font-bold`,children:`Today appointments`}),`El título de una card o un panel.`],[`Section · 14 / 700`,(0,p.jsx)(`span`,{className:`text-[14px] font-bold`,children:`Contact information`}),`Una sección dentro de un formulario o una card, en h2.`],[`Body · 13 / 400`,(0,p.jsx)(`span`,{className:`text-[13px]`,children:`Sarah Stone, treatment plan accepted`}),`Texto, celdas de tabla, botones md y lg.`],[`Small · 12 / 500`,(0,p.jsx)(`span`,{className:`text-[12px] font-medium`,children:`Date of birth`}),`Rótulos de campo, botones sm, metadatos.`],[`Caption · 11 / 600`,(0,p.jsx)(`span`,{className:`text-[11px] font-semibold text-ink-muted`,children:`STATUS`}),`Encabezados de tabla, pills, ayudas y errores de campo.`]]})}),(0,p.jsx)(i,{titulo:`Do / Don't`,children:(0,p.jsx)(s,{si:{texto:`Los tamaños de la escala, con el peso de su rol.`,ejemplo:(0,p.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,p.jsx)(`span`,{className:`text-[15px] font-bold`,children:`Recent patients`}),(0,p.jsx)(`span`,{className:`text-[13px] text-ink-muted`,children:`3 patients today`})]})},no:{texto:`Tamaños y pesos sueltos (17 / 600, 14.5, text-black).`,ejemplo:(0,p.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,p.jsx)(`span`,{className:`text-[17px] font-semibold text-black`,children:`Recent patients`}),(0,p.jsx)(`span`,{className:`text-[14.5px] text-ink-muted`,children:`3 patients today`})]})}})})]})},_=[`Escala`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Typography',
  render: () => <Page titulo="Typography" bajada="Una sola familia, Inter. La escala sale de lo que el código usa hoy: cada tamaño con la cantidad de veces que aparece.">
      <Seccion titulo="Familia">
        <p className="text-[32px] leading-tight font-semibold">Inter</p>
        <p className="mt-1 text-[13px] text-ink-muted">
          <Codigo>--font-sans: {tokensTema['font-sans']}</Codigo>
        </p>
        <div className="mt-4 flex flex-wrap gap-6 text-[20px]">
          {[400, 500, 600, 700].map(w => <span key={w} style={{
          fontWeight: w
        }}>Aa {w}</span>)}
        </div>
      </Seccion>

      <Seccion titulo="Tamaños en uso" nota="Lo que el código usa hoy, contado. Los que casi no se usan son ilustraciones (Help, Login, odontograma) o candidatos a unificarse.">
        <div className="overflow-hidden rounded-lg border border-line">
          {tamanosDeTexto.map(t => {
          const px = parseFloat(t.valor.replace('text-[', ''));
          return <div key={t.valor} className="flex items-baseline gap-4 border-t border-line-soft px-4 py-2.5 first:border-t-0">
                <span className="w-24 shrink-0"><Codigo>{t.valor}</Codigo></span>
                <span className="w-24 shrink-0 text-[12px] text-ink-muted">{t.usos} usos</span>
                <span className="min-w-0 truncate" style={{
              fontSize: px
            }}>{EJEMPLO}</span>
              </div>;
        })}
        </div>
      </Seccion>

      <Seccion titulo="La escala" nota="Normalización del 2026-11-20 (figma/README.md): mínimo 11 px para texto común y pills; 10 px sólo para rótulos en mayúscula y números dentro de un círculo.">
        <Valores filas={[['PageTitle · 20 / 600', <span className="text-[20px] font-semibold">Patients</span>, 'El título de la pantalla (ui/page-title).'], ['Card · 15 / 700', <span className="text-[15px] font-bold">Today appointments</span>, 'El título de una card o un panel.'], ['Section · 14 / 700', <span className="text-[14px] font-bold">Contact information</span>, 'Una sección dentro de un formulario o una card, en h2.'], ['Body · 13 / 400', <span className="text-[13px]">Sarah Stone, treatment plan accepted</span>, 'Texto, celdas de tabla, botones md y lg.'], ['Small · 12 / 500', <span className="text-[12px] font-medium">Date of birth</span>, 'Rótulos de campo, botones sm, metadatos.'], ['Caption · 11 / 600', <span className="text-[11px] font-semibold text-ink-muted">STATUS</span>, 'Encabezados de tabla, pills, ayudas y errores de campo.']]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo si={{
        texto: 'Los tamaños de la escala, con el peso de su rol.',
        ejemplo: <div className="flex flex-col gap-1"><span className="text-[15px] font-bold">Recent patients</span><span className="text-[13px] text-ink-muted">3 patients today</span></div>
      }} no={{
        texto: 'Tamaños y pesos sueltos (17 / 600, 14.5, text-black).',
        ejemplo: <div className="flex flex-col gap-1"><span className="text-[17px] font-semibold text-black">Recent patients</span><span className="text-[14.5px] text-ink-muted">3 patients today</span></div>
      }} />
      </Seccion>
    </Page>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Escala,_ as __namedExportsOrder,m as default};