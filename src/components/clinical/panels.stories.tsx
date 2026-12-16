import type { Meta, StoryObj } from '@storybook/react-vite'
import { PatientSummaryPanel } from './PatientSummaryPanel'

const meta = {
  title: 'Modules/Clinical/Panels',
  parameters: { layout: 'padded', docs: { story: { inline: false, iframeHeight: 720 }, jira: ['CON-2731', 'CON-2727', 'CON-2728', 'CON-2730'] } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const PatientSummary: Story = { render: () => <PatientSummaryPanel /> }
