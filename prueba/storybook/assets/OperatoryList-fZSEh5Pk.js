import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,t as i}from"./show-more-BYMxnnRM.js";import{w as a,y as o}from"./dashboard-data-CptTwTdG.js";import{_t as s,vt as c}from"./iframe-NiYJ9Q_g.js";function l({rooms:e,turnos:t,dia:n,limit:r,abiertas:o,onAbiertas:c,onSelect:l}){let[f,p]=(0,u.useState)([]),m=o??f,h=e=>{let t=m.includes(e)?m.filter(t=>t!==e):[...m,e];c?c(t):p(t)};return e.length===0?null:(0,d.jsx)(`div`,{role:`group`,"aria-label":`Rooms`,className:`flex min-h-0 flex-1 flex-col @container`,children:(0,d.jsx)(i,{total:e.length,limit:r??e.length,alPie:!0,acordeon:!0,label:`rooms`,className:`grid gap-2.5 @xl:grid-cols-2 @xl:items-start`,children:()=>e.map(e=>(0,d.jsx)(s,{room:e,turnos:t.filter(t=>t.operatory===e.name),resumen:n&&a(e,n),abierta:m.includes(e.name),onToggle:()=>h(e.name),onSelect:l},e.name))})})}var u,d;function f(){return(f=e((()=>{u=t(),r(),c(),o(),d=n(),l.__docgenInfo={description:``,methods:[],displayName:`OperatoryList`,props:{rooms:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  name: string
  status: OperatoryStatus
  patientsToday: number
  provider: string
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Available' | 'Busy' | 'No bookings' | 'Unavailable'`,elements:[{name:`literal`,value:`'Available'`},{name:`literal`,value:`'Busy'`},{name:`literal`,value:`'No bookings'`},{name:`literal`,value:`'Unavailable'`}],required:!0}},{key:`patientsToday`,value:{name:`number`,required:!0}},{key:`provider`,value:{name:`string`,required:!0}}]}}],raw:`Operatory[]`},description:``},turnos:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  name: string
  initials: string
  provider: string
  operatory: string
  time: string
  /* Para qué viene: lo muestra la línea del día de cada sala (OperatoryCard). */
  motivo?: string
  /* Botón del pie. En el frame casi todas dicen "Check out" y una "Cancel"; Julián sumó "Check in" (2026-10-13). */
  accion?: AccionTurno
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`operatory`,value:{name:`string`,required:!0}},{key:`time`,value:{name:`string`,required:!0}},{key:`motivo`,value:{name:`string`,required:!1}},{key:`accion`,value:{name:`union`,raw:`'Check in' | 'Check out' | 'Cancel'`,elements:[{name:`literal`,value:`'Check in'`},{name:`literal`,value:`'Check out'`},{name:`literal`,value:`'Cancel'`}],required:!1}}]}}],raw:`Appointment[]`},description:`Los turnos del día, de todas las salas: cada card toma los suyos por nombre.`},dia:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  appointments: Turno[]
  waiting: EnEspera[]
  rooms: Operatory[]
  tasks: PendingTask[]
  encuentros: { abiertos: number; promedio: string }
}`,signature:{properties:[{key:`appointments`,value:{name:`Array`,elements:[{name:`intersection`,raw:`Appointment & {
  completado?: boolean
  enCurso?: boolean
  /** Cerrado sin atenderse: sale de Appointments y de la Waiting Room. Cancelled libera el lugar; No Show no (CON-1827, CON-1828). */
  cerrado?: 'Cancelled' | 'No show'
}`,elements:[{name:`Appointment`},{name:`signature`,type:`object`,raw:`{
  completado?: boolean
  enCurso?: boolean
  /** Cerrado sin atenderse: sale de Appointments y de la Waiting Room. Cancelled libera el lugar; No Show no (CON-1827, CON-1828). */
  cerrado?: 'Cancelled' | 'No show'
}`,signature:{properties:[{key:`completado`,value:{name:`boolean`,required:!1}},{key:`enCurso`,value:{name:`boolean`,required:!1}},{key:`cerrado`,value:{name:`union`,raw:`'Cancelled' | 'No show'`,elements:[{name:`literal`,value:`'Cancelled'`},{name:`literal`,value:`'No show'`}],required:!1},description:`Cerrado sin atenderse: sale de Appointments y de la Waiting Room. Cancelled libera el lugar; No Show no (CON-1827, CON-1828).`}]}}]}],raw:`Turno[]`,required:!0}},{key:`waiting`,value:{name:`Array`,elements:[{name:`intersection`,raw:`Appointment & { nuevo?: boolean; etapa: EtapaEspera; desde?: string }`,elements:[{name:`Appointment`},{name:`signature`,type:`object`,raw:`{ nuevo?: boolean; etapa: EtapaEspera; desde?: string }`,signature:{properties:[{key:`nuevo`,value:{name:`boolean`,required:!1}},{key:`etapa`,value:{name:`unknown[number]`,raw:`(typeof ETAPAS_ESPERA)[number]`,required:!0}},{key:`desde`,value:{name:`string`,required:!1}}]}}]}],raw:`EnEspera[]`,required:!0}},{key:`rooms`,value:{name:`Array`,elements:[{name:`Operatory`}],raw:`Operatory[]`,required:!0}},{key:`tasks`,value:{name:`Array`,elements:[{name:`PendingTask`}],raw:`PendingTask[]`,required:!0}},{key:`encuentros`,value:{name:`signature`,type:`object`,raw:`{ abiertos: number; promedio: string }`,signature:{properties:[{key:`abiertos`,value:{name:`number`,required:!0}},{key:`promedio`,value:{name:`string`,required:!0}}]},required:!0}}]}},description:`Con el día completo, cada sala calcula su estado, Now y Next (dashboard.md, 2026-11-19).`},limit:{required:!1,tsType:{name:`number`},description:`Cuántas salas cerradas entran en la caja; el resto, y lo que se despliega, con scroll adentro (README, listas largas).`},abiertas:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Las salas abiertas, cuando las maneja quien tiene el Collapse all / Expand all (el panel); sin esto, la lista sola.`},onAbiertas:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(abiertas: string[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`abiertas`}],return:{name:`void`}}},description:``},onSelect:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(appt: Appointment, el: HTMLElement) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  name: string
  initials: string
  provider: string
  operatory: string
  time: string
  /* Para qué viene: lo muestra la línea del día de cada sala (OperatoryCard). */
  motivo?: string
  /* Botón del pie. En el frame casi todas dicen "Check out" y una "Cancel"; Julián sumó "Check in" (2026-10-13). */
  accion?: AccionTurno
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`operatory`,value:{name:`string`,required:!0}},{key:`time`,value:{name:`string`,required:!0}},{key:`motivo`,value:{name:`string`,required:!1}},{key:`accion`,value:{name:`union`,raw:`'Check in' | 'Check out' | 'Cancel'`,elements:[{name:`literal`,value:`'Check in'`},{name:`literal`,value:`'Check out'`},{name:`literal`,value:`'Cancel'`}],required:!1}}]}},name:`appt`},{type:{name:`HTMLElement`},name:`el`}],return:{name:`void`}}},description:``}}}})))()}export{f as n,l as t};