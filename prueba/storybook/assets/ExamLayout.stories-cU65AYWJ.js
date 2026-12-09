import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./stethoscope-CtGSUjPD.js";import{n as i,t as a}from"./empty-state-DcOYiz15.js";import{f as o,i as s,l as c,t as l}from"./kit-BQI-nggt.js";import{n as u,r as d}from"./play-Dr1R_I1D.js";import{n as f,o as p,t as m}from"./ExamLayout-wEgHtUXB.js";import{n as h,t as g}from"./sede-CTrmEMuP.js";var _,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),i(),o(),d(),h(),p(),_=t(),{userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Modules/Clinical/ExamLayout`,component:f,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:620},description:{component:`Lo que comparten todos los exámenes de Clinical Mode: el panel de **Findings** a la izquierda (menos en Vitals) y arriba del contenido **Add Procedure**, **Add Condition** y **View Problem List**, blancas y con el texto que se abre al pasar el mouse. Add Procedure y Add Condition abren el drawer de New Procedure; View Problem List, la tabla flotante, ancha como para que entren todas las columnas y con scroll adentro si una fila abierta la hace más alta que la pantalla. El ⋮ de cada finding es la botonera de Condition, la misma de la Problem List (Modules / Clinical / Dental / FindingActionsMenu): *Edit* primero y sin *View* (README, *botoneras por entidad y estado*, 2026-12-01). El registro completo de una condición se abre desde su fila en View Problem List. **Sin permiso** de crear procedimientos en la Location (CON-4218, CON-4131), *Add Procedure* queda apagado con el motivo en el tooltip, sin esconderse: ver *Without permission* y *Patterns / Permissions*. **Probalo:** pasá el mouse por las acciones y abrí el menú de un finding.`}}},args:{findings:!0,children:null},argTypes:{findings:{control:`boolean`,description:`El panel de Findings. Vitals no lo lleva.`}}},x=(0,_.jsx)(`div`,{className:`rounded-xl border border-line bg-white`,children:(0,_.jsx)(a,{icon:r,title:`Physical`,detail:`The exam content goes here.`,pill:`Planned`,className:`py-16`})}),S={render:e=>(0,_.jsx)(m,{children:(0,_.jsx)(f,{findings:e.findings,children:x})})},C={render:()=>(0,_.jsx)(f,{findings:!1,children:x})},w={name:`Problem list open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,_.jsx)(f,{findings:!1,children:x}),play:async e=>{await v.click(await y(e.canvasElement).findByRole(`button`,{name:/View problem list/i})),await u(/Generally unwell/)(e)}},T={name:`Problem list · row open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,_.jsx)(f,{findings:!1,children:x}),play:async e=>{await v.click(await y(e.canvasElement).findByRole(`button`,{name:/View problem list/i})),await v.click(await y(document.body).findByText(/Generally unwell/)),await u(/Source exam/)(e)}},E={name:`Finding menu open`,parameters:{docs:{story:{inline:!1,iframeHeight:720}}},render:()=>(0,_.jsx)(m,{children:(0,_.jsx)(f,{examen:`Dental assessment`,children:x})}),play:async e=>{await v.click(await y(e.canvasElement).findByRole(`button`,{name:`Actions for Tooth 20`})),await u(/Patient declined/)(e)}},D={name:`Without permission`,render:()=>(0,_.jsx)(g,{sede:`Riverside Care`,children:(0,_.jsx)(f,{findings:!1,children:x})}),play:async e=>{await v.hover(await y(e.canvasElement).findByRole(`button`,{name:/Add procedure/i}))}},O={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,_.jsx)(s,{children:(0,_.jsx)(l,{titulo:`Problem list overlay`,children:(0,_.jsxs)(c,{encabezado:[`Item`,`Value`],minimo:560,children:[(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Width`}),(0,_.jsx)(`td`,{children:`Hasta 1240px, o el ancho de la pantalla menos 32px. Desde 1024px la tabla entra entera (Status y Actions incluidos); más angosto, la tabla scrollea de costado adentro de su caja.`})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Height`}),(0,_.jsx)(`td`,{children:`Hasta el borde de abajo de la pantalla (menos 16px); si una fila abierta la hace más alta, scrollea adentro del flotante.`})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Position`}),(0,_.jsx)(`td`,{children:`Debajo de View Problem List, alineado a su izquierda; si no entra, se corre hacia la izquierda dejando 16px de margen.`})]}),(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`font-semibold`,children:`Shadow`}),(0,_.jsx)(`td`,{children:`0 16px 40px negro al 18%, radio 8px (el de la card de la tabla).`})]})]})})})},k=[`Playground`,`WithoutFindings`,`ProblemListOpen`,`ProblemListRowOpen`,`FindingMenuOpen`,`WithoutPermission`,`Specs`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: a => <ExamFindingsProvider><ExamLayout findings={a.findings}>{contenido}</ExamLayout></ExamFindingsProvider>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <ExamLayout findings={false}>{contenido}</ExamLayout>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Without permission',
  render: () => <EnSede sede="Riverside Care"><ExamLayout findings={false}>{contenido}</ExamLayout></EnSede>,
  play: async c => {
    await userEvent.hover(await within(c.canvasElement).findByRole('button', {
      name: /Add procedure/i
    }));
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as FindingMenuOpen,S as Playground,w as ProblemListOpen,T as ProblemListRowOpen,O as Specs,C as WithoutFindings,D as WithoutPermission,k as __namedExportsOrder,b as default};