import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Handle, Position } from 'reactflow'
import type { WorkflowNodeData } from '../../types/workflow'

type Props = {
  data: WorkflowNodeData
  selected: boolean
  tone: string
  icon: ReactNode
  title: string
  subtitle: string
  canReceive?: boolean
  canSend?: boolean
}

export const WorkflowNodeShell = ({ data, selected, tone, icon, title, subtitle, canReceive = true, canSend = true }: Props) => {
  const hasErrors = Boolean(data.validationErrors?.length)

  return (
    <div className={`workflow-node ${selected ? 'workflow-node-selected' : ''} ${hasErrors ? 'workflow-node-invalid' : ''}`}>
      {canReceive ? <Handle type="target" position={Position.Top} className="!z-20 !h-4 !w-4 !border-2 !border-white !bg-slate-500" /> : null}
      <div className={`node-accent ${tone}`} />
      <div className="flex items-start gap-3">
        <div className={`node-icon ${tone}`}>{icon}</div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-slate-950">{title}</div>
          <div className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{subtitle}</div>
        </div>
        {hasErrors ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-label="Invalid node" /> : null}
      </div>
      {canSend ? <Handle type="source" position={Position.Bottom} className="!z-20 !h-4 !w-4 !border-2 !border-white !bg-amber-500" /> : null}
    </div>
  )
}
