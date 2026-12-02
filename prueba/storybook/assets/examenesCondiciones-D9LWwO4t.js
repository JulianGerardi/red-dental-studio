import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Las categorías y condiciones de ROS y Physical, tal cual red.dev (design-reference/red-dev/clinical-ros-physical-treatment). */

export type ExamenCondiciones = 'ROS' | 'Physical'
export type CategoriaExamen = { nombre: string; condiciones: string[] }

export const CATEGORIAS_EXAMEN: Record<ExamenCondiciones, CategoriaExamen[]> = {
  ROS: [
    { nombre: 'General', condiciones: ['Abnormal weight gain', 'Abnormal weight loss'] },
    { nombre: 'H.E.E.N.T', condiciones: ['Diplopia', 'Headache'] },
    { nombre: 'Cardiovascular', condiciones: ['Chest pain', 'Palpitations'] },
    { nombre: 'Respiratory', condiciones: ['Hemoptysis', 'Productive cough'] },
    { nombre: 'Gastrointestinal', condiciones: ['Nausea'] },
    { nombre: 'Genitourinary/Renal', condiciones: ['Polyuria', 'Urinary incontinence'] },
    { nombre: 'Musculoskeletal', condiciones: ['Arthritis', 'Joint swelling', 'Muscle pain', 'Muscle weakness'] },
    { nombre: 'Skin/Integumentary', condiciones: ['Pain of skin', 'Xeroderma'] },
    { nombre: 'Neurological', condiciones: ['Amnesia', 'Paresthesia', 'Seizure', 'Tremor'] },
    { nombre: 'Psychiatric', condiciones: ['Hallucinations', 'Paranoid disorder', 'Psychotic disorder', 'Suicidal thoughts'] },
    { nombre: 'Endocrine', condiciones: ['Disorder of thyroid gland', 'Hyperglycemia'] },
    { nombre: 'Hematologic', condiciones: ['Blood coagulation disorder', 'Easy bruising'] },
  ],
  Physical: [
    { nombre: 'General Appearance', condiciones: ['Generally unwell', 'Obese'] },
    { nombre: 'H.E.E.N.T', condiciones: ['Headache', 'Ptosis of eyelid'] },
    { nombre: 'Neck', condiciones: ['Tenderness of neck', 'Trachea displaced'] },
    { nombre: 'Cardiovascular', condiciones: ['Bradycardia', 'Irregular heart rate'] },
    { nombre: 'Chest and Lungs', condiciones: ['Chest dull to percussion', 'Shallow breathing'] },
    { nombre: 'Abdomen', condiciones: ['Abdominal lump', 'Abdominal tenderness'] },
    { nombre: 'Musculoskeletal', condiciones: ['Joint swelling', 'Muscle weakness'] },
    { nombre: 'Neurological', condiciones: ['Paresthesia', 'Seizure'] },
    { nombre: 'Skin', condiciones: ['Eruption of skin'] },
    { nombre: 'Psychiatric', condiciones: ['Hallucinations', 'Suicidal thoughts'] },
  ],
}

/** Máximo de la descripción de cada condición (CON-1404). */
export const MAX_DESCRIPCION = 300
`})))()}export{n,i as r,r as t};