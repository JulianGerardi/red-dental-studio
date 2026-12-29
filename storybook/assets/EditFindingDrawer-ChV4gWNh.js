import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-BZJXY1be.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{a as r,c as i,d as a,i as o,l as s,n as c,o as l,r as u,s as d,u as f}from"./DatosHallazgo-2_CgSAgv.js";import{n as p,t as m}from"./EditProcedureDrawer-rt-XITTJ.js";import{i as h,r as g}from"./pill-CJNWWgOs.js";import{n as _,r as v}from"./tabs-HOkQ1aQ0.js";import{a as y,n as b,t as x}from"./drawer-Q6NxEZvl.js";import{_ as S,x as C}from"./form-Dn0Lz_sR.js";import{_ as w,h as T}from"./data-COzhjw3e.js";import{n as E,r as D,t as O}from"./DescriptorFields-BzkRm5am.js";import{n as k,t as A}from"./EditConditionDrawer-DZ0xs0uJ.js";function j({finding:e,findings:t=[],onClose:n,onSave:r,estado:i,bloqueoEstimado:a}){let o=e?.kind===`condition`,s=e?.tooth!=null,c={onClose:n,onSave:r};return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(m,{finding:e&&!o?e:null,findings:t,estado:i,bloqueoEstimado:a,...c}),(0,P.jsx)(A,{finding:e&&o&&s?e:null,...c}),(0,P.jsx)(M,{finding:e&&o&&!s?e:null,...c})]})}function M({finding:e,onClose:t,onSave:n}){let[f,p]=(0,N.useState)(`General information`),[m,h]=(0,N.useState)({}),[v,y]=(0,N.useState)(``);(0,N.useEffect)(()=>{e&&(p(`General information`),h(e.descriptors??{}),y(e.notes))},[e]);function C(){n({descriptors:m,descriptor:D(m),notes:v}),t()}let w=e&&T(e),E=!I.includes(e?.examen??``);return(0,P.jsxs)(x,{open:!!e,onClose:t,title:`Edit finding`,footer:(0,P.jsx)(b,{onCancel:t,onSave:C}),tabs:E?(0,P.jsx)(_,{tabs:F,value:f,onChange:p,fullWidth:!0,size:`sm`,"aria-label":`Edit finding sections`}):void 0,children:[e&&f===`General information`&&(0,P.jsxs)(`div`,{className:`flex flex-col gap-5`,children:[(0,P.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,P.jsx)(o,{nombre:a(e.condition),estado:e.status,tono:i[e.status]}),(0,P.jsx)(u,{icono:(0,P.jsx)(l,{}),rotulo:`Creation date`,children:s(e.date)}),(0,P.jsx)(u,{icono:(0,P.jsx)(r,{}),rotulo:`Exams`,children:(0,P.jsx)(g,{tone:`success`,size:`sm`,children:e.examen??`Dental assessment`})}),(0,P.jsx)(u,{icono:(0,P.jsx)(d,{}),rotulo:`Provider`,children:e.provider}),w&&(0,P.jsx)(c,{area:w})]}),(0,P.jsx)(S,{label:`Notes`,placeholder:`Document questions, answers, clarifications, or additional notes`,value:v,onChange:y})]}),e&&f===`Descriptors`&&(0,P.jsxs)(`section`,{className:`flex flex-col gap-3.5`,children:[(0,P.jsx)(`p`,{className:`text-xs font-medium text-ink`,children:`Selected descriptors`}),(0,P.jsx)(O,{value:m,onChange:h})]})]})}var N,P,F,I;function L(){return(L=e((()=>{N=t(),y(),v(),h(),C(),E(),k(),p(),f(),w(),P=n(),F=[`General information`,`Descriptors`],I=[`Physical`,`ROS`],j.__docgenInfo={description:``,methods:[],displayName:`EditFindingDrawer`,props:{finding:{required:!0,tsType:{name:`union`,raw:`Finding | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`area`,value:{name:`string`,required:!0}},{key:`condition`,value:{name:`string`,required:!0}},{key:`descriptor`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
| 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Monitoring'`},{name:`literal`,value:`'In treatment'`},{name:`literal`,value:`'Treated'`},{name:`literal`,value:`'Externally treated'`},{name:`literal`,value:`'No treatment needed'`},{name:`literal`,value:`'Patient declined'`},{name:`literal`,value:`'Clinic declined'`},{name:`literal`,value:`'Discarded'`},{name:`literal`,value:`'Referred'`}],required:!0}},{key:`tooth`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`surfaces`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`notes`,value:{name:`string`,required:!0}},{key:`linked`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Ids de los hallazgos del chart que este procedimiento resuelve.`},{key:`diagnoses`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`examen`,value:{name:`string`,required:!1},description:`El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…).`},{key:`problema`,value:{name:`string`,required:!1},description:`La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones.`},{key:`kind`,value:{name:`union`,raw:`'procedure' | 'condition'`,elements:[{name:`literal`,value:`'procedure'`},{name:`literal`,value:`'condition'`}],required:!1},description:`De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores.`},{key:`descriptors`,value:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`,required:!1},description:"La guía visual de descriptores: una opción por fila, por id de fila. `descriptor` sigue siendo el texto que se ve\n     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados."},{key:`fee`,value:{name:`number`,required:!1},description:`Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe.`},{key:`treatmentArea`,value:{name:`union`,raw:`AreaTratamiento | null`,elements:[{name:`signature`,type:`object`,raw:`{ tipo: TipoArea; valor: string }`,signature:{properties:[{key:`tipo`,value:{name:`union`,raw:`'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'`,elements:[{name:`literal`,value:`'Tooth'`},{name:`literal`,value:`'Range'`},{name:`literal`,value:`'Quadrant'`},{name:`literal`,value:`'Arch'`},{name:`literal`,value:`'Mouth'`},{name:`literal`,value:`'Intraoral'`},{name:`literal`,value:`'Extraoral'`}],required:!0}},{key:`valor`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!1},description:"El área de tratamiento con que se guardó: tipo y valor (CON-3700, `findings.specs`). null: sin área. Si falta, la\n     deduce `areaDeTratamiento`."},{key:`estimado`,value:{name:`EstimadoProcedimiento`,required:!1},description:`El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo.`},{key:`radiografia`,value:{name:`signature`,type:`object`,raw:`{ estudio: string; placa: string; x: number; y: number }`,signature:{properties:[{key:`estudio`,value:{name:`string`,required:!0}},{key:`placa`,value:{name:`string`,required:!0}},{key:`x`,value:{name:`number`,required:!0}},{key:`y`,value:{name:`number`,required:!0}}]},required:!1},description:`Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen.`},{key:`estudioRx`,value:{name:`string`,required:!1},description:`Radiographic: un finding del estudio entero, sin punto (No Findings).`}]}},{name:`null`}]},description:``},findings:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`area`,value:{name:`string`,required:!0}},{key:`condition`,value:{name:`string`,required:!0}},{key:`descriptor`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
| 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Monitoring'`},{name:`literal`,value:`'In treatment'`},{name:`literal`,value:`'Treated'`},{name:`literal`,value:`'Externally treated'`},{name:`literal`,value:`'No treatment needed'`},{name:`literal`,value:`'Patient declined'`},{name:`literal`,value:`'Clinic declined'`},{name:`literal`,value:`'Discarded'`},{name:`literal`,value:`'Referred'`}],required:!0}},{key:`tooth`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`surfaces`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`notes`,value:{name:`string`,required:!0}},{key:`linked`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Ids de los hallazgos del chart que este procedimiento resuelve.`},{key:`diagnoses`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`examen`,value:{name:`string`,required:!1},description:`El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…).`},{key:`problema`,value:{name:`string`,required:!1},description:`La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones.`},{key:`kind`,value:{name:`union`,raw:`'procedure' | 'condition'`,elements:[{name:`literal`,value:`'procedure'`},{name:`literal`,value:`'condition'`}],required:!1},description:`De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores.`},{key:`descriptors`,value:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`,required:!1},description:"La guía visual de descriptores: una opción por fila, por id de fila. `descriptor` sigue siendo el texto que se ve\n     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados."},{key:`fee`,value:{name:`number`,required:!1},description:`Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe.`},{key:`treatmentArea`,value:{name:`union`,raw:`AreaTratamiento | null`,elements:[{name:`signature`,type:`object`,raw:`{ tipo: TipoArea; valor: string }`,signature:{properties:[{key:`tipo`,value:{name:`union`,raw:`'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'`,elements:[{name:`literal`,value:`'Tooth'`},{name:`literal`,value:`'Range'`},{name:`literal`,value:`'Quadrant'`},{name:`literal`,value:`'Arch'`},{name:`literal`,value:`'Mouth'`},{name:`literal`,value:`'Intraoral'`},{name:`literal`,value:`'Extraoral'`}],required:!0}},{key:`valor`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!1},description:"El área de tratamiento con que se guardó: tipo y valor (CON-3700, `findings.specs`). null: sin área. Si falta, la\n     deduce `areaDeTratamiento`."},{key:`estimado`,value:{name:`EstimadoProcedimiento`,required:!1},description:`El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo.`},{key:`radiografia`,value:{name:`signature`,type:`object`,raw:`{ estudio: string; placa: string; x: number; y: number }`,signature:{properties:[{key:`estudio`,value:{name:`string`,required:!0}},{key:`placa`,value:{name:`string`,required:!0}},{key:`x`,value:{name:`number`,required:!0}},{key:`y`,value:{name:`number`,required:!0}}]},required:!1},description:`Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen.`},{key:`estudioRx`,value:{name:`string`,required:!1},description:`Radiographic: un finding del estudio entero, sin punto (No Findings).`}]}}],raw:`Finding[]`},description:`Todos los findings del examen: Edit Procedure los ofrece para vincular.`,defaultValue:{value:`[]`,computed:!1}},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(patch: Partial<Finding>) => void`,signature:{arguments:[{type:{name:`Partial`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`area`,value:{name:`string`,required:!0}},{key:`condition`,value:{name:`string`,required:!0}},{key:`descriptor`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
| 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Monitoring'`},{name:`literal`,value:`'In treatment'`},{name:`literal`,value:`'Treated'`},{name:`literal`,value:`'Externally treated'`},{name:`literal`,value:`'No treatment needed'`},{name:`literal`,value:`'Patient declined'`},{name:`literal`,value:`'Clinic declined'`},{name:`literal`,value:`'Discarded'`},{name:`literal`,value:`'Referred'`}],required:!0}},{key:`tooth`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`surfaces`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`notes`,value:{name:`string`,required:!0}},{key:`linked`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Ids de los hallazgos del chart que este procedimiento resuelve.`},{key:`diagnoses`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`examen`,value:{name:`string`,required:!1},description:`El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…).`},{key:`problema`,value:{name:`string`,required:!1},description:`La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones.`},{key:`kind`,value:{name:`union`,raw:`'procedure' | 'condition'`,elements:[{name:`literal`,value:`'procedure'`},{name:`literal`,value:`'condition'`}],required:!1},description:`De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores.`},{key:`descriptors`,value:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`,required:!1},description:"La guía visual de descriptores: una opción por fila, por id de fila. `descriptor` sigue siendo el texto que se ve\n     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados."},{key:`fee`,value:{name:`number`,required:!1},description:`Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe.`},{key:`treatmentArea`,value:{name:`union`,raw:`AreaTratamiento | null`,elements:[{name:`signature`,type:`object`,raw:`{ tipo: TipoArea; valor: string }`,signature:{properties:[{key:`tipo`,value:{name:`union`,raw:`'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'`,elements:[{name:`literal`,value:`'Tooth'`},{name:`literal`,value:`'Range'`},{name:`literal`,value:`'Quadrant'`},{name:`literal`,value:`'Arch'`},{name:`literal`,value:`'Mouth'`},{name:`literal`,value:`'Intraoral'`},{name:`literal`,value:`'Extraoral'`}],required:!0}},{key:`valor`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!1},description:"El área de tratamiento con que se guardó: tipo y valor (CON-3700, `findings.specs`). null: sin área. Si falta, la\n     deduce `areaDeTratamiento`."},{key:`estimado`,value:{name:`EstimadoProcedimiento`,required:!1},description:`El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo.`},{key:`radiografia`,value:{name:`signature`,type:`object`,raw:`{ estudio: string; placa: string; x: number; y: number }`,signature:{properties:[{key:`estudio`,value:{name:`string`,required:!0}},{key:`placa`,value:{name:`string`,required:!0}},{key:`x`,value:{name:`number`,required:!0}},{key:`y`,value:{name:`number`,required:!0}}]},required:!1},description:`Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen.`},{key:`estudioRx`,value:{name:`string`,required:!1},description:`Radiographic: un finding del estudio entero, sin punto (No Findings).`}]}}],raw:`Partial<Finding>`},name:`patch`}],return:{name:`void`}}},description:``}}},M.__docgenInfo={description:``,methods:[],displayName:`EditFindingView`,props:{finding:{required:!0,tsType:{name:`union`,raw:`Finding | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`area`,value:{name:`string`,required:!0}},{key:`condition`,value:{name:`string`,required:!0}},{key:`descriptor`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
| 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Monitoring'`},{name:`literal`,value:`'In treatment'`},{name:`literal`,value:`'Treated'`},{name:`literal`,value:`'Externally treated'`},{name:`literal`,value:`'No treatment needed'`},{name:`literal`,value:`'Patient declined'`},{name:`literal`,value:`'Clinic declined'`},{name:`literal`,value:`'Discarded'`},{name:`literal`,value:`'Referred'`}],required:!0}},{key:`tooth`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`surfaces`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`notes`,value:{name:`string`,required:!0}},{key:`linked`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Ids de los hallazgos del chart que este procedimiento resuelve.`},{key:`diagnoses`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`examen`,value:{name:`string`,required:!1},description:`El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…).`},{key:`problema`,value:{name:`string`,required:!1},description:`La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones.`},{key:`kind`,value:{name:`union`,raw:`'procedure' | 'condition'`,elements:[{name:`literal`,value:`'procedure'`},{name:`literal`,value:`'condition'`}],required:!1},description:`De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores.`},{key:`descriptors`,value:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`,required:!1},description:"La guía visual de descriptores: una opción por fila, por id de fila. `descriptor` sigue siendo el texto que se ve\n     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados."},{key:`fee`,value:{name:`number`,required:!1},description:`Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe.`},{key:`treatmentArea`,value:{name:`union`,raw:`AreaTratamiento | null`,elements:[{name:`signature`,type:`object`,raw:`{ tipo: TipoArea; valor: string }`,signature:{properties:[{key:`tipo`,value:{name:`union`,raw:`'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'`,elements:[{name:`literal`,value:`'Tooth'`},{name:`literal`,value:`'Range'`},{name:`literal`,value:`'Quadrant'`},{name:`literal`,value:`'Arch'`},{name:`literal`,value:`'Mouth'`},{name:`literal`,value:`'Intraoral'`},{name:`literal`,value:`'Extraoral'`}],required:!0}},{key:`valor`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!1},description:"El área de tratamiento con que se guardó: tipo y valor (CON-3700, `findings.specs`). null: sin área. Si falta, la\n     deduce `areaDeTratamiento`."},{key:`estimado`,value:{name:`EstimadoProcedimiento`,required:!1},description:`El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo.`},{key:`radiografia`,value:{name:`signature`,type:`object`,raw:`{ estudio: string; placa: string; x: number; y: number }`,signature:{properties:[{key:`estudio`,value:{name:`string`,required:!0}},{key:`placa`,value:{name:`string`,required:!0}},{key:`x`,value:{name:`number`,required:!0}},{key:`y`,value:{name:`number`,required:!0}}]},required:!1},description:`Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen.`},{key:`estudioRx`,value:{name:`string`,required:!1},description:`Radiographic: un finding del estudio entero, sin punto (No Findings).`}]}},{name:`null`}]},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onSave:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(patch: Partial<Finding>) => void`,signature:{arguments:[{type:{name:`Partial`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`area`,value:{name:`string`,required:!0}},{key:`condition`,value:{name:`string`,required:!0}},{key:`descriptor`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
| 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'`,elements:[{name:`literal`,value:`'Active'`},{name:`literal`,value:`'Monitoring'`},{name:`literal`,value:`'In treatment'`},{name:`literal`,value:`'Treated'`},{name:`literal`,value:`'Externally treated'`},{name:`literal`,value:`'No treatment needed'`},{name:`literal`,value:`'Patient declined'`},{name:`literal`,value:`'Clinic declined'`},{name:`literal`,value:`'Discarded'`},{name:`literal`,value:`'Referred'`}],required:!0}},{key:`tooth`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!0}},{key:`provider`,value:{name:`string`,required:!0}},{key:`surfaces`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`notes`,value:{name:`string`,required:!0}},{key:`linked`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Ids de los hallazgos del chart que este procedimiento resuelve.`},{key:`diagnoses`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`examen`,value:{name:`string`,required:!1},description:`El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…).`},{key:`problema`,value:{name:`string`,required:!1},description:`La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones.`},{key:`kind`,value:{name:`union`,raw:`'procedure' | 'condition'`,elements:[{name:`literal`,value:`'procedure'`},{name:`literal`,value:`'condition'`}],required:!1},description:`De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores.`},{key:`descriptors`,value:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`,required:!1},description:"La guía visual de descriptores: una opción por fila, por id de fila. `descriptor` sigue siendo el texto que se ve\n     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados."},{key:`fee`,value:{name:`number`,required:!1},description:`Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe.`},{key:`treatmentArea`,value:{name:`union`,raw:`AreaTratamiento | null`,elements:[{name:`signature`,type:`object`,raw:`{ tipo: TipoArea; valor: string }`,signature:{properties:[{key:`tipo`,value:{name:`union`,raw:`'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'`,elements:[{name:`literal`,value:`'Tooth'`},{name:`literal`,value:`'Range'`},{name:`literal`,value:`'Quadrant'`},{name:`literal`,value:`'Arch'`},{name:`literal`,value:`'Mouth'`},{name:`literal`,value:`'Intraoral'`},{name:`literal`,value:`'Extraoral'`}],required:!0}},{key:`valor`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!1},description:"El área de tratamiento con que se guardó: tipo y valor (CON-3700, `findings.specs`). null: sin área. Si falta, la\n     deduce `areaDeTratamiento`."},{key:`estimado`,value:{name:`EstimadoProcedimiento`,required:!1},description:`El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo.`},{key:`radiografia`,value:{name:`signature`,type:`object`,raw:`{ estudio: string; placa: string; x: number; y: number }`,signature:{properties:[{key:`estudio`,value:{name:`string`,required:!0}},{key:`placa`,value:{name:`string`,required:!0}},{key:`x`,value:{name:`number`,required:!0}},{key:`y`,value:{name:`number`,required:!0}}]},required:!1},description:`Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen.`},{key:`estudioRx`,value:{name:`string`,required:!1},description:`Radiographic: un finding del estudio entero, sin punto (No Findings).`}]}}],raw:`Partial<Finding>`},name:`patch`}],return:{name:`void`}}},description:``}}}})))()}export{M as n,L as r,j as t};