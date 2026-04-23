import { Flag } from 'lucide-react'
import type { NodeProps } from 'reactflow'
import type { EndNodeData } from '../../types/workflow'
import { WorkflowNodeShell } from './WorkflowNodeShell'

export const EndNode = ({ data, selected }: NodeProps<EndNodeData>) => (
  <WorkflowNodeShell
    data={data}
    selected={selected}
    tone="tone-end"
    icon={<Flag className="h-4 w-4" />}
    title="End"
    subtitle={data.endMessage || 'Workflow completed'}
    canSend={false}
  />
)
