import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./stethoscope-CtGSUjPD.js";import{n as i,t as a}from"./empty-state-DcOYiz15.js";import{f as o,i as s,l as c,t as l}from"./kit-BQI-nggt.js";import{n as u,r as d}from"./play-Dr1R_I1D.js";import{n as f,o as p,t as m}from"./ExamLayout-0T8uoOcQ.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),o(),d(),p(),h=t(),{userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Modules/Clinical/ExamLayout`,component:f,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:620},description:{component:`Lo que comparten todos los exámenes de Clinical Mode: el panel de **Findings** a la izquierda (menos en Vitals) y arriba del contenido **Add Procedure**, **Add Condition** y **View Problem List**, blancas y con el texto que se abre al pasar el mouse. Add Procedure y Add Condition abren el drawer de New Procedure; View Problem List, la tabla flotante, ancha como para que entren todas las columnas y con scroll adentro si una fila abierta la hace más alta que la pantalla. El ⋮ de cada finding es la botonera de Condition, la misma de la Problem List (Modules / Clinical / Dental / FindingActionsMenu): *Edit* primero y sin *View* (README, *botoneras por entidad y estado*, 2026-12-01). El registro completo de una condición se abre desde su fila en View Problem List. **Probalo:** pasá el mouse por las acciones y abrí el menú de un finding.`}}},args:{findings:!0,children:null},argTypes:{findings:{control:`boolean`,description:`El panel de Findings. Vitals no lo lleva.`}}},y=(0,h.jsx)(`div`,{className:`rounded-xl border border-line bg-white`,children:(0,h.jsx)(a,{icon:r,title:`Physical`,detail:`The exam content goes here.`,pill:`Planned`,className:`py-16`})}),b={render:e=>(0,h.jsx)(m,{children:(0,h.jsx)(f,{findings:e.findings,children:y})})},x={render:()=>(0,h.jsx)(f,{findings:!1,children:y})},S={name:`Problem list open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,h.jsx)(f,{findings:!1,children:y}),play:async e=>{await g.click(await _(e.canvasElement).findByRole(`button`,{name:/View problem list/i})),await u(/Generally unwell/)(e)}},C={name:`Problem list · row open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,h.jsx)(f,{findings:!1,children:y}),play:async e=>{await g.click(await _(e.canvasElement).findByRole(`button`,{name:/View problem list/i})),await g.click(await _(document.body).findByText(/Generally unwell/)),await u(/Source exam/)(e)}},w={name:`Finding menu open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,h.jsx)(m,{children:(0,h.jsx)(f,{examen:`Dental assessment`,children:y})}),play:async e=>{await g.click(await _(e.canvasElement).findByRole(`button`,{name:`Actions for Tooth 20`})),await u(/Patient declined/)(e)}},T={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,h.jsx)(s,{children:(0,h.jsx)(l,{titulo:`Problem list overlay`,children:(0,h.jsxs)(c,{encabezado:[`Item`,`Value`],minimo:560,children:[(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Width`}),(0,h.jsx)(`td`,{children:`Hasta 1240px, o el ancho de la pantalla menos 32px. Desde 1024px la tabla entra entera (Status y Actions incluidos); más angosto, la tabla scrollea de costado adentro de su caja.`})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Height`}),(0,h.jsx)(`td`,{children:`Hasta el borde de abajo de la pantalla (menos 16px); si una fila abierta la hace más alta, scrollea adentro del flotante.`})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Position`}),(0,h.jsx)(`td`,{children:`Debajo de View Problem List, alineado a su izquierda; si no entra, se corre hacia la izquierda dejando 16px de margen.`})]}),(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{className:`font-semibold`,children:`Shadow`}),(0,h.jsx)(`td`,{children:`0 16px 40px negro al 18%, radio 8px (el de la card de la tabla).`})]})]})})})},E=[`Playground`,`WithoutFindings`,`ProblemListOpen`,`ProblemListRowOpen`,`FindingMenuOpen`,`Specs`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: a => <ExamFindingsProvider><ExamLayout findings={a.findings}>{contenido}</ExamLayout></ExamFindingsProvider>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <ExamLayout findings={false}>{contenido}</ExamLayout>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Problem list open',
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 720
      }
    }
  },
  render: () => <ExamLayout findings={false}>{contenido}</ExamLayout>,
  play: async c => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      name: /View problem list/i
    }));
    await esperar(/Generally unwell/)(c);
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Problem list · row open',
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 720
      }
    }
  },
  render: () => <ExamLayout findings={false}>{contenido}</ExamLayout>,
  play: async c => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      name: /View problem list/i
    }));
    await userEvent.click(await within(document.body).findByText(/Generally unwell/));
    await esperar(/Source exam/)(c);
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Finding menu open',
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 720
      }
    }
  },
  render: () => <ExamFindingsProvider><ExamLayout examen="Dental assessment">{contenido}</ExamLayout></ExamFindingsProvider>,
  play: async c => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      name: 'Actions for Tooth 20'
    }));
    await esperar(/Patient declined/)(c);
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Problem list overlay">
        <Tabla encabezado={['Item', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Width</td><td>Hasta 1240px, o el ancho de la pantalla menos 32px. Desde 1024px la tabla entra entera (Status y Actions incluidos); más angosto, la tabla scrollea de costado adentro de su caja.</td></tr>
          <tr><td className="font-semibold">Height</td><td>Hasta el borde de abajo de la pantalla (menos 16px); si una fila abierta la hace más alta, scrollea adentro del flotante.</td></tr>
          <tr><td className="font-semibold">Position</td><td>Debajo de View Problem List, alineado a su izquierda; si no entra, se corre hacia la izquierda dejando 16px de margen.</td></tr>
          <tr><td className="font-semibold">Shadow</td><td>0 16px 40px negro al 18%, radio 8px (el de la card de la tabla).</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...T.parameters?.docs?.source}}}})))()}D();export{w as FindingMenuOpen,b as Playground,S as ProblemListOpen,C as ProblemListRowOpen,T as Specs,x as WithoutFindings,E as __namedExportsOrder,v as default};