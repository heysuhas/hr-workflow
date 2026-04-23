import { ClipboardCheck } from 'lucide-react'
import type { NodeProps } from 'reactflow'
import type { TaskNodeData } from '../../types/workflow'
import { WorkflowNodeShell } from './WorkflowNodeShell'

export const TaskNode = ({ data, selected }: NodeProps<TaskNodeData>) => (
  <WorkflowNodeShell
    data={data}
    selected={selected}
    tone="tone-task"
    icon={<ClipboardCheck className="h-4 w-4" />}
    title={data.title || 'Task'}
    subtitle={data.assignee ? `${data.assignee}${data.dueDate ? ` due ${data.dueDate}` : ''}` : 'Unassigned task'}
  />
)
