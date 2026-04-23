import { ShieldCheck } from 'lucide-react'
import type { NodeProps } from 'reactflow'
import type { ApprovalNodeData } from '../../types/workflow'
import { WorkflowNodeShell } from './WorkflowNodeShell'

export const ApprovalNode = ({ data, selected }: NodeProps<ApprovalNodeData>) => (
  <WorkflowNodeShell
    data={data}
    selected={selected}
    tone="tone-approval"
    icon={<ShieldCheck className="h-4 w-4" />}
    title={data.title || 'Approval'}
    subtitle={`${data.approverRole} approval up to ${new Intl.NumberFormat('en-US').format(data.autoApproveThreshold)}`}
  />
)
