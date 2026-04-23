import type { AutomationAction } from '../../types/workflow'

export const automationActions: AutomationAction[] = [
  {
    id: 'send_offer_email',
    label: 'Send Offer Email',
    description: 'Send a templated offer or onboarding email to the candidate.',
    params: [
      { name: 'to', label: 'Recipient Email', type: 'text', required: true, placeholder: 'candidate@company.com' },
      { name: 'template', label: 'Template', type: 'select', required: true, options: ['Offer Letter', 'Welcome Pack', 'Policy Update'] },
      { name: 'ccManager', label: 'CC Manager', type: 'boolean' },
    ],
  },
  {
    id: 'generate_document',
    label: 'Generate Document',
    description: 'Create a document from an HR template and attach it to the workflow.',
    params: [
      { name: 'template', label: 'Template', type: 'select', required: true, options: ['NDA', 'Employment Agreement', 'Background Consent'] },
      { name: 'recipient', label: 'Recipient Name', type: 'text', required: true },
      { name: 'copies', label: 'Copies', type: 'number', placeholder: '1' },
    ],
  },
  {
    id: 'create_hris_ticket',
    label: 'Create HRIS Ticket',
    description: 'Open an HRIS ticket for downstream operations.',
    params: [
      { name: 'category', label: 'Category', type: 'select', required: true, options: ['Payroll', 'IT Access', 'Benefits', 'Records'] },
      { name: 'priority', label: 'Priority', type: 'select', required: true, options: ['Low', 'Medium', 'High'] },
      { name: 'notes', label: 'Notes', type: 'text' },
    ],
  },
]
