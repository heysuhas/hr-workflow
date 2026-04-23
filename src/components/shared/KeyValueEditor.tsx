import { Plus, Trash2 } from 'lucide-react'
import type { KeyValuePair } from '../../types/workflow'
import { createId } from '../../utils/id'

type Props = {
  label: string
  values: KeyValuePair[]
  onChange: (values: KeyValuePair[]) => void
}

export const KeyValueEditor = ({ label, values, onChange }: Props) => {
  const update = (id: string, patch: Partial<KeyValuePair>) => onChange(values.map((item) => (item.id === id ? { ...item, ...patch } : item)))

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="form-label">{label}</label>
        <button className="icon-button" type="button" title={`Add ${label}`} onClick={() => onChange([...values, { id: createId('field'), key: '', value: '' }])}>
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-2">
        {values.map((item) => (
          <div className="grid grid-cols-[1fr_1fr_36px] gap-2" key={item.id}>
            <input className="form-input" value={item.key} placeholder="Key" onChange={(event) => update(item.id, { key: event.target.value })} />
            <input className="form-input" value={item.value} placeholder="Value" onChange={(event) => update(item.id, { value: event.target.value })} />
            <button className="icon-button" type="button" title="Remove field" onClick={() => onChange(values.filter((field) => field.id !== item.id))}>
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        {!values.length ? <div className="empty-state">No fields yet.</div> : null}
      </div>
    </div>
  )
}
