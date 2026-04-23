import type { AutomationAction, SerializedWorkflow, SimulationResult } from '../types/workflow'

export const getAutomations = async () => {
  const response = await fetch('/automations')
  if (!response.ok) throw new Error('Unable to load automation actions.')
  return (await response.json()) as AutomationAction[]
}

export const simulateWorkflow = async (workflow: SerializedWorkflow & { executionOrder: string[] }) => {
  const response = await fetch('/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(workflow),
  })
  if (!response.ok) throw new Error('Simulation failed.')
  return (await response.json()) as SimulationResult
}
