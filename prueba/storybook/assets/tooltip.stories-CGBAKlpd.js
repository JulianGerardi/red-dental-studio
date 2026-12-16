import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{a as n,i as r,o as i,r as a,s as o,t as s}from"./tooltip-BwoZPIqT.js";import{n as c,t as l}from"./calendar-range-CNufQ_2M.js";import{a as u,r as d}from"./button-BXS9HYAH.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),u(),c(),f=t(),p={title:`Components/Overlays/Tooltip`,component:a,parameters:{docs:{description:{component:`El nombre de algo que se muestra sólo como ícono. **Probalo** en *Playground*: texto, lado, disparador, abierto fijo o al pasar el mouse, y demora.`}}}},m={args:{text:`Scheduling`,side:`right`,trigger:`icon`,open:!0,delay:100},argTypes:{text:{control:`text`,description:`Una palabra o frase corta: nombra lo que el ícono no dice.`},side:{control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`],description:`Lado donde aparece. En los rieles, a la derecha.`},trigger:{control:`inline-radio`,options:[`icon`,`button`],description:`Sobre qué aparece.`},open:{control:`boolean`,description:`Abierto fijo para verlo. Apagado: aparece al pasar el mouse o con Tab.`},delay:{control:{type:`range`,min:0,max:800,step:50},description:`Demora en ms: 100-150 en los rieles, 500 en tablas para no parpadear al barrer.`}},render:({text:e,side:t,trigger:o,open:s,delay:c})=>(0,f.jsx)(n,{delayDuration:c,children:(0,f.jsx)(`div`,{className:`p-16`,children:(0,f.jsxs)(a,{open:s||void 0,children:[(0,f.jsx)(i,{asChild:!0,children:o===`icon`?(0,f.jsx)(`button`,{type:`button`,"aria-label":e,className:`flex size-8 items-center justify-center rounded-md text-ink hover:bg-surface-muted`,children:(0,f.jsx)(l,{className:`size-4`})}):(0,f.jsx)(d,{variant:`secondary`,children:`Hover me`})}),(0,f.jsx)(r,{side:t,className:`bg-ink text-white`,children:e})]})})},`${c}-${s}`)},h={render:()=>(0,f.jsx)(`div`,{className:`p-16`,children:(0,f.jsxs)(a,{defaultOpen:!0,children:[(0,f.jsx)(i,{asChild:!0,children:(0,f.jsx)(d,{variant:`secondary`,children:`Hover me`})}),(0,f.jsx)(r,{side:`right`,children:`Dashboard`})]})})},g={render:()=>(0,f.jsx)(n,{delayDuration:400,children:(0,f.jsx)(`div`,{className:`p-16`,children:(0,f.jsxs)(a,{children:[(0,f.jsx)(i,{asChild:!0,children:(0,f.jsx)(d,{variant:`secondary`,children:`Hover, waits 400 ms`})}),(0,f.jsx)(r,{children:`Delayed tooltip`})]})})})},_={name:`Disabled with reason`,render:()=>(0,f.jsxs)(`div`,{className:`flex gap-4 p-16`,children:[(0,f.jsx)(s,{motivo:`You don't have permission to create referrals.`,children:(0,f.jsx)(d,{disabled:!0,children:`New referral`})}),(0,f.jsx)(s,{motivo:`Clear the selected patient to export all activity`,side:`top`,children:(0,f.jsx)(d,{variant:`secondary`,disabled:!0,children:`Export CSV`})})]}),play:async({canvasElement:e})=>{e.querySelector(`span[tabindex="0"]`)?.focus()}},v=[`Playground`,`Default`,`WithProviderDelay`,`DisabledWithReason`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Scheduling',
    side: 'right',
    trigger: 'icon',
    open: true,
    delay: 100
  },
  argTypes: {
    text: {
      control: 'text',
      description: 'Una palabra o frase corta: nombra lo que el ícono no dice.'
    },
    side: {
      control: 'inline-radio',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Lado donde aparece. En los rieles, a la derecha.'
    },
    trigger: {
      control: 'inline-radio',
      options: ['icon', 'button'],
      description: 'Sobre qué aparece.'
    },
    open: {
      control: 'boolean',
      description: 'Abierto fijo para verlo. Apagado: aparece al pasar el mouse o con Tab.'
    },
    delay: {
      control: {
        type: 'range',
        min: 0,
        max: 800,
        step: 50
      },
      description: 'Demora en ms: 100-150 en los rieles, 500 en tablas para no parpadear al barrer.'
    }
  },
  render: ({
    text,
    side,
    trigger,
    open,
    delay
  }) => <TooltipProvider key={\`\${delay}-\${open}\`} delayDuration={delay}>
      <div className="p-16">
        <Tooltip open={open || undefined}>
          <TooltipTrigger asChild>
            {trigger === 'icon' ? <button type="button" aria-label={text} className="flex size-8 items-center justify-center rounded-md text-ink hover:bg-surface-muted"><CalendarRange className="size-4" /></button> : <Button variant="secondary">Hover me</Button>}
          </TooltipTrigger>
          <TooltipContent side={side} className="bg-ink text-white">{text}</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="p-16">
      <Tooltip defaultOpen>
        <TooltipTrigger asChild><Button variant="secondary">Hover me</Button></TooltipTrigger>
        <TooltipContent side="right">Dashboard</TooltipContent>
      </Tooltip>
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <TooltipProvider delayDuration={400}>
      <div className="p-16">
        <Tooltip>
          <TooltipTrigger asChild><Button variant="secondary">Hover, waits 400 ms</Button></TooltipTrigger>
          <TooltipContent>Delayed tooltip</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Disabled with reason',
  render: () => <div className="flex gap-4 p-16">
      <ConMotivo motivo="You don't have permission to create referrals."><Button disabled>New referral</Button></ConMotivo>
      <ConMotivo motivo="Clear the selected patient to export all activity" side="top"><Button variant="secondary" disabled>Export CSV</Button></ConMotivo>
    </div>,
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLElement>('span[tabindex="0"]')?.focus();
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as DisabledWithReason,m as Playground,g as WithProviderDelay,v as __namedExportsOrder,p as default};