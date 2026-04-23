import { useCallback, useRef } from 'react'
import ReactFlow, { Background, Controls, MiniMap, type ReactFlowInstance } from 'reactflow'
import 'reactflow/dist/style.css'
import { useWorkflowStore } from '../../store/workflowStore'
import type { WorkflowNodeType } from '../../types/workflow'
import { nodeTypes } from '../nodes'
import { CanvasControls } from './CanvasControls'

const nodeColorMap: Record<string, string> = {
  start: '#10b981',
  task: '#f59e0b',
  approval: '#6366f1',
  automatedStep: '#06b6d4',
  end: '#ef4444',
}

export const WorkflowCanvas = () => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const reactFlowRef = useRef<ReactFlowInstance | null>(null)
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)
  const onNodesChange = useWorkflowStore((state) => state.onNodesChange)
  const onEdgesChange = useWorkflowStore((state) => state.onEdgesChange)
  const onConnect = useWorkflowStore((state) => state.onConnect)
  const addNode = useWorkflowStore((state) => state.addNode)
  const selectNode = useWorkflowStore((state) => state.selectNode)

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/reactflow') as WorkflowNodeType
      if (!type || !reactFlowRef.current || !wrapperRef.current) return
      const bounds = wrapperRef.current.getBoundingClientRect()
      const position = reactFlowRef.current.project({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
      addNode(type, position)
    },
    [addNode],
  )

  return (
    <section className="canvas-shell" ref={wrapperRef} onDragOver={(event) => event.preventDefault()} onDrop={onDrop}>
      <CanvasControls />
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onInit={(instance) => {
          reactFlowRef.current = instance
        }}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => selectNode(node.id)}
        onPaneClick={() => selectNode(null)}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={18} size={1.2} color="#cbd5e1" />
        <Controls position="bottom-left" />
        <MiniMap nodeColor={(node) => nodeColorMap[node.type ?? 'task']} position="bottom-right" pannable zoomable />
      </ReactFlow>
    </section>
  )
}
