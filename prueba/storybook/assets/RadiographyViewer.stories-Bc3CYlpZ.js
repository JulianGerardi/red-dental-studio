import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,d as i,f as a,l as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./RadiographyPanel-CxUuS0rr.js";import{a as p,o as m}from"./encuentro-SjC5ZTIC.js";import{o as h,v as g}from"./clinical-mode-Dhvhk1Bp.js";import{a as _,d as v,f as y,i as b,l as x,r as S,s as C,t as w,u as T}from"./kit-BQI-nggt.js";import{a as E,n as D,t as O}from"./AreaRadiografia-DquGJUNJ.js";function k({estudio:e,encuentro:t}){m(t);let[n,r]=(0,j.useState)(h[e].id),a=h.find(e=>e.id===n)??h[0];return(0,M.jsx)(i,{estudios:h,estudio:a,onCambiarEstudio:r,onVolver:N,onAgregarImagenes:N,onBorrarPlaca:N,reviews:[],onReview:N})}function A({inicial:e}){let[t,n]=(0,j.useState)(e);return(0,M.jsx)(D,{value:t,onChange:n})}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{j=t(),g(),c(),l(),E(),p(),y(),M=n(),N=()=>{},P={title:`Modules/Clinical/Radiographic`,parameters:{layout:`padded`,docs:{story:{inline:!1,iframeHeight:860},jira:[`CON-1659`,`CON-1541`,`CON-1657`,`CON-1658`,`CON-2069`,`CON-2999`],decisionsFrom:[`components/clinical/RadiographyViewer.tsx`,`components/clinical/dental/AreaRadiografia.tsx`],description:{component:["El examen **Radiographic** de Clinical Mode, con la lógica de red.dev (#265 a #280): la grilla de estudios (`RadiographyPanel`), el **visor** de un estudio (`RadiographyViewer`) y el paso *Area* de New condition (`AreaRadiografia`). La subida tiene su página (*RadiographyUpload*).",``,"- **Visor:** estudios a la izquierda (`ListaEstudios`), la placa sobre fondo oscuro en el centro con sus miniaturas (`TiraPlacas`) y los findings a la derecha (`FilaHallazgo`). No va en drawer.",`- **Marcar tocando la placa:** el punto queda pendiente y abre New condition; cada finding se ve como un punto numerado del color de su estado, sincronizado con su fila (hover y elegido).`,`- **Sin encuentro en curso** no se marca ni se cambia nada; cada control apagado dice por qué en su tooltip. *Review exam* y sumar placas siguen.`,`- **Borrar una placa** (CON-1541): tacho al pasar el mouse por la miniatura; bloqueado si tiene findings; la última se lleva el estudio. Sin Undo.`,`- **Review exam y No findings** como el resto de los exámenes (ver *ExamPanelHeader*): uno por profesional por día; sin findings no se revisa.`,``,`**Probalo:** en *Playground* elegí el estudio y el estado del encuentro desde *Controls*; tocá la placa para marcar y pasá el mouse por los puntos.`].join(`
`)}}},args:{estudio:0,encuentro:`enCurso`},argTypes:{estudio:{control:{type:`inline-radio`,labels:{0:`05/14 · 3 images`,1:`03/30 · 1 image`,2:`12/05 · 4 images`}},options:[0,1,2],description:`El estudio abierto.`},encuentro:{control:`select`,options:[`sinEmpezar`,`enCurso`,`enPausa`,`completado`],description:`Sin encuentro en curso, el visor queda disabled (sólo mirar).`}}},F={controls:{disable:!0}},I={render:e=>(0,M.jsx)(k,{...e},`${e.estudio}-${e.encuentro}`)},L={parameters:F,render:()=>(0,M.jsx)(k,{estudio:0,encuentro:`sinEmpezar`})},R={parameters:F,render:()=>(0,M.jsx)(k,{estudio:1,encuentro:`enCurso`})},z=e=>e.endsWith(`p1`)?2:0,B={id:`F-14`,area:`Tooth 5`,condition:`impacted tooth`,descriptor:``,date:`05/14/2026`,status:`Active`,tooth:5,provider:`Elena Martinez`,surfaces:[`D`,`O`,`M`],notes:``,linked:[],diagnoses:[],examen:`Radiographic`,kind:`condition`,radiografia:{estudio:`rx1`,placa:`rx1-p1`,x:31,y:60}},V={id:B.id,n:1,x:31,y:60,finding:B},H={parameters:{...F,docs:{story:{inline:!0}}},render:()=>(0,M.jsxs)(b,{children:[(0,M.jsx)(T,{partes:[[`Exam card`,`Un estudio en la grilla: primera placa, fecha, cantidad de imágenes, quién colaboró, findings y Reviewed.`,`EstudioCard`],[`Exam list`,`Los estudios del paciente para pasar de uno a otro sin volver a la grilla; el abierto con TARJETA_SELECCIONADA.`,`ListaEstudios`],[`Stage`,`La placa sobre fondo oscuro, con los puntos; un clic marca (con encuentro).`,`EscenaPlaca`],[`Pin`,`Número del finding en el color de su estado; sin número, el pendiente recién marcado.`,`PinRx`],[`Thumbnails`,`Las placas del estudio; la abierta con borde azul, el globo con sus findings y el tacho al pasar el mouse. + suma placas.`,`TiraPlacas`],[`Finding row`,`El finding de la placa, con su número; hover y elegido se ven en el punto también.`,`FilaHallazgo · FindingCard`],[`Area step`,`New condition elige el área: Teeth con la arcada, u Other areas (Arch, Mouth, Quadrant, landmark).`,`AreaRadiografia`]]}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,M.jsx)(_,{titulo:`Exam card`,ancho:260,children:(0,M.jsx)(d,{estudio:h[0],hallazgos:4,revisado:!0,onAbrir:N})}),(0,M.jsx)(_,{titulo:`Exam list`,ancho:220,children:(0,M.jsx)(u,{estudios:h,actual:`rx1`,conteo:()=>2,onElegir:N})}),(0,M.jsx)(_,{titulo:`Pins`,nota:`Pendiente · finding · elegido.`,children:(0,M.jsxs)(`div`,{className:`flex gap-3`,children:[(0,M.jsx)(o,{punto:{id:`n`,n:0,x:0,y:0}}),(0,M.jsx)(o,{punto:V}),(0,M.jsx)(o,{punto:V,activo:!0})]})}),(0,M.jsx)(_,{titulo:`Plate`,nota:`Grande y miniatura.`,children:(0,M.jsxs)(`div`,{className:`flex gap-4`,children:[(0,M.jsx)(`div`,{className:`h-28 w-44`,children:(0,M.jsx)(f,{id:`rx1-p1`})}),(0,M.jsx)(`div`,{className:`h-16 w-[88px]`,children:(0,M.jsx)(f,{id:`rx1-p2`,chica:!0})})]})})]}),(0,M.jsx)(_,{titulo:`Thumbnails`,nota:`La primera con 2 findings.`,children:(0,M.jsx)(a,{estudio:h[2],actual:`rx3-p1`,conteo:z,onElegir:N,onAgregar:N,onBorrar:N})}),(0,M.jsx)(_,{titulo:`Stage`,ancho:640,children:(0,M.jsx)(r,{placa:`rx1-p1`,puntos:[V],activo:null,onActivo:N,onElegir:N,marcando:!1,onMarcar:N,enfoque:null})})]})},U={parameters:{...F,docs:{story:{inline:!0}}},render:()=>(0,M.jsxs)(b,{children:[(0,M.jsx)(w,{titulo:`Exam list`,children:(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,M.jsx)(_,{titulo:`Selected`,nota:`El estudio abierto: TARJETA_SELECCIONADA y la fecha en azul.`,ancho:220,children:(0,M.jsx)(u,{estudios:h.slice(0,1),actual:`rx1`,conteo:()=>4,onElegir:N})}),(0,M.jsx)(_,{titulo:`Hover`,ancho:220,children:(0,M.jsx)(S,{selector:`button`,estado:`hover`,children:(0,M.jsx)(u,{estudios:h.slice(1,2),actual:`rx1`,conteo:()=>0,onElegir:N})})}),(0,M.jsx)(_,{titulo:`Horizontal`,nota:`La franja de arriba del visor en pantallas angostas.`,ancho:420,children:(0,M.jsx)(u,{horizontal:!0,estudios:h,actual:`rx2`,conteo:()=>1,onElegir:N})})]})}),(0,M.jsx)(w,{titulo:`Thumbnails`,children:(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,M.jsx)(_,{titulo:`Hover: delete`,nota:`El tacho aparece al pasar el mouse (CON-1541).`,children:(0,M.jsx)(S,{selector:`.group`,estado:`hover`,children:(0,M.jsx)(a,{estudio:h[1],actual:`rx2-p1`,conteo:()=>0,onElegir:N,onAgregar:N,onBorrar:N})})}),(0,M.jsx)(_,{titulo:`Without delete`,nota:`Sin encuentro: no se borra.`,children:(0,M.jsx)(a,{estudio:h[1],actual:`rx2-p1`,conteo:()=>0,onElegir:N,onAgregar:N})})]})}),(0,M.jsx)(w,{titulo:`Finding row`,children:(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,M.jsx)(_,{titulo:`Default`,ancho:320,children:(0,M.jsx)(s,{punto:V,activo:!1,elegido:!1,accion:null,onActivo:N,onEnfocar:N,onElegir:N})}),(0,M.jsx)(_,{titulo:`Hover (its pin too)`,ancho:320,children:(0,M.jsx)(s,{punto:V,activo:!0,elegido:!1,accion:null,onActivo:N,onEnfocar:N,onElegir:N})}),(0,M.jsx)(_,{titulo:`Selected`,nota:`Con un clic acá o en el punto.`,ancho:320,children:(0,M.jsx)(s,{punto:V,activo:!1,elegido:!0,accion:null,onActivo:N,onEnfocar:N,onElegir:N})})]})}),(0,M.jsx)(w,{titulo:`Area step (New condition)`,children:(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,M.jsx)(_,{titulo:`Teeth`,nota:`La arcada de Lab order; Permanent / Primary.`,ancho:420,children:(0,M.jsx)(A,{inicial:{...O,dientes:[`14`,`15`]}})}),(0,M.jsx)(_,{titulo:`Other areas`,nota:`Una opción a la vez.`,ancho:420,children:(0,M.jsx)(A,{inicial:{...O,modo:`Other areas`,tipo:`Quadrant`,valor:`Upper right`}})})]})})]})},W={parameters:{...F,docs:{story:{inline:!0}}},render:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(C,{piezas:[{nombre:`Exam card`,selector:`button`,children:(0,M.jsx)(`div`,{className:`w-[260px]`,children:(0,M.jsx)(d,{estudio:h[0],hallazgos:4,revisado:!1,onAbrir:N})})},{nombre:`Exam list item`,selector:`button`,children:(0,M.jsx)(u,{estudios:h.slice(0,1),actual:`rx1`,conteo:()=>4,onElegir:N})},{nombre:`Thumbnail`,selector:`[role=option]`,children:(0,M.jsx)(a,{estudio:h[1],actual:`rx2-p1`,conteo:()=>0,onElegir:N,onAgregar:N})},{nombre:`Pin`,selector:`span, div`,children:(0,M.jsx)(o,{punto:V})}]}),(0,M.jsx)(b,{children:(0,M.jsx)(w,{titulo:`Colors`,children:(0,M.jsxs)(x,{encabezado:[`Part`,`Token`],minimo:420,children:[(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Open thumbnail · findings count`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(v,{nombre:`dash-blue`})})]}),(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Thumbnail hover`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(v,{nombre:`line-strong`})})]}),(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Exam list hover`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(v,{nombre:`surface-muted`})})]}),(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{className:`font-semibold`,children:`Reviewed`}),(0,M.jsx)(`td`,{children:(0,M.jsx)(v,{nombre:`dash-ok-fg`})})]})]})})})]})},G=[`Playground`,`DisabledWithoutEncounter`,`EmptyImage`,`Parts`,`States`,`Specs`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:"{\n  render: a => <Visor key={`${a.estudio}-${a.encuentro}`} {...a} />\n}",...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Visor estudio={0} encuentro="sinEmpezar" />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: sinControles,
  render: () => <Visor estudio={1} encuentro="enCurso" />
}`,...R.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...sinControles,
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <TablaPartes partes={[['Exam card', 'Un estudio en la grilla: primera placa, fecha, cantidad de imágenes, quién colaboró, findings y Reviewed.', 'EstudioCard'], ['Exam list', 'Los estudios del paciente para pasar de uno a otro sin volver a la grilla; el abierto con TARJETA_SELECCIONADA.', 'ListaEstudios'], ['Stage', 'La placa sobre fondo oscuro, con los puntos; un clic marca (con encuentro).', 'EscenaPlaca'], ['Pin', 'Número del finding en el color de su estado; sin número, el pendiente recién marcado.', 'PinRx'], ['Thumbnails', 'Las placas del estudio; la abierta con borde azul, el globo con sus findings y el tacho al pasar el mouse. + suma placas.', 'TiraPlacas'], ['Finding row', 'El finding de la placa, con su número; hover y elegido se ven en el punto también.', 'FilaHallazgo · FindingCard'], ['Area step', 'New condition elige el área: Teeth con la arcada, u Other areas (Arch, Mouth, Quadrant, landmark).', 'AreaRadiografia']]} />
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Exam card" ancho={260}><EstudioCard estudio={ESTUDIOS_RX[0]!} hallazgos={4} revisado onAbrir={nada} /></Muestra>
        <Muestra titulo="Exam list" ancho={220}><ListaEstudios estudios={ESTUDIOS_RX} actual="rx1" conteo={() => 2} onElegir={nada} /></Muestra>
        <Muestra titulo="Pins" nota="Pendiente · finding · elegido."><div className="flex gap-3"><PinRx punto={{
            id: 'n',
            n: 0,
            x: 0,
            y: 0
          }} /><PinRx punto={punto} /><PinRx punto={punto} activo /></div></Muestra>
        <Muestra titulo="Plate" nota="Grande y miniatura."><div className="flex gap-4"><div className="h-28 w-44"><Placa id="rx1-p1" /></div><div className="h-16 w-[88px]"><Placa id="rx1-p2" chica /></div></div></Muestra>
      </div>
      <Muestra titulo="Thumbnails" nota="La primera con 2 findings."><TiraPlacas estudio={ESTUDIOS_RX[2]!} actual="rx3-p1" conteo={conteo} onElegir={nada} onAgregar={nada} onBorrar={nada} /></Muestra>
      <Muestra titulo="Stage" ancho={640}>
        <EscenaPlaca placa="rx1-p1" puntos={[punto]} activo={null} onActivo={nada} onElegir={nada} marcando={false} onMarcar={nada} enfoque={null} />
      </Muestra>
    </Lienzo>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...sinControles,
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <Lienzo>
      <Bloque titulo="Exam list">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Selected" nota="El estudio abierto: TARJETA_SELECCIONADA y la fecha en azul." ancho={220}><ListaEstudios estudios={ESTUDIOS_RX.slice(0, 1)} actual="rx1" conteo={() => 4} onElegir={nada} /></Muestra>
          <Muestra titulo="Hover" ancho={220}><Forzar selector="button" estado="hover"><ListaEstudios estudios={ESTUDIOS_RX.slice(1, 2)} actual="rx1" conteo={() => 0} onElegir={nada} /></Forzar></Muestra>
          <Muestra titulo="Horizontal" nota="La franja de arriba del visor en pantallas angostas." ancho={420}><ListaEstudios horizontal estudios={ESTUDIOS_RX} actual="rx2" conteo={() => 1} onElegir={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Thumbnails">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Hover: delete" nota="El tacho aparece al pasar el mouse (CON-1541)."><Forzar selector=".group" estado="hover"><TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} onBorrar={nada} /></Forzar></Muestra>
          <Muestra titulo="Without delete" nota="Sin encuentro: no se borra."><TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Finding row">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Default" ancho={320}><FilaHallazgo punto={punto} activo={false} elegido={false} accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
          <Muestra titulo="Hover (its pin too)" ancho={320}><FilaHallazgo punto={punto} activo elegido={false} accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
          <Muestra titulo="Selected" nota="Con un clic acá o en el punto." ancho={320}><FilaHallazgo punto={punto} activo={false} elegido accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Area step (New condition)">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Teeth" nota="La arcada de Lab order; Permanent / Primary." ancho={420}><Area inicial={{
            ...AREA_RX_VACIA,
            dientes: ['14', '15']
          }} /></Muestra>
          <Muestra titulo="Other areas" nota="Una opción a la vez." ancho={420}><Area inicial={{
            ...AREA_RX_VACIA,
            modo: 'Other areas',
            tipo: 'Quadrant',
            valor: 'Upper right'
          }} /></Muestra>
        </div>
      </Bloque>
    </Lienzo>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...sinControles,
    docs: {
      story: {
        inline: true
      }
    }
  },
  render: () => <>
      <SpecsMedidas piezas={[{
      nombre: 'Exam card',
      selector: 'button',
      children: <div className="w-[260px]"><EstudioCard estudio={ESTUDIOS_RX[0]!} hallazgos={4} revisado={false} onAbrir={nada} /></div>
    }, {
      nombre: 'Exam list item',
      selector: 'button',
      children: <ListaEstudios estudios={ESTUDIOS_RX.slice(0, 1)} actual="rx1" conteo={() => 4} onElegir={nada} />
    }, {
      nombre: 'Thumbnail',
      selector: '[role=option]',
      children: <TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} />
    }, {
      nombre: 'Pin',
      selector: 'span, div',
      children: <PinRx punto={punto} />
    }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Open thumbnail · findings count</td><td><Token nombre="dash-blue" /></td></tr>
            <tr><td className="font-semibold">Thumbnail hover</td><td><Token nombre="line-strong" /></td></tr>
            <tr><td className="font-semibold">Exam list hover</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Reviewed</td><td><Token nombre="dash-ok-fg" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
}`,...W.parameters?.docs?.source}}}})))()}K();export{L as DisabledWithoutEncounter,R as EmptyImage,H as Parts,I as Playground,W as Specs,U as States,G as __namedExportsOrder,P as default};