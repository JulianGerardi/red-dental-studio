import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,g as r}from"./dropdown-menu-BRhkRGfe.js";import{n as i,o as a,r as o,s}from"./data-table-BhW9GWgG.js";import{n as c,t as l}from"./pencil-MjfcJKGT.js";import{n as u,t as d}from"./users-DciDZrSY.js";import{n as f,r as p,t as m}from"./usePhoto-Cn_SgkUA.js";import{i as h,r as g}from"./pill-D-BXXKGp.js";function _({rows:e,onRowAction:t}){return(0,v.jsx)(i,{columns:x,rows:e,rowKey:e=>e.id,rowLabel:e=>e.name,pageSize:y,empty:{icon:d,title:`No patients found`,detail:`Try a different name or last name.`},rowActions:e=>(0,v.jsxs)(n,{onSelect:()=>t?.(e),children:[(0,v.jsx)(l,{className:`size-4 shrink-0`}),` Edit`]})})}var v,y,b,x;function S(){return(S=e((()=>{c(),u(),p(),h(),r(),s(),v=t(),y=10,b={Active:`success`,Inactive:`neutral`},x=[{key:`name`,header:`Name`,width:220,cell:e=>(0,v.jsx)(o,{name:e.name,initials:e.initials,photo:f(m(e.id)),to:`/patients/${e.id}`})},{key:`birthday`,header:`Date of birth`,width:160,hideOnTablet:!0,cell:e=>(0,v.jsx)(a,{children:e.birthday})},{key:`email`,header:`Email`,cell:e=>(0,v.jsx)(a,{children:e.email})},{key:`status`,header:`Status`,width:140,cell:e=>(0,v.jsx)(g,{tone:b[e.status],children:e.status})}],_.__docgenInfo={description:``,methods:[],displayName:`PatientsTable`,props:{rows:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  name: string
  initials: string
  birthday: string
  email: string
  status: PatientStatus
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`birthday`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Active' | 'Inactive'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Inactive'`}],required:!0}}]}}],raw:`PatientRow[]`},description:``},onRowAction:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(row: PatientRow) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string
  name: string
  initials: string
  birthday: string
  email: string
  status: PatientStatus
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`initials`,value:{name:`string`,required:!0}},{key:`birthday`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'Active' | 'Inactive'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Inactive'`}],required:!0}}]}},name:`row`}],return:{name:`void`}}},description:``}}}})))()}export{b as n,S as r,_ as t};