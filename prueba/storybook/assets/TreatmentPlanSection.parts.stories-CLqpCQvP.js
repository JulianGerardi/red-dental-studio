import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,r}from"./tooltip-Brbi_Dmq.js";import{$ as i,G as a,J as o,Q as s,U as c,W as l,X as u,Y as d,Z as f,ct as p,et as m,nt as h,q as g,st as _,tt as v}from"./data-table-DSN2JRGN.js";import{r as y}from"./ConsentDetail-wAD_aCP8.js";import{n as b,t as x}from"./pencil-MjfcJKGT.js";import{g as S,n as C}from"./treatment-plan-CGRivaB7.js";import{i as w,n as T,o as E,r as D}from"./play-Dr1R_I1D.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{b(),n(),S(),D(),p(),O=t(),k={title:`Modules/Clinical/TreatmentPlanSection parts`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:560}}}},A={parameters:{layout:`fullscreen`},render:()=>(0,O.jsx)(o,{titulo:`Discard case`,bajada:[`This action can be undone.`],texto:[`Are you sure you want to discard this case?`],onConfirm:()=>{},onClose:()=>{},confirmar:`Discard`})},j={parameters:{layout:`fullscreen`},render:()=>(0,O.jsx)(s,{onClose:()=>{}})},M={parameters:{layout:`fullscreen`},render:()=>(0,O.jsx)(i,{onClose:()=>{}})},N={parameters:{layout:`fullscreen`},render:()=>(0,O.jsx)(f,{onClose:()=>{}})},P={parameters:{layout:`fullscreen`},render:()=>(0,O.jsx)(d,{onConfirm:()=>{},onClose:()=>{}})},F={render:()=>(0,O.jsxs)(`div`,{className:`flex w-[380px] flex-col gap-2`,children:[(0,O.jsx)(v,{on:!0,titulo:`Move all procedures`,detalle:`Every procedure of this case goes to the destination.`,onClick:()=>{}}),(0,O.jsx)(v,{on:!1,titulo:`Copy procedures`,detalle:`Keep them in this case too.`,onClick:()=>{}})]})},I={render:()=>(0,O.jsx)(`div`,{className:`w-[300px]`,children:(0,O.jsx)(h,{casos:C,vista:`caso`,casoId:C[0].id,onUnassigned:()=>{},onCaso:()=>{}})})},L={render:()=>(0,O.jsx)(_,{caso:C[0],favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}})},R={render:()=>(0,O.jsx)(_,{caso:{...C[0],estado:`Pending`},favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}})},z={render:()=>(0,O.jsx)(_,{caso:{...C[0],estado:`Presented`},favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}})},B={render:()=>(0,O.jsx)(_,{caso:{...C[0],estado:`Accepted`},favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}})},V={render:()=>(0,O.jsx)(`div`,{className:`flex flex-col gap-3`,children:[`Not required`,`Not generated`,`Requested`,`Accepted`,`Rejected`,`Discarded`].map(e=>(0,O.jsx)(y,{estado:e},e))})},H={render:()=>(0,O.jsx)(_,{caso:C[0],favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}}),play:E(w(/collapse case/i),T(/^total:/i))},U={render:()=>(0,O.jsx)(r,{delayDuration:150,children:(0,O.jsxs)(`div`,{className:`flex items-center gap-6 text-ink-medium`,children:[(0,O.jsx)(c,{habilitado:!0,tooltip:`Rename case`,tooltipDeshabilitado:`Only while planning`,"aria-label":`Rename case`,children:(0,O.jsx)(x,{className:`size-4`})}),(0,O.jsx)(c,{habilitado:!1,tooltip:`Rename case`,tooltipDeshabilitado:`Only while planning`,"aria-label":`Rename case (disabled)`,children:(0,O.jsx)(x,{className:`size-4`})})]})})},W={render:()=>(0,O.jsxs)(`div`,{className:`flex w-[420px] flex-col gap-3`,children:[(0,O.jsxs)(`div`,{className:`flex items-center justify-between text-[14px] font-semibold text-ink`,children:[`Visit 1 - $30 `,(0,O.jsx)(g,{})]}),(0,O.jsxs)(`div`,{className:`flex items-center justify-between text-[14px] font-semibold text-ink`,children:[`Visit 2 - $30 `,(0,O.jsx)(g,{cita:{fecha:`Sep 2, 2026`,hora:`10:00 AM`,proveedor:`Perez Martinez`}})]})]})},G={render:()=>(0,O.jsx)(_,{caso:{...C[0],sinPermiso:!0},favorito:!1,onFavorito:()=>{},onDialogo:()=>{},onMover:()=>{},onCompletar:()=>{}})},K={render:()=>(0,O.jsx)(a,{total:`$1,872.00`,onClick:()=>{}})},q={render:()=>(0,O.jsx)(l,{onActualizar:()=>{}})},J={render:()=>(0,O.jsx)(u,{accion:`expire`,onClose:()=>{},grupos:[{kind:`Lab orders`,filas:[{id:`l1`,kind:`Lab orders`,state:`Requested`,person:`Mara Otero`,initials:`MO`,provider:`Dr. Salgado`,register:`01/28/2026`,expiration:`01/29/2026`,updated:`01/28/2026`,lab:{laboratorio:`Test Lab`}}]}]})},Y={render:()=>(0,O.jsxs)(`div`,{className:`flex max-w-[480px] flex-col gap-3`,children:[(0,O.jsx)(m,{estado:`sin-calcular`,onCalcular:()=>{}}),(0,O.jsx)(m,{estado:`al-dia`})]})},X=[`BaseDialog`,`MoveDialog`,`NewGroupDialog`,`CompleteDialog`,`DeleteCaseDialog`,`RadioOption`,`CaseRail`,`CaseView`,`CaseViewPending`,`CaseViewPresented`,`CaseViewAccepted`,`ConsentStatus`,`CaseViewCollapsed`,`CaseAction`,`VisitAppointment`,`CaseViewLimitedAccess`,`TotalAmountButton`,`EstimateNotice`,`ExpireBlocked`,`EstimateStatus`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Dialogo titulo="Discard case" bajada={['This action can be undone.']} texto={["Are you sure you want to discard this case?"]} onConfirm={() => {}} onClose={() => {}} confirmar="Discard" />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <DialogoMover onClose={() => {}} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <DialogoNuevoGrupo onClose={() => {}} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <DialogoCompletar onClose={() => {}} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <DialogoBorrarCaso onConfirm={() => {}} onClose={() => {}} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-[380px] flex-col gap-2">
      <OpcionRadio on titulo="Move all procedures" detalle="Every procedure of this case goes to the destination." onClick={() => {}} />
      <OpcionRadio on={false} titulo="Copy procedures" detalle="Keep them in this case too." onClick={() => {}} />
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-[300px]"><Rail casos={CASOS} vista="caso" casoId={CASOS[0].id} onUnassigned={() => {}} onCaso={() => {}} /></div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={CASOS[0]} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={{
    ...CASOS[0],
    estado: 'Pending'
  }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={{
    ...CASOS[0],
    estado: 'Presented'
  }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={{
    ...CASOS[0],
    estado: 'Accepted'
  }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3">
      {(['Not required', 'Not generated', 'Requested', 'Accepted', 'Rejected', 'Discarded'] as const).map(e => <EstadoConsentimiento key={e} estado={e} />)}
    </div>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={CASOS[0]} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
  play: secuencia(pulsar(/collapse case/i), esperar(/^total:/i))
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <TooltipProvider delayDuration={150}>
      <div className="flex items-center gap-6 text-ink-medium">
        <AccionCaso habilitado tooltip="Rename case" tooltipDeshabilitado="Only while planning" aria-label="Rename case"><Pencil className="size-4" /></AccionCaso>
        <AccionCaso habilitado={false} tooltip="Rename case" tooltipDeshabilitado="Only while planning" aria-label="Rename case (disabled)"><Pencil className="size-4" /></AccionCaso>
      </div>
    </TooltipProvider>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-[420px] flex-col gap-3">
      <div className="flex items-center justify-between text-[14px] font-semibold text-ink">Visit 1 - $30 <CitaVisita /></div>
      <div className="flex items-center justify-between text-[14px] font-semibold text-ink">Visit 2 - $30 <CitaVisita cita={{
        fecha: 'Sep 2, 2026',
        hora: '10:00 AM',
        proveedor: 'Perez Martinez'
      }} /></div>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <VistaCaso caso={{
    ...CASOS[0],
    sinPermiso: true
  }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <BotonTotal total="$1,872.00" onClick={() => {}} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <AvisoEstimacion onActualizar={() => {}} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <DialogoCierreBloqueado accion="expire" onClose={() => {}} grupos={[{
    kind: 'Lab orders',
    filas: [{
      id: 'l1',
      kind: 'Lab orders',
      state: 'Requested',
      person: 'Mara Otero',
      initials: 'MO',
      provider: 'Dr. Salgado',
      register: '01/28/2026',
      expiration: '01/29/2026',
      updated: '01/28/2026',
      lab: {
        laboratorio: 'Test Lab'
      } as never
    }]
  }]} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex max-w-[480px] flex-col gap-3">
      <EstadoEstimacion estado="sin-calcular" onCalcular={() => {}} />
      <EstadoEstimacion estado="al-dia" />
    </div>
}`,...Y.parameters?.docs?.source}}}})))()}Z();export{A as BaseDialog,U as CaseAction,I as CaseRail,L as CaseView,B as CaseViewAccepted,H as CaseViewCollapsed,G as CaseViewLimitedAccess,R as CaseViewPending,z as CaseViewPresented,N as CompleteDialog,V as ConsentStatus,P as DeleteCaseDialog,q as EstimateNotice,Y as EstimateStatus,J as ExpireBlocked,j as MoveDialog,M as NewGroupDialog,F as RadioOption,K as TotalAmountButton,W as VisitAppointment,X as __namedExportsOrder,k as default};