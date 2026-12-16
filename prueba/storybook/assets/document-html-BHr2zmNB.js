import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{n,t as r}from"./utils-D-bRdWGo.js";import{t as i}from"./jsx-runtime-DeHZSEgm.js";function a({html:e,title:t,className:n}){let i=(0,o.useRef)(null),[a,l]=(0,o.useState)(1123),u=(0,o.useMemo)(()=>e.replace(`</head>`,`${c}</head>`),[e]),d=()=>{let e=i.current?.contentDocument?.body;e&&l(Math.ceil(e.getBoundingClientRect().height))};return(0,o.useEffect)(()=>{if(!i.current)return;let e=new ResizeObserver(d);return e.observe(i.current),()=>e.disconnect()},[]),(0,s.jsx)(`iframe`,{ref:i,title:t,srcDoc:u,sandbox:`allow-same-origin`,onLoad:d,style:{height:a},className:r(`block w-full border-0`,n)})}var o,s,c;function l(){return(l=e((()=>{o=t(),n(),s=i(),c=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<style>
html, body { overflow: hidden; }
@media screen {
  body { background: transparent; padding: 2px 2px 28px; }
  .hoja { width: auto; max-width: 210mm; min-height: 0; }
}
@media screen and (max-width: 640px) {
  .hoja { padding: 20px 16px 16px; }
  .membrete { flex-wrap: wrap; }
  .meta { text-align: left; }
  .resumen { grid-template-columns: 1fr 1fr; }
}
</style>`,a.__docgenInfo={description:``,methods:[],displayName:`DocumentHtml`,props:{html:{required:!0,tsType:{name:`string`},description:"La hoja completa (`<!DOCTYPE html>…`), ya con sus datos."},title:{required:!0,tsType:{name:`string`},description:`Qué documento es, para el lector de pantalla.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{l as n,a as t};