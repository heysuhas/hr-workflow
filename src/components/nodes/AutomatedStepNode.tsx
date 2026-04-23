import { Bot } from 'lucide-react'
import type { NodeProps } from 'reactflow'
import type { AutomatedStepNodeData } from '../../types/workflow'
import { WorkflowNodeShell } from './WorkflowNodeShell'

export const AutomatedStepNode = ({ data, selected }: NodeProps<AutomatedStepNodeData>) => (
  <WorkflowNodeShell
    data={data}
    selected={selected}
    tone="tone-auto"
    icon={<Bot className="h-4 w-4" />}
    title={data.title || 'Automated step'}
    subtitle={data.actionId ? data.actionId.replaceAll('_', ' ') : 'Select automation action'}
  />
)
