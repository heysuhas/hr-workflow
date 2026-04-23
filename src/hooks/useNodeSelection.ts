import { useMemo } from 'react'
import { useWorkflowStore } from '../store/workflowStore'

export const useNodeSelection = () => {
  const nodes = useWorkflowStore((state) => state.nodes)
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId)
  const selectNode = useWorkflowStore((state) => state.selectNode)

  const selectedNode = useMemo(() => nodes.find((node) => node.id === selectedNodeId) ?? null, [nodes, selectedNodeId])
  return { selectedNode, selectedNodeId, selectNode }
}
