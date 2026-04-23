import type { EndNodeData } from '../../types/workflow'

type Props = { data: EndNodeData; onUpdate: (data: Partial<EndNodeData>) => void }

export const EndForm = ({ data, onUpdate }: Props) => (
  <div className="form-stack">
    <label className="form-field">
      <span className="form-label">End Message</span>
      <textarea className="form-input min-h-24 resize-none" value={data.endMessage} onChange={(event) => onUpdate({ endMessage: event.target.value })} />
    </label>
    <label className="toggle-row">
      <span>Include summary</span>
      <input type="checkbox" checked={data.summaryFlag} onChange={(event) => onUpdate({ summaryFlag: event.target.checked })} />
    </label>
  </div>
)
