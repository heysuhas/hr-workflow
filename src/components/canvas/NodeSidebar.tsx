import { Bot, ClipboardCheck, Flag, Play, ShieldCheck } from 'lucide-react'
import type { WorkflowNodeType } from '../../types/workflow'

const items: Array<{ type: WorkflowNodeType; label: string; description: string; icon: React.ReactNode }> = [
  { type: 'start', label: 'Start', description: 'Workflow entry point', icon: <Play className="h-4 w-4" /> },
  { type: 'task', label: 'Task', description: 'Human HR activity', icon: <ClipboardCheck className="h-4 w-4" /> },
  { type: 'approval', label: 'Approval', description: 'Role-based gate', icon: <ShieldCheck className="h-4 w-4" /> },
  { type: 'automatedStep', label: 'Automated Step', description: 'Mock API action', icon: <Bot className="h-4 w-4" /> },
  { type: 'end', label: 'End', description: 'Workflow outcome', icon: <Flag className="h-4 w-4" /> },
]

export const NodeSidebar = () => (
  <aside className="left-sidebar">
    <div>
      <p className="eyebrow text-amber-300">Tredence Case Study</p>
      <h1 className="text-2xl font-semibold leading-tight text-white">HR Workflow Designer</h1>
      <p className="mt-3 text-sm leading-6 text-slate-300">Build, validate, simulate, export, and import HR workflows on a typed React Flow canvas.</p>
    </div>

    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Drag nodes</p>
      {items.map((item) => (
        <div
          className="sidebar-node"
          draggable
          key={item.type}
          onDragStart={(event) => {
            event.dataTransfer.setData('application/reactflow', item.type)
            event.dataTransfer.effectAllowed = 'move'
          }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-amber-400 text-slate-950">{item.icon}</div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{item.label}</p>
            <p className="truncate text-xs text-slate-400">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </aside>
)
