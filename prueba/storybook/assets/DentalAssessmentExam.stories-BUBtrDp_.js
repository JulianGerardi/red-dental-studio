import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./preload-helper-wdlQj8DP.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{dp as i,fp as a}from"./iframe-DjBR2Q-W.js";import{f as o,i as s,l as c,t as l,u}from"./kit-Di92TvVK.js";import{n as d,t as f}from"./DentalAssessmentExam-CGQtMBKw.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d(),a(),o(),p=r(),t(),m={controls:{disable:!0},docs:{story:{inline:!1,iframeHeight:720}}},h={controls:{disable:!0},docs:{story:{inline:!0}}},g={title:`Modules/Clinical/DentalAssessmentExam`,component:f,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:720},decisionsFrom:`components/clinical/DentalAssessmentExam.tsx`,description:{component:["El examen **Dental assessment** de Clinical Mode, como red.dev: la botonera de selección, el **Dental chart** de la librería (`OdontogramEmbed`, sin el sondaje, que es el examen Periodontal) y lo elegido como *Selected area* de los drawers.",``,`- **La cabecera del Dental chart** (título, ayuda, Status / Plan y los íconos de vista) va en una fila en escritorio y tablet. **En celular (menos de 640px) pasa a dos renglones** (#307): antes el título quedaba en una columna de 60px y los íconos se salían de la card.`,`- La librería es una sola por página: cada estado va en su propio iframe.`,``,`**Probalo:** en *Playground* tocá una pieza o elegí un grupo con la botonera; en *States* pasá a Phone para ver la cabecera en dos renglones.`].join(`
`)}}}},_={parameters:m},v={parameters:h,render:()=>(0,p.jsx)(s,{children:(0,p.jsx)(u,{partes:[[`Exam actions`,`Add Procedure, Add Condition y View Problem List, arriba del chart.`,`ExamLayout`],[`Selection bar`,`Permanent / Primary, arcadas, cuadrantes, Mouth y Clear: eligen piezas en el chart.`,`BotoneraDientes`],[`Tooth information`,`El ícono de la pieza activa, arriba a la derecha del lienzo.`,`ToothInfoTrigger`],[`Chart header`,`Dental chart, la ayuda de selección, Status / Plan y los íconos de vista (oclusal, números, encía, raíz, ausentes). En celular, dos renglones.`,`OdontogramEmbed · .chart-header`],[`Chart`,`La grilla de la librería; scrollea de costado adentro de la card si no entra.`,`react-advanced-odontogram`],[`Findings`,`Lo cargado del examen, al alto del chart.`,`ExamLayout findingsAlAlto`]]})})},y={parameters:h,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(l,{titulo:`Chart header on each device`,nota:`Phone: el título y la ayuda arriba, los íconos de vista abajo, envolviendo si hace falta. Tablet y Desktop: todo en una fila.`,children:(0,p.jsx)(i,{storyId:`modules-clinical-dentalassessmentexam--playground`,alto:900})}),(0,p.jsx)(l,{titulo:`Other states`,nota:`Cada uno es su historia, en su iframe.`,children:(0,p.jsxs)(c,{encabezado:[`State`,`When`,`Story`],minimo:560,children:[(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Default`}),(0,p.jsx)(`td`,{children:`Al entrar al examen.`}),(0,p.jsx)(`td`,{className:`font-mono text-[12px] text-ink-muted`,children:`Playground`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Table view selected`}),(0,p.jsx)(`td`,{children:`La vista de tabla elegida: el botón queda presionado (aria-pressed).`}),(0,p.jsx)(`td`,{className:`font-mono text-[12px] text-ink-muted`,children:`TableViewSelected`})]})]})})]})},b={parameters:m,play:async e=>{let{userEvent:t,within:r}=await n(async()=>{let{userEvent:e,within:t}=await import(__STORYBOOK_MODULE_TEST__);return{userEvent:e,within:t}},[],import.meta.url),i=await r(e.canvasElement).findAllByRole(`button`,{pressed:!1});await t.click(i.find(e=>/table/i.test(e.textContent??e.getAttribute(`aria-label`)??``))??i[0])}},x={parameters:h,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(l,{titulo:`Chart header`,children:(0,p.jsxs)(c,{encabezado:[`Width`,`Layout`],minimo:480,children:[(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`640px o más`}),(0,p.jsx)(`td`,{children:`Una fila: título y ayuda, Status / Plan, la leyenda y los íconos de vista.`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Menos de 640px`}),(0,p.jsx)(`td`,{children:`Envuelve (flex-wrap) con 10px entre renglones; los íconos también envuelven y no pasan del ancho de la card.`})]})]})}),(0,p.jsx)(l,{titulo:`Rules`,children:(0,p.jsxs)(c,{encabezado:[`Rule`,`Why`],minimo:480,children:[(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Nada se sale de la card`}),(0,p.jsx)(`td`,{children:`En celular la cabecera se acomoda en dos renglones; sólo la grilla scrollea de costado.`})]}),(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`font-semibold`,children:`Uno por página`}),(0,p.jsx)(`td`,{children:`La librería busca sus nodos por id: nunca dos charts montados a la vez.`})]})]})})]})},S=[`Playground`,`Parts`,`States`,`TableViewSelected`,`Specs`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: enIframe
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <TablaPartes partes={[['Exam actions', 'Add Procedure, Add Condition y View Problem List, arriba del chart.', 'ExamLayout'], ['Selection bar', 'Permanent / Primary, arcadas, cuadrantes, Mouth y Clear: eligen piezas en el chart.', 'BotoneraDientes'], ['Tooth information', 'El ícono de la pieza activa, arriba a la derecha del lienzo.', 'ToothInfoTrigger'], ['Chart header', 'Dental chart, la ayuda de selección, Status / Plan y los íconos de vista (oclusal, números, encía, raíz, ausentes). En celular, dos renglones.', 'OdontogramEmbed · .chart-header'], ['Chart', 'La grilla de la librería; scrollea de costado adentro de la card si no entra.', 'react-advanced-odontogram'], ['Findings', 'Lo cargado del examen, al alto del chart.', 'ExamLayout findingsAlAlto']]} />
    </Lienzo>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Chart header on each device" nota="Phone: el título y la ayuda arriba, los íconos de vista abajo, envolviendo si hace falta. Tablet y Desktop: todo en una fila.">
        <Dispositivos storyId="modules-clinical-dentalassessmentexam--playground" alto={900} />
      </Bloque>
      <Bloque titulo="Other states" nota="Cada uno es su historia, en su iframe.">
        <Tabla encabezado={['State', 'When', 'Story']} minimo={560}>
          <tr><td className="font-semibold">Default</td><td>Al entrar al examen.</td><td className="font-mono text-[12px] text-ink-muted">Playground</td></tr>
          <tr><td className="font-semibold">Table view selected</td><td>La vista de tabla elegida: el botón queda presionado (aria-pressed).</td><td className="font-mono text-[12px] text-ink-muted">TableViewSelected</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: enIframe,
  play: async c => {
    const {
      userEvent,
      within
    } = await import('storybook/test');
    const botones = await within(c.canvasElement).findAllByRole('button', {
      pressed: false
    });
    await userEvent.click(botones.find(b => /table/i.test(b.textContent ?? b.getAttribute('aria-label') ?? '')) ?? botones[0]);
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Lienzo>
      <Bloque titulo="Chart header">
        <Tabla encabezado={['Width', 'Layout']} minimo={480}>
          <tr><td className="font-semibold">640px o más</td><td>Una fila: título y ayuda, Status / Plan, la leyenda y los íconos de vista.</td></tr>
          <tr><td className="font-semibold">Menos de 640px</td><td>Envuelve (flex-wrap) con 10px entre renglones; los íconos también envuelven y no pasan del ancho de la card.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Rules">
        <Tabla encabezado={['Rule', 'Why']} minimo={480}>
          <tr><td className="font-semibold">Nada se sale de la card</td><td>En celular la cabecera se acomoda en dos renglones; sólo la grilla scrollea de costado.</td></tr>
          <tr><td className="font-semibold">Uno por página</td><td>La librería busca sus nodos por id: nunca dos charts montados a la vez.</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
}`,...x.parameters?.docs?.source}}}})))()}C();export{v as Parts,_ as Playground,x as Specs,y as States,b as TableViewSelected,S as __namedExportsOrder,g as default};