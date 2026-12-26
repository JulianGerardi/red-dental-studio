import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,c as r,h as i,l as a,m as o,n as s,o as c,p as l,r as u,s as d,t as f,u as p,v as m,x as h,y as g}from"./form-Di0dwUiQ.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{h(),_=t(),v={title:`Modules/Patients/Form layout`,parameters:{layout:`padded`},decorators:[e=>(0,_.jsx)(`div`,{className:`w-[360px]`,children:(0,_.jsx)(e,{})})]},y={render:()=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(u,{label:`Start date`}),(0,_.jsx)(a,{})]})},b={render:()=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,_.jsx)(d,{required:!0,children:`Required label`}),(0,_.jsx)(c,{children:`Help text under the field.`}),(0,_.jsx)(n,{children:`This field is required.`})]})},x={render:()=>(0,_.jsxs)(i,{title:`General`,children:[(0,_.jsx)(m,{label:`Name`,placeholder:`Name`}),(0,_.jsx)(m,{label:`Last name`,placeholder:`Last name`})]})},S={render:()=>(0,_.jsx)(r,{onCancel:()=>{},onSave:()=>{}})},C={name:`Footer · Save disabled with reason`,render:()=>(0,_.jsx)(r,{onCancel:()=>{},onSave:()=>{},cancelLabel:`Back`,saveMotivo:`You do not have permission to update this referral.`}),play:async({canvasElement:e})=>{e.querySelector(`span[tabindex="0"]`)?.focus()}},w={name:`Footer · Read only`,render:()=>(0,_.jsx)(r,{onCancel:()=>{},cancelLabel:`Back`})},T={parameters:{layout:`fullscreen`,docs:{story:{inline:!1,iframeHeight:620}}},render:()=>(0,_.jsx)(p,{title:`New allergy`,onClose:()=>{},footer:(0,_.jsx)(r,{onCancel:()=>{},onSave:()=>{}}),children:(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(o,{label:`Allergy`,options:[`Penicillin`,`Latex`]}),(0,_.jsx)(m,{label:`Reaction`,placeholder:`Describe the reaction`})]})})},E={render:()=>(0,_.jsx)(s,{value:`(+1) United States`,onChange:()=>{}})},D={render:()=>(0,_.jsx)(f,{title:`Contact information`,required:!0,summary:`+1 (324) 359-6750`,children:(0,_.jsx)(m,{label:`Area code`,value:`324`})})},O={render:()=>(0,_.jsx)(f,{title:`Contact information`,required:!0,summary:`Not loaded yet`,defaultOpen:!0,children:(0,_.jsx)(m,{label:`Area code`,placeholder:`555`})})},k={render:()=>(0,_.jsx)(f,{title:`Contact information`,required:!0,summary:`Complete the phone number.`,error:!0,children:(0,_.jsx)(m,{label:`Area code`,placeholder:`555`,error:`Complete the phone number.`})})},A={render:()=>(0,_.jsx)(l,{nombre:`Jessica Miller`,subtitulo:`Contact`,chips:g(`05/14/1982`,`jessica.miller@gmail.com`)})},j={render:()=>(0,_.jsx)(o,{label:`Carrier name`,value:`zzz`,options:[`Aetna`,`Cigna`],emptyText:`Carrier not found.`,onChange:()=>{}})},M=[`CalendarDateAndLinkPerson`,`LabelAndError`,`Section`,`Footer`,`FooterSaveWithReason`,`FooterReadOnly`,`Modal`,`CountryCode`,`CollapsibleClosed`,`CollapsibleOpen`,`CollapsibleWithError`,`PersonRow`,`SearchEmpty`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      <DateField label="Start date" />
      <LinkPersonCheckbox />
    </div>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-1">
      <FieldLabel required>Required label</FieldLabel>
      <FieldHint>Help text under the field.</FieldHint>
      <FieldError>This field is required.</FieldError>
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <SectionCard title="General">
      <TextField label="Name" placeholder="Name" />
      <TextField label="Last name" placeholder="Last name" />
    </SectionCard>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <FormFooter onCancel={() => {}} onSave={() => {}} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Footer · Save disabled with reason',
  render: () => <FormFooter onCancel={() => {}} onSave={() => {}} cancelLabel="Back" saveMotivo="You do not have permission to update this referral." />,
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLElement>('span[tabindex="0"]')?.focus();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Footer · Read only',
  render: () => <FormFooter onCancel={() => {}} cancelLabel="Back" />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: {
        inline: false,
        iframeHeight: 620
      }
    }
  },
  render: () => <ModalShell title="New allergy" onClose={() => {}} footer={<FormFooter onCancel={() => {}} onSave={() => {}} />}>
      <div className="flex flex-col gap-4">
        <SearchField label="Allergy" options={['Penicillin', 'Latex']} />
        <TextField label="Reaction" placeholder="Describe the reaction" />
      </div>
    </ModalShell>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <CountryCodeField value="(+1) United States" onChange={() => {}} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <CollapsibleFields title="Contact information" required summary="+1 (324) 359-6750"><TextField label="Area code" value="324" /></CollapsibleFields>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <CollapsibleFields title="Contact information" required summary="Not loaded yet" defaultOpen><TextField label="Area code" placeholder="555" /></CollapsibleFields>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <CollapsibleFields title="Contact information" required summary="Complete the phone number." error><TextField label="Area code" placeholder="555" error="Complete the phone number." /></CollapsibleFields>
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <PersonaFila nombre="Jessica Miller" subtitulo="Contact" chips={chipsPersona('05/14/1982', 'jessica.miller@gmail.com')} />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <SearchField label="Carrier name" value="zzz" options={['Aetna', 'Cigna']} emptyText="Carrier not found." onChange={() => {}} />
}`,...j.parameters?.docs?.source}}}})))()}N();export{y as CalendarDateAndLinkPerson,D as CollapsibleClosed,O as CollapsibleOpen,k as CollapsibleWithError,E as CountryCode,S as Footer,w as FooterReadOnly,C as FooterSaveWithReason,b as LabelAndError,T as Modal,A as PersonRow,j as SearchEmpty,x as Section,M as __namedExportsOrder,v as default};