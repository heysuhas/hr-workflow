import { Settings2, Trash2, X } from 'lucide-react'
import type { ApprovalNodeData, AutomatedStepNodeData, EndNodeData, StartNodeData, TaskNodeData, WorkflowNode, WorkflowNodeData } from '../../types/workflow'
import { useWorkflowStore } from '../../store/workflowStore'
import { ApprovalForm } from './ApprovalForm'
import { AutomatedStepForm } from './AutomatedStepForm'
import { EndForm } from './EndForm'
import { StartForm } from './StartForm'
import { TaskForm } from './TaskForm'

type Props = {
  node: WorkflowNode | null
}

export const NodeFormPanel = ({ node }: Props) => {
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData)
  const deleteSelected = useWorkflowStore((state) => state.deleteSelected)
  const selectNode = useWorkflowStore((state) => state.selectNode)

  if (!node) {
    return (
      <aside className="right-panel">
        <div className="empty-panel">
          <Settings2 className="h-8 w-8 text-slate-300" />
          <p>Select a node to edit its configuration.</p>
        </div>
      </aside>
    )
  }

  const onUpdate = (data: Partial<WorkflowNodeData>) => updateNodeData(node.id, data)

  return (
    <aside className="right-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Configure</p>
          <h2 className="panel-title">{node.type === 'automatedStep' ? 'Automated Step' : node.type}</h2>
        </div>
        <button className="icon-button" type="button" title="Close panel" onClick={() => selectNode(null)}>
          <X className="h-4 w-4" />
        </button>
      </div>

      {node.data.validationErrors?.length ? (
        <div className="validation-card">
          {node.data.validationErrors.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      ) : null}

      {node.type === 'start' ? <StartForm data={node.data as StartNodeData} onUpdate={onUpdate} /> : null}
      {node.type === 'task' ? <TaskForm data={node.data as TaskNodeData} onUpdate={onUpdate} /> : null}
      {node.type === 'approval' ? <ApprovalForm data={node.data as ApprovalNodeData} onUpdate={onUpdate} /> : null}
      {node.type === 'automatedStep' ? <AutomatedStepForm data={node.data as AutomatedStepNodeData} onUpdate={onUpdate} /> : null}
      {node.type === 'end' ? <EndForm data={node.data as EndNodeData} onUpdate={onUpdate} /> : null}

      <button className="danger-button mt-6" type="button" onClick={deleteSelected}>
        <Trash2 className="h-4 w-4" />
        Delete node
      </button>
    </aside>
  )
}
