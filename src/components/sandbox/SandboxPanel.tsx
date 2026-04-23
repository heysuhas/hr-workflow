import { PlayCircle } from 'lucide-react'
import { useSimulate } from '../../hooks/useSimulate'
import { useWorkflowStore } from '../../store/workflowStore'

export const SandboxPanel = () => {
  const { result, error, isRunning, runSimulation } = useSimulate()
  const validationErrors = useWorkflowStore((state) => state.lastValidationErrors)
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)

  return (
    <section className="sandbox-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Sandbox</p>
          <h2 className="panel-title">Execution Test</h2>
        </div>
        <button className="primary-button" type="button" disabled={isRunning} onClick={runSimulation}>
          <PlayCircle className="h-4 w-4" />
          {isRunning ? 'Running' : 'Simulate'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="metric"><span>{nodes.length}</span><p>Nodes</p></div>
        <div className="metric"><span>{edges.length}</span><p>Edges</p></div>
        <div className="metric"><span>{validationErrors.length}</span><p>Issues</p></div>
      </div>

      {error ? <div className="mt-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div> : null}
      {validationErrors.length ? (
        <div className="mt-4 space-y-2">
          {validationErrors.slice(0, 5).map((item) => (
            <p className="validation-line" key={item}>{item}</p>
          ))}
        </div>
      ) : null}

      {result ? (
        <div className="mt-5 space-y-3">
          <p className="rounded-md bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{result.summary}</p>
          <div className="timeline">
            {result.steps.map((step) => (
              <div className="timeline-item" key={`${step.nodeId}-${step.step}`}>
                <span>{step.step}</span>
                <div>
                  <p className="font-semibold text-slate-900">{step.message}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{step.status} - {new Date(step.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
