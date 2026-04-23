import type { AutomationAction } from '../../types/workflow'

type Props = {
  action?: AutomationAction
  values: Record<string, string | number | boolean>
  onChange: (values: Record<string, string | number | boolean>) => void
}

export const DynamicParamFields = ({ action, values, onChange }: Props) => {
  if (!action) return <div className="empty-state">Select an action to configure its parameters.</div>

  return (
    <div className="space-y-4">
      {action.params.map((param) => {
        const value = values[param.name] ?? (param.type === 'boolean' ? false : '')
        const setValue = (next: string | number | boolean) => onChange({ ...values, [param.name]: next })

        if (param.type === 'select') {
          return (
            <label className="form-field" key={param.name}>
              <span className="form-label">{param.label}</span>
              <select className="form-input" value={String(value)} onChange={(event) => setValue(event.target.value)}>
                <option value="">Select</option>
                {param.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          )
        }

        if (param.type === 'boolean') {
          return (
            <label className="toggle-row" key={param.name}>
              <span>{param.label}</span>
              <input type="checkbox" checked={Boolean(value)} onChange={(event) => setValue(event.target.checked)} />
            </label>
          )
        }

        return (
          <label className="form-field" key={param.name}>
            <span className="form-label">{param.label}</span>
            <input
              className="form-input"
              type={param.type === 'number' ? 'number' : 'text'}
              value={String(value)}
              placeholder={param.placeholder}
              onChange={(event) => setValue(param.type === 'number' ? Number(event.target.value) : event.target.value)}
            />
          </label>
        )
      })}
    </div>
  )
}
