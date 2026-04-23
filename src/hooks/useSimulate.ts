import { useState } from 'react'
import type { SimulationResult } from '../types/workflow'
import { simulateWorkflow } from '../api/workflowApi'
import { useWorkflowStore } from '../store/workflowStore'
import { getExecutionOrder } from '../utils/workflowValidation'

export const useSimulate = () => {
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)
  const validateAndMark = useWorkflowStore((state) => state.validateAndMark)

  const runSimulation = async () => {
    setError(null)
    const validationErrors = validateAndMark()
    if (validationErrors.length) {
      setResult(null)
      setError('Resolve validation issues before running the sandbox.')
      return
    }

    setIsRunning(true)
    try {
      const simulation = await simulateWorkflow({
        nodes,
        edges,
        exportedAt: new Date().toISOString(),
        executionOrder: getExecutionOrder(nodes, edges),
      })
      setResult(simulation)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Simulation failed.')
    } finally {
      setIsRunning(false)
    }
  }

  return { result, error, isRunning, runSimulation }
}
