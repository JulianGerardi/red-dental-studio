import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./globo-BE-L7U3l.js";import{n as i,t as a}from"./show-more-CO5GKF6G.js";import{a as o,i as s}from"./DashboardRows-D0fUVTZw.js";function c({tasks:e,limit:t,llenarAlto:n,cargarAlScroll:i,onAccion:o,hoy:c}){let d=[...new Set([...u.filter(t=>e.some(e=>e.kind===t)),...e.map(e=>e.kind)])],p=d.flatMap(t=>e.filter(e=>e.kind===t).sort(f));return p.length===0?null:(0,l.jsx)(a,{total:p.length,limit:t??p.length,llenarAlto:n,filas:`:scope > section > ul > li`,cargarAlScroll:i,label:`pending tasks`,className:`flex flex-col gap-4`,children:t=>{let n=p.slice(0,t);return d.map(t=>{let i=n.filter(e=>e.kind===t);return i.length?(0,l.jsxs)(`section`,{"aria-label":t,className:`flex flex-col gap-1.5`,children:[(0,l.jsxs)(`p`,{className:`text-[11px] font-semibold tracking-wide text-ink-muted uppercase`,children:[t,`\xA0`,(0,l.jsx)(r,{n:e.filter(e=>e.kind===t).length,texto:[`task`,`tasks`]})]}),(0,l.jsx)(`ul`,{className:`shadow-hairline flex flex-col divide-y divide-line-soft rounded-lg`,children:i.map((e,t)=>(0,l.jsx)(`li`,{children:(0,l.jsx)(s,{task:e,onAccion:o,hoy:c})},e.id??t))})]},t):null})}})}var l,u,d,f;function p(){return(p=e((()=>{i(),o(),n(),l=t(),u=[`Clinical note`,`Lab orders`,`Prescriptions`,`Referrals`],d=e=>new Date(e).getTime()||0,f=(e,t)=>d(e.expiration)-d(t.expiration)||d(e.register)-d(t.register)||e.person.localeCompare(t.person),c.__docgenInfo={description:``,methods:[],displayName:`PendingTaskList`,props:{tasks:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20). */
  id?: string
  kind: string
  state: string
  person: string
  initials: string
  /** La ficha del paciente: Complete this Task abre su Clinical Mode. */
  patientId?: string
  provider?: string
  register: string
  expiration: string
  /** Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF. */
  pdf?: boolean
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!1},description:`Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20).`},{key:`kind`,value:{name:`string`,required:!0}},{key:`state`,value:{name:`string`,required:!0}},{key:`person`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`patientId`,value:{name:`string`,required:!1},description:`La ficha del paciente: Complete this Task abre su Clinical Mode.`},{key:`provider`,value:{name:`string`,required:!1}},{key:`register`,value:{name:`string`,required:!0}},{key:`expiration`,value:{name:`string`,required:!0}},{key:`pdf`,value:{name:`boolean`,required:!1},description:`Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF.`}]}}],raw:`PendingTask[]`},description:``},limit:{required:!1,tsType:{name:`number`},description:``},llenarAlto:{required:!1,tsType:{name:`boolean`},description:``},cargarAlScroll:{required:!1,tsType:{name:`boolean`},description:``},onAccion:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(t: PendingTask, a: AccionUI) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20). */
  id?: string
  kind: string
  state: string
  person: string
  initials: string
  /** La ficha del paciente: Complete this Task abre su Clinical Mode. */
  patientId?: string
  provider?: string
  register: string
  expiration: string
  /** Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF. */
  pdf?: boolean
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!1},description:`Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20).`},{key:`kind`,value:{name:`string`,required:!0}},{key:`state`,value:{name:`string`,required:!0}},{key:`person`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`patientId`,value:{name:`string`,required:!1},description:`La ficha del paciente: Complete this Task abre su Clinical Mode.`},{key:`provider`,value:{name:`string`,required:!1}},{key:`register`,value:{name:`string`,required:!0}},{key:`expiration`,value:{name:`string`,required:!0}},{key:`pdf`,value:{name:`boolean`,required:!1},description:`Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF.`}]}},name:`t`},{type:{name:`union`,raw:`AccionTarea | 'Complete' | 'PDF'`,elements:[{name:`union`,raw:`'Edit' | 'Request' | 'Activate' | 'Deliver' | 'Delay' | 'Finish' | 'Expire' | 'Reject' | 'Cancel' | 'Delete'`,elements:[{name:`literal`,value:`'Edit'`},{name:`literal`,value:`'Request'`},{name:`literal`,value:`'Activate'`},{name:`literal`,value:`'Deliver'`},{name:`literal`,value:`'Delay'`},{name:`literal`,value:`'Finish'`},{name:`literal`,value:`'Expire'`},{name:`literal`,value:`'Reject'`},{name:`literal`,value:`'Cancel'`},{name:`literal`,value:`'Delete'`}]},{name:`literal`,value:`'Complete'`},{name:`literal`,value:`'PDF'`}]},name:`a`}],return:{name:`void`}}},description:``},hoy:{required:!1,tsType:{name:`Date`},description:``}}}})))()}export{p as n,c as t};