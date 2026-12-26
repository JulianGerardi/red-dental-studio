import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,l as r,u as i}from"./tareas-eUM--yrd.js";import{n as a,t as o}from"./show-more-DiH4QNBJ.js";import{a as s,i as c}from"./DashboardRows-CjoXYVOE.js";function l({tasks:e,limit:t,llenarAlto:i,cargarAlScroll:a,onAccion:s,hoy:l,conPaciente:d,label:f=`pending tasks`}){if(e.length===0)return null;let p=[...new Set(e.map(n))].filter(e=>e!==void 0).map(r);return(0,u.jsx)(o,{total:e.length,limit:t??e.length,llenarAlto:i,filas:`:scope > ul > li`,cargarAlScroll:a,label:f,children:t=>(0,u.jsx)(`ul`,{className:`shadow-hairline flex flex-col divide-y divide-line-soft rounded-lg`,children:e.slice(0,t).map((e,t)=>(0,u.jsx)(`li`,{children:(0,u.jsx)(c,{task:e,onAccion:s,hoy:l,conPaciente:d,botones:p})},e.id??t))})})}var u;function d(){return(d=e((()=>{a(),s(),i(),u=t(),l.__docgenInfo={description:``,methods:[],displayName:`PendingTaskList`,props:{tasks:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20). */
  id?: string
  kind: string
  state: string
  person: string
  initials: string
  /** La ficha del paciente: Complete this Task abre su Clinical Mode. */
  patientId?: string
  provider?: string
  /** Cuándo se registró; en una Clinical note, cuándo terminó el encuentro. */
  register: string
  /** Fecha límite; vacía si no tiene. En una Clinical note, cuándo se cierra sola. */
  expiration: string
  /** Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF. */
  pdf?: boolean
  /** Sólo un consentimiento: el plan, o el procedimiento con su código CDT. */
  consent?: { codigo?: string; nombre: string }
  /** Sólo un consentimiento: cuándo firmó cada uno. */
  firmas?: { Patient?: string; Provider?: string }
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!1},description:`Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20).`},{key:`kind`,value:{name:`string`,required:!0}},{key:`state`,value:{name:`string`,required:!0}},{key:`person`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`patientId`,value:{name:`string`,required:!1},description:`La ficha del paciente: Complete this Task abre su Clinical Mode.`},{key:`provider`,value:{name:`string`,required:!1}},{key:`register`,value:{name:`string`,required:!0},description:`Cuándo se registró; en una Clinical note, cuándo terminó el encuentro.`},{key:`expiration`,value:{name:`string`,required:!0},description:`Fecha límite; vacía si no tiene. En una Clinical note, cuándo se cierra sola.`},{key:`pdf`,value:{name:`boolean`,required:!1},description:`Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF.`},{key:`consent`,value:{name:`signature`,type:`object`,raw:`{ codigo?: string; nombre: string }`,signature:{properties:[{key:`codigo`,value:{name:`string`,required:!1}},{key:`nombre`,value:{name:`string`,required:!0}}]},required:!1},description:`Sólo un consentimiento: el plan, o el procedimiento con su código CDT.`},{key:`firmas`,value:{name:`signature`,type:`object`,raw:`{ Patient?: string; Provider?: string }`,signature:{properties:[{key:`Patient`,value:{name:`string`,required:!1}},{key:`Provider`,value:{name:`string`,required:!1}}]},required:!1},description:`Sólo un consentimiento: cuándo firmó cada uno.`}]}}],raw:`PendingTask[]`},description:``},limit:{required:!1,tsType:{name:`number`},description:``},llenarAlto:{required:!1,tsType:{name:`boolean`},description:``},cargarAlScroll:{required:!1,tsType:{name:`boolean`},description:``},onAccion:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(t: PendingTask, a: AccionUI) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  /** Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20). */
  id?: string
  kind: string
  state: string
  person: string
  initials: string
  /** La ficha del paciente: Complete this Task abre su Clinical Mode. */
  patientId?: string
  provider?: string
  /** Cuándo se registró; en una Clinical note, cuándo terminó el encuentro. */
  register: string
  /** Fecha límite; vacía si no tiene. En una Clinical note, cuándo se cierra sola. */
  expiration: string
  /** Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF. */
  pdf?: boolean
  /** Sólo un consentimiento: el plan, o el procedimiento con su código CDT. */
  consent?: { codigo?: string; nombre: string }
  /** Sólo un consentimiento: cuándo firmó cada uno. */
  firmas?: { Patient?: string; Provider?: string }
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!1},description:`Identifica la tarea: el menú y Complete this Task la cambian por id (dashboard.md, 2026-11-20).`},{key:`kind`,value:{name:`string`,required:!0}},{key:`state`,value:{name:`string`,required:!0}},{key:`person`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`patientId`,value:{name:`string`,required:!1},description:`La ficha del paciente: Complete this Task abre su Clinical Mode.`},{key:`provider`,value:{name:`string`,required:!1}},{key:`register`,value:{name:`string`,required:!0},description:`Cuándo se registró; en una Clinical note, cuándo terminó el encuentro.`},{key:`expiration`,value:{name:`string`,required:!0},description:`Fecha límite; vacía si no tiene. En una Clinical note, cuándo se cierra sola.`},{key:`pdf`,value:{name:`boolean`,required:!1},description:`Ya tiene documento (la orden se pidió, la nota se cerró): se ve el botón PDF.`},{key:`consent`,value:{name:`signature`,type:`object`,raw:`{ codigo?: string; nombre: string }`,signature:{properties:[{key:`codigo`,value:{name:`string`,required:!1}},{key:`nombre`,value:{name:`string`,required:!0}}]},required:!1},description:`Sólo un consentimiento: el plan, o el procedimiento con su código CDT.`},{key:`firmas`,value:{name:`signature`,type:`object`,raw:`{ Patient?: string; Provider?: string }`,signature:{properties:[{key:`Patient`,value:{name:`string`,required:!1}},{key:`Provider`,value:{name:`string`,required:!1}}]},required:!1},description:`Sólo un consentimiento: cuándo firmó cada uno.`}]}},name:`t`},{type:{name:`union`,raw:`AccionTarea | 'PDF'`,elements:[{name:`union`,raw:`'Edit' | 'View' | 'Sign' | 'Fulfill' | 'Discard' | 'Request' | 'Activate' | 'Deliver' | 'Delay' | 'Finish' | 'Expire' | 'Reject' | 'Cancel' | 'Delete'`,elements:[{name:`literal`,value:`'Edit'`},{name:`literal`,value:`'View'`},{name:`literal`,value:`'Sign'`},{name:`literal`,value:`'Fulfill'`},{name:`literal`,value:`'Discard'`},{name:`literal`,value:`'Request'`},{name:`literal`,value:`'Activate'`},{name:`literal`,value:`'Deliver'`},{name:`literal`,value:`'Delay'`},{name:`literal`,value:`'Finish'`},{name:`literal`,value:`'Expire'`},{name:`literal`,value:`'Reject'`},{name:`literal`,value:`'Cancel'`},{name:`literal`,value:`'Delete'`}]},{name:`literal`,value:`'PDF'`}]},name:`a`}],return:{name:`void`}}},description:``},hoy:{required:!1,tsType:{name:`Date`},description:``},conPaciente:{required:!1,tsType:{name:`boolean`},description:`El nombre del paciente en cada fila: sí en el Dashboard, no en su ficha.`},label:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'pending tasks'`,computed:!1}}}}})))()}export{d as n,l as t};