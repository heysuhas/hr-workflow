import { useEffect, useState } from 'react'
import { getAutomations } from '../../api/workflowApi'
import type { AutomatedStepNodeData, AutomationAction } from '../../types/workflow'
import { DynamicParamFields } from '../shared/DynamicParamFields'

type Props = { data: AutomatedStepNodeData; onUpdate: (data: Partial<AutomatedStepNodeData>) => void }

export const AutomatedStepForm = ({ data, onUpdate }: Props) => {
  const [actions, setActions] = useState<AutomationAction[]>([])

  useEffect(() => {
    getAutomations().then(setActions).catch(() => setActions([]))
  }, [])

  const selectedAction = actions.find((action) => action.id === data.actionId)

  return (
    <div className="form-stack">
      <label className="form-field">
        <span className="form-label">Title</span>
        <input className="form-input" value={data.title} onChange={(event) => onUpdate({ title: event.target.value })} />
      </label>
      <label className="form-field">
        <span className="form-label">Action</span>
        <select className="form-input" value={data.actionId} onChange={(event) => onUpdate({ actionId: event.target.value, actionParams: {} })}>
          <option value="">Select action</option>
          {actions.map((action) => (
            <option key={action.id} value={action.id}>
              {action.label}
            </option>
          ))}
        </select>
      </label>
      {selectedAction ? <p className="rounded-md bg-slate-50 p-3 text-sm leading-6 text-slate-600">{selectedAction.description}</p> : null}
      <DynamicParamFields action={selectedAction} values={data.actionParams} onChange={(actionParams) => onUpdate({ actionParams })} />
    </div>
  )
}
