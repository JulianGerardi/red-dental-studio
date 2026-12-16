import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { ModalShell, TextField, SelectField } from '@/components/patients/form'
import { DrawerActions, DrawerSection } from '@/components/ui/drawer'
import { aviso } from '@/components/ui/toaster'

/* Figma 3640:74270. Drawer de un solo paso, como Edit Contact Details de Confidentally 2.0: los datos de contacto y la
   dirección, en una columna. */
export function EditContactModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell
      title="Edit contact details" description="Update this patient's contact information" onClose={onClose} width="max-w-[480px]"
      actions={<DrawerActions onCancel={onClose} onSave={() => { aviso.ok('Contact details updated.'); onClose() }} />}
    >
      <div className="flex flex-col gap-6">
        <DrawerSection title="Contact details">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField teclado="tel" label="Area code" placeholder="+1" />
            <TextField teclado="tel" label="Phone number" placeholder="(555) 123-4567" />
            <TextField teclado="email" label="Email address" placeholder="john.smith@hotmail.com" />
          </div>
        </DrawerSection>

        <DrawerSection title="Address">
          {/* De a dos como New Location y New Employee (Drawer → Specs → Fields). */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Address line 1" placeholder="Street and number" />
            <TextField label="Address line 2" placeholder="Apartment, suite, etc." />
            <SelectField label="Country" required />
            <SelectField label="State" required />
            <TextField label="City" required placeholder="City" />
            <TextField teclado="numeric" label="ZIP code" placeholder="00000" />
          </div>
        </DrawerSection>
      </div>
    </ModalShell>
  )
}
`})))()}export{n,i as r,r as t};