import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{b as n,y as r}from"./ConsentDetail-DJm1wqpk.js";import{E as i,M as a,w as o}from"./tareas-BC7dc_LZ.js";import{a as s,r as c}from"./button-BXS9HYAH.js";import{i as l,r as u}from"./pill-D-BXXKGp.js";import{n as d,t as f}from"./document-viewer-BZO_9lJM.js";import{n as p,t as m}from"./document-sheet-CCVVL3qb.js";import{f as h,i as g,t as _,u as v}from"./kit-BQI-nggt.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{h(),i(),s(),n(),p(),d(),l(),y=t(),b={title:`Components/Overlays/DocumentViewer`,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,iframeHeight:760},jira:[`CON-2731`,`CON-2727`,`CON-2728`,`CON-2730`],description:{component:[`El visor de documentos a pantalla completa: barra con *Back*, el título y su estado, *View PDF* a la derecha, un aviso opcional debajo y la hoja en el centro. Lo usan el consentimiento, la nota clínica de Patient Summary y los PDF de Lab order, Prescription y Referral.`,``,"La hoja puede ser `DocumentSheet` (armada con piezas: membrete, datos en tres columnas, secciones numeradas y firmas) o `DocumentHtml` (la plantilla de `src/pdfs` completada, la misma que recibe el backend).",``,`**Probalo:** en *Playground* prendé *loading* (Preparing document…), escribí un aviso o sumá la barra de abajo.`].join(`
`)}}},args:{title:`Lab order`,loading:!1,notice:``,conPie:!1},argTypes:{title:{control:`text`},loading:{control:`boolean`,description:`Preparing document… en lugar de la hoja; View PDF espera.`},notice:{control:`text`,description:`Una línea debajo de la barra (firma pendiente, cambios sin guardar).`},conPie:{control:`boolean`,description:`La barra de abajo, sólo cuando hay algo para hacer.`}}},x=a(`Lab orders`)[0],S=o(x)??`<!DOCTYPE html><p>Lab order</p>`,C=()=>{},w={render:e=>(0,y.jsx)(f,{title:e.title,subtitle:x.person,status:(0,y.jsx)(u,{tone:`warning`,size:`sm`,children:x.state}),backLabel:`Back to lab orders`,onBack:C,onPdf:C,loading:e.loading,notice:e.notice||void 0,footer:e.conPie?(0,y.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,y.jsx)(c,{variant:`secondary`,children:`Cancel`}),(0,y.jsx)(c,{children:`Sign`})]}):void 0,children:(0,y.jsx)(r,{html:S,title:e.title})})},T={name:`DocumentSheet`,parameters:{controls:{disable:!0},layout:`padded`},render:()=>(0,y.jsx)(m,{clinic:{initials:`AB`,name:`Abril Dental Studio`,detail:`123 Biscayne Blvd, Miami, FL`},meta:[`Consent sent`,`09/23/2026 — 10:30 AM`],type:`Informed consent`,title:`Crown – porcelain/ceramic`,summary:[{label:`Patient`,value:`John Smith`},{label:`Date of birth`,value:`11/02/1975`},{label:`Provider`,value:`Dr. Elena Martinez`}],sections:[{title:`Procedure`,content:`Preparation of tooth 19 and placement of a ceramic crown.`},{title:`Risks`,content:`Sensitivity, fracture of the crown, need for root canal treatment.`}],signatures:[{role:`Patient / legal guardian`,name:`John Smith`},{role:`Provider`,name:`Dr. Elena Martinez`,signed:{date:`09/23/2026`,text:`Elena Martinez`}}],footer:`Abril Dental Studio · Informed consent · John Smith`})},E={parameters:{controls:{disable:!0},layout:`padded`},render:()=>(0,y.jsx)(g,{children:(0,y.jsx)(_,{titulo:`Parts`,children:(0,y.jsx)(v,{partes:[[`Barra`,`Back con su destino, subtítulo, título, estado y View PDF (en el celular, sólo el ícono).`,`DocumentViewer`],[`Aviso`,`Una línea debajo de la barra, en el tono de lo que pasa.`,`notice · noticeTone`],[`Hoja HTML`,`La plantilla de src/pdfs con sus datos, en un iframe aislado.`,`DocumentHtml`],[`Hoja armada`,`Membrete, datos en tres columnas, secciones numeradas y firmas.`,`DocumentSheet`],[`Pie`,`Sólo si hay algo para hacer (Sign, Add addendum).`,`footer`]]})})})},D={parameters:{controls:{disable:!0}},render:()=>(0,y.jsx)(f,{title:`Clinical note`,subtitle:`John Smith`,onBack:C,onPdf:C,pdfDisabled:!0,loading:!0,notice:`This note is not signed yet.`,noticeTone:`info`,children:(0,y.jsx)(r,{html:S,title:`Clinical note`})})},O=[`Playground`,`Sheet`,`Parts`,`States`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: a => <DocumentViewer title={a.title} subtitle={registro.person} status={<Pill tone="warning" size="sm">{registro.state}</Pill>} backLabel="Back to lab orders" onBack={nada} onPdf={nada} loading={a.loading} notice={a.notice || undefined} footer={a.conPie ? <div className="flex justify-end gap-2"><Button variant="secondary">Cancel</Button><Button>Sign</Button></div> : undefined}>
      <DocumentHtml html={html} title={a.title} />
    </DocumentViewer>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'DocumentSheet',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: () => <DocumentSheet clinic={{
    initials: 'AB',
    name: 'Abril Dental Studio',
    detail: '123 Biscayne Blvd, Miami, FL'
  }} meta={['Consent sent', '09/23/2026 — 10:30 AM']} type="Informed consent" title="Crown – porcelain/ceramic" summary={[{
    label: 'Patient',
    value: 'John Smith'
  }, {
    label: 'Date of birth',
    value: '11/02/1975'
  }, {
    label: 'Provider',
    value: 'Dr. Elena Martinez'
  }]} sections={[{
    title: 'Procedure',
    content: 'Preparation of tooth 19 and placement of a ceramic crown.'
  }, {
    title: 'Risks',
    content: 'Sensitivity, fracture of the crown, need for root canal treatment.'
  }]} signatures={[{
    role: 'Patient / legal guardian',
    name: 'John Smith'
  }, {
    role: 'Provider',
    name: 'Dr. Elena Martinez',
    signed: {
      date: '09/23/2026',
      text: 'Elena Martinez'
    }
  }]} footer="Abril Dental Studio · Informed consent · John Smith" />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: () => <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[['Barra', 'Back con su destino, subtítulo, título, estado y View PDF (en el celular, sólo el ícono).', 'DocumentViewer'], ['Aviso', 'Una línea debajo de la barra, en el tono de lo que pasa.', 'notice · noticeTone'], ['Hoja HTML', 'La plantilla de src/pdfs con sus datos, en un iframe aislado.', 'DocumentHtml'], ['Hoja armada', 'Membrete, datos en tres columnas, secciones numeradas y firmas.', 'DocumentSheet'], ['Pie', 'Sólo si hay algo para hacer (Sign, Add addendum).', 'footer']]} />
      </Bloque>
    </Lienzo>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DocumentViewer title="Clinical note" subtitle="John Smith" onBack={nada} onPdf={nada} pdfDisabled loading notice="This note is not signed yet." noticeTone="info">
      <DocumentHtml html={html} title="Clinical note" />
    </DocumentViewer>
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as Parts,w as Playground,T as Sheet,D as States,O as __namedExportsOrder,b as default};