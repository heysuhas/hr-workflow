import { create } from 'zustand'
import type { EdgeChange, NodeChange } from 'reactflow'
import { addEdge, applyEdgeChanges, applyNodeChanges } from 'reactflow'
import type { Connection } from 'reactflow'
import type { WorkflowEdge, WorkflowNode, WorkflowNodeData, WorkflowNodeType } from '../types/workflow'
import { createId } from '../utils/id'
import { applyValidationErrors, validateWorkflow } from '../utils/workflowValidation'
import { layoutWorkflow } from '../utils/layout'

const defaultData: Record<WorkflowNodeType, WorkflowNodeData> = {
  start: { title: 'Candidate intake', metadata: [] },
  task: { title: 'Review candidate profile', description: 'Check completeness and handoff notes.', assignee: 'Recruiter', dueDate: '', customFields: [] },
  approval: { title: 'Compensation approval', approverRole: 'Manager', autoApproveThreshold: 75000 },
  automatedStep: { title: 'Prepare onboarding pack', actionId: 'send_offer_email', actionParams: { template: 'Offer Letter', ccManager: true } },
  end: { endMessage: 'Workflow completed', summaryFlag: true },
}

const createDefaultData = (type: WorkflowNodeType): WorkflowNodeData => structuredClone(defaultData[type])

const starterNodes: WorkflowNode[] = [
  { id: createId('start'), type: 'start', position: { x: 160, y: 60 }, data: createDefaultData('start') },
  { id: createId('task'), type: 'task', position: { x: 160, y: 230 }, data: createDefaultData('task') },
  { id: createId('approval'), type: 'approval', position: { x: 160, y: 400 }, data: createDefaultData('approval') },
  { id: createId('automatedStep'), type: 'automatedStep', position: { x: 160, y: 570 }, data: createDefaultData('automatedStep') },
  { id: createId('end'), type: 'end', position: { x: 160, y: 740 }, data: createDefaultData('end') },
]

const starterEdges: WorkflowEdge[] = [
  { id: createId('edge'), source: starterNodes[0].id, target: starterNodes[1].id, animated: true },
  { id: createId('edge'), source: starterNodes[1].id, target: starterNodes[2].id, animated: true },
  { id: createId('edge'), source: starterNodes[2].id, target: starterNodes[3].id, animated: true },
  { id: createId('edge'), source: starterNodes[3].id, target: starterNodes[4].id, animated: true },
]

type WorkflowState = {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  selectedNodeId: string | null
  lastValidationErrors: string[]
  setNodes: (nodes: WorkflowNode[]) => void
  setEdges: (edges: WorkflowEdge[]) => void
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  selectNode: (nodeId: string | null) => void
  addNode: (type: WorkflowNodeType, position: { x: number; y: number }) => void
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void
  deleteSelected: () => void
  validateAndMark: () => string[]
  autoLayout: () => void
  importWorkflow: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void
}

const markValidation = (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
  const validation = validateWorkflow(nodes, edges)
  return {
    nodes: applyValidationErrors(nodes, validation.nodeErrors),
    edges,
    lastValidationErrors: validation.errors,
  }
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: starterNodes,
  edges: starterEdges,
  selectedNodeId: starterNodes[0].id,
  lastValidationErrors: [],
  setNodes: (nodes) => set(markValidation(nodes, get().edges)),
  setEdges: (edges) => set(markValidation(get().nodes, edges)),
  onNodesChange: (changes) => {
    const nodes = applyNodeChanges(changes, get().nodes) as WorkflowNode[]
    const selectedNodeStillExists = !get().selectedNodeId || nodes.some((node) => node.id === get().selectedNodeId)
    set({ ...markValidation(nodes, get().edges), selectedNodeId: selectedNodeStillExists ? get().selectedNodeId : null })
  },
  onEdgesChange: (changes) => set(markValidation(get().nodes, applyEdgeChanges(changes, get().edges))),
  onConnect: (connection) => {
    const edges = addEdge({ ...connection, id: createId('edge'), animated: true, style: { strokeWidth: 2 } }, get().edges)
    set(markValidation(get().nodes, edges))
  },
  selectNode: (selectedNodeId) => set({ selectedNodeId }),
  addNode: (type, position) => {
    const node: WorkflowNode = {
      id: createId(type),
      type,
      position,
      data: createDefaultData(type),
    }
    set({ ...markValidation([...get().nodes, node], get().edges), selectedNodeId: node.id })
  },
  updateNodeData: (nodeId, data) => {
    const nodes = get().nodes.map((node) => (node.id === nodeId ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData } : node))
    set(markValidation(nodes, get().edges))
  },
  deleteSelected: () => {
    const selectedNodeId = get().selectedNodeId
    if (!selectedNodeId) return
    const nodes = get().nodes.filter((node) => node.id !== selectedNodeId)
    const edges = get().edges.filter((edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId)
    set({ ...markValidation(nodes, edges), selectedNodeId: null })
  },
  validateAndMark: () => {
    const validation = validateWorkflow(get().nodes, get().edges)
    set({ nodes: applyValidationErrors(get().nodes, validation.nodeErrors), lastValidationErrors: validation.errors })
    return validation.errors
  },
  autoLayout: () => set(markValidation(layoutWorkflow(get().nodes, get().edges), get().edges)),
  importWorkflow: (nodes, edges) => set({ ...markValidation(nodes, edges), selectedNodeId: nodes[0]?.id ?? null }),
}))
