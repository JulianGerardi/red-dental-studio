import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import * as React from "react"
import { cn } from "@/lib/utils"
import { Tooltip as TooltipPrimitive } from "radix-ui"

/* Tooltip: el nombre de algo que se muestra sólo como ícono, al pasar el
   mouse o al llegar con el teclado. Ver Components / Overlays / Tooltip.

   Por qué así:
   - Sólo para nombrar, no para explicar: si hace falta más de una línea, es
     un HoverCard o texto en la pantalla.
   - Fondo oscuro (ink) con texto blanco: se distingue del contenido y se lee
     sobre cualquier fondo.
   - Radix y no \`title\`: aparece al instante que elijamos (100-150ms en los
     rieles, 500ms en las tablas del Ledger para no parpadear al barrer), se
     ve igual en todos lados y también abre con el foco del teclado.
   - Se dibuja en un portal: no lo recorta un contenedor con scroll. */

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 duration-(--duracion-rapida) ease-fluido inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded-md bg-tooltip px-3 py-1.5 text-xs text-white dark:ring-1 dark:ring-white/10 has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-tooltip fill-tooltip" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

/** Un control apagado con el motivo en un tooltip: el span recibe el hover y el foco, porque un control apagado no dispara
    eventos. Sin motivo, el control queda como está (README, "Regla: permisos", 2026-12-09). */
function ConMotivo({ motivo, side = "bottom", children }: {
  motivo?: string
  side?: React.ComponentProps<typeof TooltipPrimitive.Content>["side"]
  children: React.ReactElement
}) {
  if (!motivo) return children
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span tabIndex={0} className="inline-flex rounded-md *:flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue">{children}</span>
        </TooltipTrigger>
        <TooltipContent side={side} className="max-w-[260px] leading-snug">{motivo}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { ConMotivo, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
`})))()}export{r as n,n as r,i as t};