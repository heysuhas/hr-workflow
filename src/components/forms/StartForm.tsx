import type { StartNodeData } from '../../types/workflow'
import { KeyValueEditor } from '../shared/KeyValueEditor'

type Props = { data: StartNodeData; onUpdate: (data: Partial<StartNodeData>) => void }

export const StartForm = ({ data, onUpdate }: Props) => (
  <div className="form-stack">
    <label className="form-field">
      <span className="form-label">Title</span>
      <input className="form-input" value={data.title} onChange={(event) => onUpdate({ title: event.target.value })} />
    </label>
    <KeyValueEditor label="Metadata" values={data.metadata} onChange={(metadata) => onUpdate({ metadata })} />
  </div>
)
