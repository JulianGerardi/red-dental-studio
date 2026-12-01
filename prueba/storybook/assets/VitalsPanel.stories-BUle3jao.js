import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{n as r,r as i}from"./tabs-oIUU5XgK.js";import{a,f as o,i as s,n as c,o as l,s as u,t as d,u as f}from"./kit-Di92TvVK.js";import{a as p,n as m,r as h}from"./play-Dr1R_I1D.js";import{a as g,c as _,d as v,f as y,h as b,i as x,l as S,m as C,n as w,o as T,p as E,r as D,s as O,t as k,u as A}from"./VitalsPanel-DxXTc4s1.js";function j({campo:e,inicial:t,label:n,error:r}){let[i,a]=(0,M.useState)(t),o=(0,M.useRef)(null);return(0,M.useEffect)(()=>{let e=o.current?.querySelector(`input`);!e||!r||(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`).set.call(e,r),e.dispatchEvent(new Event(`input`,{bubbles:!0})))},[r]),(0,N.jsx)(`div`,{ref:o,className:`w-[240px]`,children:(0,N.jsx)(k,{campo:e,valor:i,onChange:a,label:n??``,nombre:e.id})})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{M=t(),i(),o(),h(),b(),S(),T(),N=n(),{userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I={title:`Modules/Clinical/Vitals`,component:g,parameters:{layout:`padded`,docs:{jira:[`CON-2806`,`CON-2827`,`CON-2828`,`CON-2829`,`CON-2830`,`CON-3188`,`CON-2936`,`CON-1575`,`CON-1576`],story:{inline:!1,iframeHeight:900},description:{component:[`El examen **Vitals** de Clinical Mode, como red.dev (clinical-mode.md, 2026-11-29): seis cards que arrancan en "--" (Anthropometry, Blood pressure, Temperature, Respiration, Heart rate, SpO2), la card **Note** y **Save**, que se habilita con una medición (CON-1575). Arriba, sólo **Vital measures**: el historial flota como la Problem List (CON-1576).`,``,`Cada card lleva título, subtítulo, la pill de la categoría de Jira, el **medidor** con las zonas clínicas pintadas en la pista, el **campo** con − y + adentro y el **rango** como pie. Campos y pie van abajo de todo: en una fila de cards quedan a la misma altura. **Anthropometry** tiene los switches arriba a la izquierda (Weight / Height / BMI y la unidad); BMI se calcula solo y no tiene unidad ni campo (CON-3188, CON-2936).`,``,`**Probalo:** en *Playground* arrastrá un medidor o usá − / +; cargá peso y altura y pasá a BMI; escribí un valor fuera de rango para ver el mensaje de Jira; abrí *Vital measures*.`].join(`
`)}}}},L=(e,t)=>async n=>{let r=await F(n.canvasElement).findByRole(`textbox`,{name:e});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`).set.call(r,t),r.dispatchEvent(new Event(`input`,{bubbles:!0}))},R=(...e)=>async t=>{for(let n of e)await n(t)},z={},B={play:R(L(`Weight in lb`,`180`),L(`Systolic`,`132`),L(`Diastolic`,`84`),L(`Temperature`,`100.7`),L(`Respiration`,`16`),L(`Heart rate`,`128`),L(`SpO2`,`93`),m(/Stage 1 HTN/))},V={name:`BMI calculated`,play:R(L(`Weight in lb`,`180`),p(`tab`,/^Height$/),L(`Height feet`,`5`),L(`Height inches`,`9`),p(`tab`,/^BMI$/),m(/Overweight/))},H={name:`With validation errors`,play:R(L(`Heart rate`,`300`),L(`Temperature`,`abc`),m(/Heart rate must be between/))},U={name:`Vital measures open`,render:()=>(0,N.jsx)(`div`,{className:`min-h-[640px]`,children:(0,N.jsx)(_,{abierta:!0,onAbierta:()=>{}})}),play:m(/Showing 1 to 10 of 14 results/)},W={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,N.jsx)(s,{children:(0,N.jsx)(d,{titulo:`Parts`,nota:`Todas las cards se arman con las mismas piezas; sólo cambian los arcos, el campo y el rango.`,children:(0,N.jsx)(f,{partes:[[`Card`,`Título, subtítulo y pill arriba; campos y pie abajo de todo.`,`TarjetaVital + TARJETA_PANEL`],[`Pill`,`La categoría de Jira, del color de la zona. Weight y Height no tienen.`,`ui/pill`],[`Switches`,`Sólo Anthropometry: Weight / Height / BMI y la unidad (lb / kg, ft / in / cm), juntos arriba a la izquierda.`,`ui/tabs size="sm"`],[`Gauge`,`Pista con las zonas al 20 %, arco y perilla del color de la categoría. Se arrastra y anda con teclado (slider).`,`Medidor`],[`Reading`,`El valor al centro del medidor; "--" sin valor.`,`Lectura`],[`Field`,`Un campo de 36 px con − y + adentro; valida números y rango con el mensaje de Jira.`,`CampoVitalInput`],[`Range`,`El pie: "Range" a la izquierda y el rango a la derecha. BMI no lleva.`,`TarjetaVital pie`],[`Vital measures`,`Botón que abre el historial flotando: DataTable compacta con el pie estándar.`,`VitalMeasuresFlotante`]]})})})},G=E[0].campo,K=E[2].campo,q=(e,t,n)=>(0,N.jsx)(`div`,{className:`w-[240px]`,children:(0,N.jsx)(D,{arcos:[{etiqueta:e.id,min:e.min,max:e.max,paso:e.paso,valor:t,zonas:e.zonas,onValor:()=>{}}],children:(0,N.jsx)(w,{texto:t===null?null:String(t),unidad:n})})}),J={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,N.jsxs)(s,{children:[(0,N.jsx)(d,{titulo:`Gauge`,nota:`Vacío en azul; con valor, del color de la zona: ok (dash-ok-fg), warn (warn-fg), bad (dash-bad-fg). Weight y Height no tienen zonas y van en azul.`,children:(0,N.jsxs)(l,{children:[(0,N.jsx)(c,{rotulo:`Empty`,children:q(G,null,`°F`)}),(0,N.jsx)(c,{rotulo:`Normal`,children:q(K,72,`bpm`)}),(0,N.jsx)(c,{rotulo:`Elevated`,children:q(K,140,`bpm`)}),(0,N.jsx)(c,{rotulo:`High`,children:q(K,190,`bpm`)})]})}),(0,N.jsx)(d,{titulo:`Two arcs and read only`,nota:`Blood pressure: sistólica afuera y diastólica adentro, cada una con su escala. BMI es de sólo lectura: se calcula y la perilla no se arrastra.`,children:(0,N.jsxs)(l,{children:[(0,N.jsx)(c,{rotulo:`Blood pressure`,children:(0,N.jsx)(`div`,{className:`w-[240px]`,children:(0,N.jsx)(D,{arcos:[{etiqueta:`Systolic`,min:C.min,max:C.max,paso:1,valor:132,zonas:C.zonas,onValor:()=>{}},{etiqueta:`Diastolic`,min:y.min,max:y.max,paso:1,valor:84,zonas:y.zonas,onValor:()=>{}}],children:(0,N.jsx)(w,{texto:`132/84`,unidad:`mmHg`,chica:!0})})})}),(0,N.jsx)(c,{rotulo:`BMI (read only)`,children:(0,N.jsx)(`div`,{className:`w-[240px]`,children:(0,N.jsx)(D,{arcos:[{etiqueta:`BMI`,min:A.min,max:A.max,paso:.1,valor:26.58,zonas:v}],children:(0,N.jsx)(w,{texto:`26.58`})})})})]})}),(0,N.jsx)(d,{titulo:`Field`,nota:`Vacío, + arranca en el mínimo más un paso y − en el mínimo (como red.dev). En el mínimo se apaga − (disabled) y en el máximo +. Fuera de rango o con letras, el mensaje de Jira y borde field-error.`,children:(0,N.jsxs)(l,{children:[(0,N.jsx)(c,{rotulo:`Empty`,children:(0,N.jsx)(j,{campo:G,inicial:null})}),(0,N.jsx)(c,{rotulo:`With value`,children:(0,N.jsx)(j,{campo:G,inicial:98.6})}),(0,N.jsx)(c,{rotulo:`At minimum (− disabled)`,children:(0,N.jsx)(j,{campo:K,inicial:40})}),(0,N.jsx)(c,{rotulo:`Error`,children:(0,N.jsx)(j,{campo:K,inicial:null,error:`300`})}),(0,N.jsx)(c,{rotulo:`With label`,children:(0,N.jsx)(j,{campo:C,inicial:120,label:`Systolic`})})]})}),(0,N.jsx)(d,{titulo:`Card`,children:(0,N.jsxs)(l,{children:[(0,N.jsx)(a,{titulo:`With category and range`,ancho:300,children:(0,N.jsx)(x,{titulo:`Heart rate`,subtitulo:`Measurement`,categoria:`Elevated`,tono:`warn`,medidor:(0,N.jsx)(`div`,{className:`mt-4`,children:q(K,140,`bpm`)}),pie:`40 – 220 bpm`,children:(0,N.jsx)(`div`,{className:`mt-3 flex`,children:(0,N.jsx)(j,{campo:K,inicial:140})})})}),(0,N.jsx)(a,{titulo:`Empty, without category`,ancho:300,children:(0,N.jsx)(x,{titulo:`Temperature`,subtitulo:`Measurement`,medidor:(0,N.jsx)(`div`,{className:`mt-4`,children:q(G,null,`°F`)}),pie:`93 – 108 °F`,children:(0,N.jsx)(`div`,{className:`mt-3 flex`,children:(0,N.jsx)(j,{campo:G,inicial:null})})})})]})}),(0,N.jsx)(d,{titulo:`Table value`,nota:`En Vital measures, fuera de lo normal suma el triángulo del color de su zona; sin dato, una raya.`,children:(0,N.jsxs)(l,{children:[(0,N.jsx)(c,{rotulo:`Normal`,children:(0,N.jsx)(O,{v:72,unidad:`bpm`,zonas:K.zonas})}),(0,N.jsx)(c,{rotulo:`Elevated`,children:(0,N.jsx)(O,{v:140,unidad:`bpm`,zonas:K.zonas})}),(0,N.jsx)(c,{rotulo:`High`,children:(0,N.jsx)(O,{v:190,unidad:`bpm`,zonas:K.zonas})}),(0,N.jsx)(c,{rotulo:`Empty`,children:(0,N.jsx)(O,{})})]})})]})},Y={parameters:{controls:{disable:!0},docs:{story:{inline:!0}}},render:()=>(0,N.jsx)(u,{nota:`Medidas leídas de cada pieza ya dibujada. El medidor ocupa el ancho de la card hasta 236 px; la pista mide 12 y el arco del valor 6.`,piezas:[{nombre:`Field`,selector:`div.flex.h-9`,children:(0,N.jsx)(j,{campo:G,inicial:98.6})},{nombre:`Step button`,selector:`button`,children:(0,N.jsx)(j,{campo:G,inicial:98.6})},{nombre:`Card`,selector:`section`,children:(0,N.jsx)(x,{titulo:`Temperature`,subtitulo:`Measurement`,medidor:null,pie:`93 – 108 °F`})},{nombre:`Range`,selector:`p`,children:(0,N.jsx)(x,{titulo:`Temperature`,subtitulo:`Measurement`,medidor:null,pie:`93 – 108 °F`})},{nombre:`Switch`,selector:`[role=tablist]`,children:(0,N.jsx)(r,{size:`sm`,"aria-label":`Weight unit`,tabs:[`lb`,`kg`],value:`lb`,onChange:()=>{},className:`w-fit`})}]})},X={name:`Vital measures from the button`,play:async e=>{await P.click(await F(e.canvasElement).findByRole(`button`,{name:/vital measures/i})),await m(/Taken at/)(e)}},Z=[`Playground`,`Filled`,`BmiCalculated`,`WithValidationErrors`,`VitalMeasuresOpen`,`Parts`,`States`,`Specs`,`VitalMeasuresFromButton`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  play: pasos(cargar('Weight in lb', '180'), cargar('Systolic', '132'), cargar('Diastolic', '84'), cargar('Temperature', '100.7'), cargar('Respiration', '16'), cargar('Heart rate', '128'), cargar('SpO2', '93'), esperar(/Stage 1 HTN/))
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'BMI calculated',
  play: pasos(cargar('Weight in lb', '180'), pulsarRol('tab', /^Height$/), cargar('Height feet', '5'), cargar('Height inches', '9'), pulsarRol('tab', /^BMI$/), esperar(/Overweight/))
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'With validation errors',
  play: pasos(cargar('Heart rate', '300'), cargar('Temperature', 'abc'), esperar(/Heart rate must be between/))
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Vital measures open',
  render: () => <div className="min-h-[640px]"><VitalMeasuresFlotante abierta onAbierta={() => {}} /></div>,
  play: esperar(/Showing 1 to 10 of 14 results/)
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
      <Bloque titulo="Parts" nota="Todas las cards se arman con las mismas piezas; sólo cambian los arcos, el campo y el rango.">
        <TablaPartes partes={[['Card', 'Título, subtítulo y pill arriba; campos y pie abajo de todo.', 'TarjetaVital + TARJETA_PANEL'], ['Pill', 'La categoría de Jira, del color de la zona. Weight y Height no tienen.', 'ui/pill'], ['Switches', 'Sólo Anthropometry: Weight / Height / BMI y la unidad (lb / kg, ft / in / cm), juntos arriba a la izquierda.', 'ui/tabs size="sm"'], ['Gauge', 'Pista con las zonas al 20 %, arco y perilla del color de la categoría. Se arrastra y anda con teclado (slider).', 'Medidor'], ['Reading', 'El valor al centro del medidor; "--" sin valor.', 'Lectura'], ['Field', 'Un campo de 36 px con − y + adentro; valida números y rango con el mensaje de Jira.', 'CampoVitalInput'], ['Range', 'El pie: "Range" a la izquierda y el rango a la derecha. BMI no lleva.', 'TarjetaVital pie'], ['Vital measures', 'Botón que abre el historial flotando: DataTable compacta con el pie estándar.', 'VitalMeasuresFlotante']]} />
      </Bloque>
    </Lienzo>
}`,...W.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
      <Bloque titulo="Gauge" nota="Vacío en azul; con valor, del color de la zona: ok (dash-ok-fg), warn (warn-fg), bad (dash-bad-fg). Weight y Height no tienen zonas y van en azul.">
        <Muestras>
          <ConRotulo rotulo="Empty">{medidorDe(TEMP, null, '°F')}</ConRotulo>
          <ConRotulo rotulo="Normal">{medidorDe(PULSO, 72, 'bpm')}</ConRotulo>
          <ConRotulo rotulo="Elevated">{medidorDe(PULSO, 140, 'bpm')}</ConRotulo>
          <ConRotulo rotulo="High">{medidorDe(PULSO, 190, 'bpm')}</ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Two arcs and read only" nota="Blood pressure: sistólica afuera y diastólica adentro, cada una con su escala. BMI es de sólo lectura: se calcula y la perilla no se arrastra.">
        <Muestras>
          <ConRotulo rotulo="Blood pressure">
            <div className="w-[240px]">
              <Medidor arcos={[{
              etiqueta: 'Systolic',
              min: SISTOLICA.min,
              max: SISTOLICA.max,
              paso: 1,
              valor: 132,
              zonas: SISTOLICA.zonas,
              onValor: () => {}
            }, {
              etiqueta: 'Diastolic',
              min: DIASTOLICA.min,
              max: DIASTOLICA.max,
              paso: 1,
              valor: 84,
              zonas: DIASTOLICA.zonas,
              onValor: () => {}
            }]}><Lectura texto="132/84" unidad="mmHg" chica /></Medidor>
            </div>
          </ConRotulo>
          <ConRotulo rotulo="BMI (read only)">
            <div className="w-[240px]">
              <Medidor arcos={[{
              etiqueta: 'BMI',
              min: BMI_ESCALA.min,
              max: BMI_ESCALA.max,
              paso: 0.1,
              valor: 26.58,
              zonas: BMI_ZONAS
            }]}><Lectura texto="26.58" /></Medidor>
            </div>
          </ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Field" nota="Vacío, + arranca en el mínimo más un paso y − en el mínimo (como red.dev). En el mínimo se apaga − (disabled) y en el máximo +. Fuera de rango o con letras, el mensaje de Jira y borde field-error.">
        <Muestras>
          <ConRotulo rotulo="Empty"><Campo campo={TEMP} inicial={null} /></ConRotulo>
          <ConRotulo rotulo="With value"><Campo campo={TEMP} inicial={98.6} /></ConRotulo>
          <ConRotulo rotulo="At minimum (− disabled)"><Campo campo={PULSO} inicial={40} /></ConRotulo>
          <ConRotulo rotulo="Error"><Campo campo={PULSO} inicial={null} error="300" /></ConRotulo>
          <ConRotulo rotulo="With label"><Campo campo={SISTOLICA} inicial={120} label="Systolic" /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Card">
        <Muestras>
          <Muestra titulo="With category and range" ancho={300}>
            <TarjetaVital titulo="Heart rate" subtitulo="Measurement" categoria="Elevated" tono="warn" medidor={<div className="mt-4">{medidorDe(PULSO, 140, 'bpm')}</div>} pie="40 – 220 bpm">
              <div className="mt-3 flex"><Campo campo={PULSO} inicial={140} /></div>
            </TarjetaVital>
          </Muestra>
          <Muestra titulo="Empty, without category" ancho={300}>
            <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={<div className="mt-4">{medidorDe(TEMP, null, '°F')}</div>} pie="93 – 108 °F">
              <div className="mt-3 flex"><Campo campo={TEMP} inicial={null} /></div>
            </TarjetaVital>
          </Muestra>
        </Muestras>
      </Bloque>
      <Bloque titulo="Table value" nota="En Vital measures, fuera de lo normal suma el triángulo del color de su zona; sin dato, una raya.">
        <Muestras>
          <ConRotulo rotulo="Normal"><Valor v={72} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="Elevated"><Valor v={140} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="High"><Valor v={190} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="Empty"><Valor /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
  render: () => <SpecsMedidas nota="Medidas leídas de cada pieza ya dibujada. El medidor ocupa el ancho de la card hasta 236 px; la pista mide 12 y el arco del valor 6." piezas={[{
    nombre: 'Field',
    selector: 'div.flex.h-9',
    children: <Campo campo={TEMP} inicial={98.6} />
  }, {
    nombre: 'Step button',
    selector: 'button',
    children: <Campo campo={TEMP} inicial={98.6} />
  }, {
    nombre: 'Card',
    selector: 'section',
    children: <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={null} pie="93 – 108 °F" />
  }, {
    nombre: 'Range',
    selector: 'p',
    children: <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={null} pie="93 – 108 °F" />
  }, {
    nombre: 'Switch',
    selector: '[role=tablist]',
    children: <Tabs size="sm" aria-label="Weight unit" tabs={['lb', 'kg'] as const} value="lb" onChange={() => {}} className="w-fit" />
  }]} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Vital measures from the button',
  play: async c => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      name: /vital measures/i
    }));
    await esperar(/Taken at/)(c);
  }
}`,...X.parameters?.docs?.source}}}})))()}Q();export{V as BmiCalculated,B as Filled,W as Parts,z as Playground,Y as Specs,J as States,X as VitalMeasuresFromButton,U as VitalMeasuresOpen,H as WithValidationErrors,Z as __namedExportsOrder,I as default};