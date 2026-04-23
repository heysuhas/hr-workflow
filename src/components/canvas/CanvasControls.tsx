import { Download, GitBranch, Import, ListChecks, Trash2 } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useRef } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import type { SerializedWorkflow } from '../../types/workflow'

export const CanvasControls = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)
  const validateAndMark = useWorkflowStore((state) => state.validateAndMark)
  const autoLayout = useWorkflowStore((state) => state.autoLayout)
  const importWorkflow = useWorkflowStore((state) => state.importWorkflow)
  const deleteSelected = useWorkflowStore((state) => state.deleteSelected)

  const exportWorkflow = () => {
    const payload: SerializedWorkflow = { nodes, edges, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'hr-workflow.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const onImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const parsed = JSON.parse(await file.text()) as SerializedWorkflow
    importWorkflow(parsed.nodes, parsed.edges)
    event.target.value = ''
  }

  return (
    <div className="canvas-toolbar">
      <button className="toolbar-button" type="button" title="Validate workflow" onClick={validateAndMark}>
        <ListChecks className="h-4 w-4" />
        Validate
      </button>
      <button className="toolbar-button" type="button" title="Auto-layout workflow" onClick={autoLayout}>
        <GitBranch className="h-4 w-4" />
        Auto-layout
      </button>
      <button className="toolbar-button" type="button" title="Export JSON" onClick={exportWorkflow}>
        <Download className="h-4 w-4" />
        Export
      </button>
      <button className="toolbar-button" type="button" title="Import JSON" onClick={() => inputRef.current?.click()}>
        <Import className="h-4 w-4" />
        Import
      </button>
      <button className="toolbar-button danger-inline" type="button" title="Delete selected node" onClick={deleteSelected}>
        <Trash2 className="h-4 w-4" />
      </button>
      <input ref={inputRef} className="hidden" type="file" accept="application/json" onChange={onImport} />
    </div>
  )
}
