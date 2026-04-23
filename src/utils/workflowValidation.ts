import type { ValidationResult, WorkflowEdge, WorkflowNode } from '../types/workflow'

const addNodeError = (nodeErrors: Record<string, string[]>, nodeId: string, message: string) => {
  nodeErrors[nodeId] = [...(nodeErrors[nodeId] ?? []), message]
}

export const getExecutionOrder = (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
  const start = nodes.find((node) => node.type === 'start')
  if (!start) return nodes.map((node) => node.id)

  const adjacency = new Map<string, string[]>()
  edges.forEach((edge) => {
    adjacency.set(edge.source, [...(adjacency.get(edge.source) ?? []), edge.target])
  })

  const visited = new Set<string>()
  const order: string[] = []
  const queue = [start.id]

  while (queue.length) {
    const current = queue.shift()!
    if (visited.has(current)) continue
    visited.add(current)
    order.push(current)
    queue.push(...(adjacency.get(current) ?? []))
  }

  nodes.forEach((node) => {
    if (!visited.has(node.id)) order.push(node.id)
  })

  return order
}

const getReachableIds = (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
  const start = nodes.find((node) => node.type === 'start')
  if (!start) return new Set<string>()

  const adjacency = new Map<string, string[]>()
  edges.forEach((edge) => adjacency.set(edge.source, [...(adjacency.get(edge.source) ?? []), edge.target]))

  const reachable = new Set<string>()
  const queue = [start.id]

  while (queue.length) {
    const current = queue.shift()!
    if (reachable.has(current)) continue
    reachable.add(current)
    queue.push(...(adjacency.get(current) ?? []))
  }

  return reachable
}

const hasCycle = (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
  const adjacency = new Map<string, string[]>()
  edges.forEach((edge) => adjacency.set(edge.source, [...(adjacency.get(edge.source) ?? []), edge.target]))

  const visiting = new Set<string>()
  const visited = new Set<string>()

  const visit = (nodeId: string): boolean => {
    if (visiting.has(nodeId)) return true
    if (visited.has(nodeId)) return false

    visiting.add(nodeId)
    for (const next of adjacency.get(nodeId) ?? []) {
      if (visit(next)) return true
    }
    visiting.delete(nodeId)
    visited.add(nodeId)
    return false
  }

  return nodes.some((node) => visit(node.id))
}

export const validateWorkflow = (nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationResult => {
  const errors: string[] = []
  const nodeErrors: Record<string, string[]> = {}
  const startNodes = nodes.filter((node) => node.type === 'start')
  const endNodes = nodes.filter((node) => node.type === 'end')

  if (!nodes.length) errors.push('Add at least one workflow node.')
  if (startNodes.length === 0) errors.push('Workflow must include one Start node.')
  if (startNodes.length > 1) {
    errors.push('Workflow can only include one Start node.')
    startNodes.forEach((node) => addNodeError(nodeErrors, node.id, 'Only one Start node is allowed.'))
  }
  if (endNodes.length === 0) errors.push('Workflow must include at least one End node.')

  nodes.forEach((node) => {
    const incoming = edges.filter((edge) => edge.target === node.id)
    const outgoing = edges.filter((edge) => edge.source === node.id)
    const label = node.data.title || ('endMessage' in node.data ? node.data.endMessage : node.id)

    if (node.type === 'start' && incoming.length) {
      const message = 'Start node cannot have incoming connections.'
      errors.push(message)
      addNodeError(nodeErrors, node.id, message)
    }
    if (node.type !== 'start' && incoming.length === 0) {
      const message = `"${label}" needs an incoming connection.`
      errors.push(message)
      addNodeError(nodeErrors, node.id, 'Missing incoming connection.')
    }
    if (node.type !== 'end' && outgoing.length === 0) {
      const message = `"${label}" needs an outgoing connection.`
      errors.push(message)
      addNodeError(nodeErrors, node.id, 'Missing outgoing connection.')
    }
    if (node.type === 'end' && outgoing.length) {
      const message = 'End node cannot have outgoing connections.'
      errors.push(message)
      addNodeError(nodeErrors, node.id, message)
    }
  })

  if (startNodes.length === 1) {
    const reachable = getReachableIds(nodes, edges)
    nodes.forEach((node) => {
      if (!reachable.has(node.id)) {
        errors.push(`"${node.data.title || node.id}" is disconnected from Start.`)
        addNodeError(nodeErrors, node.id, 'Disconnected from Start.')
      }
    })
  }

  if (hasCycle(nodes, edges)) errors.push('Workflow contains a cycle. Remove the loop before simulating.')

  return { errors: [...new Set(errors)], nodeErrors }
}

export const applyValidationErrors = (nodes: WorkflowNode[], nodeErrors: Record<string, string[]>) =>
  nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      validationErrors: nodeErrors[node.id] ?? [],
    },
  }))
