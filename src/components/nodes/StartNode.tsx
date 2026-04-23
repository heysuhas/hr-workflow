import { Play } from 'lucide-react'
import type { NodeProps } from 'reactflow'
import type { StartNodeData } from '../../types/workflow'
import { WorkflowNodeShell } from './WorkflowNodeShell'

export const StartNode = ({ data, selected }: NodeProps<StartNodeData>) => (
  <WorkflowNodeShell
    data={data}
    selected={selected}
    tone="tone-start"
    icon={<Play className="h-4 w-4" />}
    title={data.title || 'Start'}
    subtitle={`${data.metadata.length} metadata fields`}
    canReceive={false}
  />
)
