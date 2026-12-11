import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./utils-D-bRdWGo.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{a as i,r as a}from"./button-DZ_UgDvQ.js";import{A as o,D as s,E as c,O as l}from"./estilos-Ck57mE68.js";import{n as u,t as d}from"./globo-BE-L7U3l.js";import{n as f,t as p}from"./page-title-8S6qpKQO.js";import{n as m,t as h}from"./show-more-CO5GKF6G.js";import{i as g,r as _}from"./pill-D-BXXKGp.js";import{r as v}from"./Page-ZeHg-Vs5.js";import{Et as y,Tt as b,a as x,i as S,l as C,o as w,s as T,u as E}from"./iframe-C75gGwsg.js";var D,O,k,A,j;function M(){return(M=e((()=>{i(),y(),u(),f(),g(),m(),o(),t(),E(),D=r(),O={title:`Patterns/Page structure`,parameters:{layout:`fullscreen`,options:{showPanel:!1}}},k=[`Noah James`,`Sophia Collins`,`Liam Carter`,`Emma Brooks`,`Olivia Reed`,`Lucas Gray`],A={name:`Page structure`,render:()=>(0,D.jsxs)(x,{titulo:`Page structure`,bajada:`Rastro, título y acción arriba; cards sobre el fondo gris; contadores con punto y número; listas largas que no estiran la página. Así se ve igual cualquier pantalla.`,children:[(0,D.jsxs)(v,{titulo:`Encabezado`,children:[(0,D.jsxs)(C,{className:`flex flex-col gap-4`,children:[(0,D.jsx)(b,{items:[{label:`Settings`,to:`/settings`},{label:`Locations`,to:`/settings/locations`},{label:`Abril`}]}),(0,D.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,D.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,D.jsx)(p,{children:`Abril`}),(0,D.jsx)(_,{tone:`success`,size:`sm`,children:`Active`})]}),(0,D.jsx)(a,{size:`md`,variant:`secondary`,children:`Export`})]})]}),(0,D.jsx)(`div`,{className:`mt-4`,children:(0,D.jsx)(w,{items:[[`El H1 dice lo mismo que el último tramo del rastro.`,`Una sección se llama como en el menú; un ítem, por su nombre (Abril, Elena Martinez); lo que todavía no existe, por la acción (New role). Las pestañas no cambian el título. Lo vigila tests/breadcrumb-titulo.e2e.ts.`],[`El estado de un ítem va al lado de su título.`,`No repetido más abajo.`],[`Pantalla de configuración única (Account): el título nombra la sección.`,`El nombre del ítem (Red Dental Studio) va como campo Name.`],[`Lista y editor (Consents, Fee schedules): rastro y H1 en la sección; el ítem, en el encabezado del editor.`,`El panel de la lista no lleva título propio: repetiría el de la página.`],[`La primera pestaña de una ficha se llama Information.`,`No como la pantalla (Account, Location, Employee).`],[`La acción de la pantalla va a la derecha del título, en md.`,`Una sola primaria por vista.`]]})})]}),(0,D.jsxs)(v,{titulo:`Cards`,children:[(0,D.jsxs)(C,{className:`grid gap-4 md:grid-cols-3`,children:[(0,D.jsxs)(`div`,{className:n(l,`p-4 text-[13px]`),children:[(0,D.jsx)(`b`,{className:`text-[15px] text-ink`,children:`TARJETA_PANEL`}),(0,D.jsx)(`p`,{className:`m-0 mt-1 text-ink-muted`,children:`Sobre el fondo gris: sombra, sin borde.`})]}),(0,D.jsx)(`div`,{className:n(l,`p-4`),children:(0,D.jsxs)(`div`,{className:n(s,`p-3 text-[13px]`),children:[(0,D.jsx)(`b`,{children:`TARJETA_INTERNA`}),(0,D.jsx)(`p`,{className:`m-0 mt-1 text-ink-muted`,children:`Dentro de otra: filo de 0,5 px.`})]})}),(0,D.jsx)(`div`,{className:n(l,`p-4`),children:(0,D.jsxs)(`div`,{className:n(c,`border-l-dash-ok-fg p-3 text-[13px]`),children:[(0,D.jsx)(`b`,{children:`TARJETA_CON_BARRA`}),(0,D.jsx)(`p`,{className:`m-0 mt-1 text-ink-muted`,children:`La única card con barra de color.`})]})})]}),(0,D.jsx)(`div`,{className:`mt-4`,children:(0,D.jsx)(w,{items:[[`Título de card 15/700; de sección dentro de una card, 14/700 en h2.`,`Nada de text-black ni pesos sueltos.`],[`Tablas y la grilla del calendario conservan su borde.`,`Las cards no: la línea fina es sombra inset (Chrome redondea 0,5 px a 1 px).`]]})})]}),(0,D.jsxs)(v,{titulo:`Contadores y listas largas`,children:[(0,D.jsxs)(C,{className:n(l,`max-w-[360px] p-4`),children:[(0,D.jsxs)(`p`,{className:`m-0 mb-3 flex items-center text-[15px] font-bold text-ink`,children:[`Appointments `,(0,D.jsx)(d,{n:k.length,texto:[`appointment`,`appointments`]})]}),(0,D.jsx)(h,{total:k.length,limit:3,label:`appointments`,children:e=>(0,D.jsx)(`div`,{className:`flex flex-col gap-2`,children:k.slice(0,e).map(e=>(0,D.jsx)(`div`,{className:n(s,`p-3 text-[13px]`),children:e},e))})})]}),(0,D.jsx)(`div`,{className:`mt-4`,children:(0,D.jsx)(w,{items:[[`Un contador es punto y número azul (Globo).`,(0,D.jsxs)(D.Fragment,{children:[`En cero no se muestra; arriba de 99, "99+"; con tooltip que dice qué cuenta. La campana es la única con globo rojo (`,(0,D.jsx)(S,{children:`aviso`}),`).`]})],[`Listas largas: unos pocos y Show N more.`,`El resto abre con scroll adentro, sin estirar la página (ui/show-more; filas en caja con ui/list-group).`]]})})]}),(0,D.jsx)(v,{titulo:`Do / Don't`,children:(0,D.jsx)(T,{si:{texto:`Rastro y título que dicen lo mismo.`,ejemplo:(0,D.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,D.jsx)(b,{items:[{label:`Settings`,to:`/`},{label:`Consents`}]}),(0,D.jsx)(p,{children:`Consents`})]})},no:{texto:`Un título que nombra otra cosa que el rastro.`,ejemplo:(0,D.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,D.jsx)(b,{items:[{label:`Settings`,to:`/`},{label:`Consents`}]}),(0,D.jsx)(p,{children:`Consent templates`})]})}})})]})},j=[`PageStructure`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Page structure',
  render: () => <Guia titulo="Page structure" bajada="Rastro, título y acción arriba; cards sobre el fondo gris; contadores con punto y número; listas largas que no estiran la página. Así se ve igual cualquier pantalla.">
      <Seccion titulo="Encabezado">
        <Vivo className="flex flex-col gap-4">
          <Breadcrumb items={[{
          label: 'Settings',
          to: '/settings'
        }, {
          label: 'Locations',
          to: '/settings/locations'
        }, {
          label: 'Abril'
        }]} />
          <div className="flex items-center justify-between gap-3"><span className="flex items-center gap-2"><PageTitle>Abril</PageTitle><Pill tone="success" size="sm">Active</Pill></span><Button size="md" variant="secondary">Export</Button></div>
        </Vivo>
        <div className="mt-4">
          <Reglas items={[['El H1 dice lo mismo que el último tramo del rastro.', 'Una sección se llama como en el menú; un ítem, por su nombre (Abril, Elena Martinez); lo que todavía no existe, por la acción (New role). Las pestañas no cambian el título. Lo vigila tests/breadcrumb-titulo.e2e.ts.'], ['El estado de un ítem va al lado de su título.', 'No repetido más abajo.'], ['Pantalla de configuración única (Account): el título nombra la sección.', 'El nombre del ítem (Red Dental Studio) va como campo Name.'], ['Lista y editor (Consents, Fee schedules): rastro y H1 en la sección; el ítem, en el encabezado del editor.', 'El panel de la lista no lleva título propio: repetiría el de la página.'], ['La primera pestaña de una ficha se llama Information.', 'No como la pantalla (Account, Location, Employee).'], ['La acción de la pantalla va a la derecha del título, en md.', 'Una sola primaria por vista.']]} />
        </div>
      </Seccion>

      <Seccion titulo="Cards">
        <Vivo className="grid gap-4 md:grid-cols-3">
          <div className={cn(TARJETA_PANEL, 'p-4 text-[13px]')}><b className="text-[15px] text-ink">TARJETA_PANEL</b><p className="m-0 mt-1 text-ink-muted">Sobre el fondo gris: sombra, sin borde.</p></div>
          <div className={cn(TARJETA_PANEL, 'p-4')}><div className={cn(TARJETA_INTERNA, 'p-3 text-[13px]')}><b>TARJETA_INTERNA</b><p className="m-0 mt-1 text-ink-muted">Dentro de otra: filo de 0,5 px.</p></div></div>
          <div className={cn(TARJETA_PANEL, 'p-4')}><div className={cn(TARJETA_CON_BARRA, 'border-l-dash-ok-fg p-3 text-[13px]')}><b>TARJETA_CON_BARRA</b><p className="m-0 mt-1 text-ink-muted">La única card con barra de color.</p></div></div>
        </Vivo>
        <div className="mt-4">
          <Reglas items={[['Título de card 15/700; de sección dentro de una card, 14/700 en h2.', 'Nada de text-black ni pesos sueltos.'], ['Tablas y la grilla del calendario conservan su borde.', 'Las cards no: la línea fina es sombra inset (Chrome redondea 0,5 px a 1 px).']]} />
        </div>
      </Seccion>

      <Seccion titulo="Contadores y listas largas">
        <Vivo className={cn(TARJETA_PANEL, 'max-w-[360px] p-4')}>
          <p className="m-0 mb-3 flex items-center text-[15px] font-bold text-ink">Appointments <Globo n={TURNOS.length} texto={['appointment', 'appointments']} /></p>
          <ShowMore total={TURNOS.length} limit={3} label="appointments">
            {cuantos => <div className="flex flex-col gap-2">{TURNOS.slice(0, cuantos).map(n => <div key={n} className={cn(TARJETA_INTERNA, 'p-3 text-[13px]')}>{n}</div>)}</div>}
          </ShowMore>
        </Vivo>
        <div className="mt-4">
          <Reglas items={[['Un contador es punto y número azul (Globo).', <>En cero no se muestra; arriba de 99, &quot;99+&quot;; con tooltip que dice qué cuenta. La campana es la única con globo rojo (<C>aviso</C>).</>], ['Listas largas: unos pocos y Show N more.', 'El resto abre con scroll adentro, sin estirar la página (ui/show-more; filas en caja con ui/list-group).']]} />
        </div>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo si={{
        texto: 'Rastro y título que dicen lo mismo.',
        ejemplo: <div className="flex flex-col gap-2"><Breadcrumb items={[{
            label: 'Settings',
            to: '/'
          }, {
            label: 'Consents'
          }]} /><PageTitle>Consents</PageTitle></div>
      }} no={{
        texto: 'Un título que nombra otra cosa que el rastro.',
        ejemplo: <div className="flex flex-col gap-2"><Breadcrumb items={[{
            label: 'Settings',
            to: '/'
          }, {
            label: 'Consents'
          }]} /><PageTitle>Consent templates</PageTitle></div>
      }} />
      </Seccion>
    </Guia>
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as PageStructure,j as __namedExportsOrder,O as default};