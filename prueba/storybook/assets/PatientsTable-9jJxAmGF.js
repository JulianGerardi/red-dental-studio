import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{d as t,l as n}from"./chunk-62JRHF6Z-QSPpyyt6.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{n as i,o as a,r as o,s}from"./data-table-jUAYRyZt.js";import{m as c,p as l}from"./ListaEditor-nkVz68tN.js";import{n as u,t as d}from"./panel-top-CFMYlTv-.js";import{n as f,t as p}from"./user-pen-B7I-9K7E.js";import{n as m,t as h}from"./users-DciDZrSY.js";import{n as g,r as _,t as v}from"./usePhoto-Cn_SgkUA.js";import{i as y,r as b}from"./pill-D-BXXKGp.js";import{a as x,l as S}from"./row-actions-menu-C8PBWOJp.js";function C({rows:e,onEdit:n,onDeactivate:r}){let a=t();return(0,w.jsx)(i,{columns:O,rows:e,rowKey:e=>e.id,rowLabel:e=>e.name,pageSize:T,empty:{icon:h,title:`No patients found`,detail:`Try a different name or last name.`},rowActions:e=>(0,w.jsx)(x,{items:D(e,{ver:()=>a(`/patients/${e.id}`),editar:()=>n?.(e),desactivar:r&&(()=>r(e))})})})}var w,T,E,D,O;function k(){return(k=e((()=>{n(),u(),c(),f(),m(),_(),y(),S(),s(),w=r(),T=10,E={Active:`success`,Inactive:`neutral`},D=(e,t)=>[{label:`Overview`,icon:d,onSelect:t.ver},{label:`Edit patient`,icon:p,onSelect:t.editar},...e.status===`Active`&&t.desactivar?[{label:`Deactivate patient`,icon:l,onSelect:t.desactivar}]:[]],O=[{key:`name`,header:`Name`,width:220,cell:e=>(0,w.jsx)(o,{name:e.name,initials:e.initials,photo:g(v(e.id)),to:`/patients/${e.id}`})},{key:`birthday`,header:`Date of birth`,width:120,hideOnTablet:!0,cell:e=>(0,w.jsx)(a,{children:e.birthday})},{key:`email`,header:`Email`,cell:e=>(0,w.jsx)(a,{children:e.email})},{key:`status`,header:`Status`,width:100,cell:e=>(0,w.jsx)(b,{tone:E[e.status],children:e.status})}],C.__docgenInfo={description:``,methods:[],displayName:`PatientsTable`,props:{rows:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  name: string
  initials: string
  birthday: string
  email: string
  status: PatientStatus
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`birthday`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Active' | 'Inactive'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Inactive'`}],required:!0}}]}}],raw:`PatientRow[]`},description:``},onEdit:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(row: PatientRow) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string
  name: string
  initials: string
  birthday: string
  email: string
  status: PatientStatus
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`birthday`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Active' | 'Inactive'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Inactive'`}],required:!0}}]}},name:`row`}],return:{name:`void`}}},description:``},onDeactivate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(row: PatientRow) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string
  name: string
  initials: string
  birthday: string
  email: string
  status: PatientStatus
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`birthday`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Active' | 'Inactive'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Inactive'`}],required:!0}}]}},name:`row`}],return:{name:`void`}}},description:``}}}})))()}export{k as i,E as n,D as r,C as t};