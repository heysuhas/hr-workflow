import { http, HttpResponse } from 'msw'
import { automationActions } from './automations'
import type { SerializedWorkflow, SimulationStep, WorkflowNode } from '../../types/workflow'

const orderedNodes = (nodes: WorkflowNode[], sourceOrder: string[]) => {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const ordered = sourceOrder.map((id) => byId.get(id)).filter(Boolean) as WorkflowNode[]
  return ordered.length ? ordered : nodes
}

export const handlers = [
  http.get('/automations', () => HttpResponse.json(automationActions)),
  http.post('/simulate', async ({ request }) => {
    const workflow = (await request.json()) as SerializedWorkflow & { executionOrder?: string[] }
    const nodes = orderedNodes(workflow.nodes, workflow.executionOrder ?? [])
    const now = Date.now()
    const steps: SimulationStep[] = nodes.map((node, index) => {
      const type = node.type ?? 'task'
      const fallbackLabel = 'endMessage' in node.data ? node.data.endMessage : type

      return {
        step: index + 1,
        nodeId: node.id,
        type,
        status: 'completed',
        message: `Executed ${type}: ${(node.data.title || fallbackLabel).toString()}`,
        timestamp: new Date(now + index * 1300).toISOString(),
      }
    })

    return HttpResponse.json({
      success: true,
      steps,
      summary: `${steps.length} workflow steps completed in the sandbox.`,
    })
  }),
]
