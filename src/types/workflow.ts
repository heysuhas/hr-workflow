import type { Edge, Node } from 'reactflow'

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end'

export type KeyValuePair = {
  id: string
  key: string
  value: string
}

export type ParamDefinition = {
  name: string
  label: string
  type: 'text' | 'number' | 'select' | 'boolean'
  required?: boolean
  placeholder?: string
  options?: string[]
}

export type AutomationAction = {
  id: string
  label: string
  description: string
  params: ParamDefinition[]
}

export type BaseNodeData = {
  title?: string
  validationErrors?: string[]
}

export type StartNodeData = BaseNodeData & {
  title: string
  metadata: KeyValuePair[]
}

export type TaskNodeData = BaseNodeData & {
  title: string
  description: string
  assignee: string
  dueDate: string
  customFields: KeyValuePair[]
}

export type ApprovalNodeData = BaseNodeData & {
  title: string
  approverRole: 'Manager' | 'HRBP' | 'Director'
  autoApproveThreshold: number
}

export type AutomatedStepNodeData = BaseNodeData & {
  title: string
  actionId: string
  actionParams: Record<string, string | number | boolean>
}

export type EndNodeData = BaseNodeData & {
  endMessage: string
  summaryFlag: boolean
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData

export type WorkflowNode = Node<WorkflowNodeData, WorkflowNodeType>
export type WorkflowEdge = Edge

export type SerializedWorkflow = {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  exportedAt: string
}

export type SimulationStep = {
  step: number
  nodeId: string
  type: WorkflowNodeType
  status: 'queued' | 'completed' | 'skipped'
  message: string
  timestamp: string
}

export type SimulationResult = {
  success: boolean
  steps: SimulationStep[]
  summary: string
}

export type ValidationResult = {
  errors: string[]
  nodeErrors: Record<string, string[]>
}
