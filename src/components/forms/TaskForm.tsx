import type { TaskNodeData } from '../../types/workflow'
import { KeyValueEditor } from '../shared/KeyValueEditor'

type Props = { data: TaskNodeData; onUpdate: (data: Partial<TaskNodeData>) => void }

export const TaskForm = ({ data, onUpdate }: Props) => (
  <div className="form-stack">
    <label className="form-field">
      <span className="form-label">Title</span>
      <input className="form-input" value={data.title} onChange={(event) => onUpdate({ title: event.target.value })} />
    </label>
    <label className="form-field">
      <span className="form-label">Description</span>
      <textarea className="form-input min-h-24 resize-none" value={data.description} onChange={(event) => onUpdate({ description: event.target.value })} />
    </label>
    <div className="grid grid-cols-2 gap-3">
      <label className="form-field">
        <span className="form-label">Assignee</span>
        <input className="form-input" value={data.assignee} onChange={(event) => onUpdate({ assignee: event.target.value })} />
      </label>
      <label className="form-field">
        <span className="form-label">Due Date</span>
        <input className="form-input" type="date" value={data.dueDate} onChange={(event) => onUpdate({ dueDate: event.target.value })} />
      </label>
    </div>
    <KeyValueEditor label="Custom Fields" values={data.customFields} onChange={(customFields) => onUpdate({ customFields })} />
  </div>
)
