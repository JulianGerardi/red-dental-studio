import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./preload-helper-wdlQj8DP.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{at as i,ot as a,st as o}from"./iframe-e4BCTeHp.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{o(),s=r(),t(),c={title:`Modules/Layout/LocationSelector`,component:a,decorators:[e=>(0,s.jsx)(`div`,{className:`h-[420px] w-[340px]`,children:(0,s.jsx)(e,{})})]},l={},u={play:async e=>{let{userEvent:t,within:r}=await n(async()=>{let{userEvent:e,within:t}=await import(__STORYBOOK_MODULE_TEST__);return{userEvent:e,within:t}},[],import.meta.url);await t.click(await r(e.canvasElement).findByRole(`button`,{expanded:!1}))}},d={args:{locations:[i[0]]}},f=[`Default`,`Open`,`SingleLocation`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async c => {
    const {
      userEvent,
      within
    } = await import('storybook/test');
    await userEvent.click(await within(c.canvasElement).findByRole('button', {
      expanded: false
    }));
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    locations: [LOCATIONS[0]!]
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Default,u as Open,d as SingleLocation,f as __namedExportsOrder,c as default};