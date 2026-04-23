import type { ApprovalNodeData } from '../../types/workflow'

type Props = { data: ApprovalNodeData; onUpdate: (data: Partial<ApprovalNodeData>) => void }

export const ApprovalForm = ({ data, onUpdate }: Props) => (
  <div className="form-stack">
    <label className="form-field">
      <span className="form-label">Title</span>
      <input className="form-input" value={data.title} onChange={(event) => onUpdate({ title: event.target.value })} />
    </label>
    <label className="form-field">
      <span className="form-label">Approver Role</span>
      <select className="form-input" value={data.approverRole} onChange={(event) => onUpdate({ approverRole: event.target.value as ApprovalNodeData['approverRole'] })}>
        <option>Manager</option>
        <option>HRBP</option>
        <option>Director</option>
      </select>
    </label>
    <label className="form-field">
      <span className="form-label">Auto-approve Threshold</span>
      <input className="form-input" type="number" min="0" value={data.autoApproveThreshold} onChange={(event) => onUpdate({ autoApproveThreshold: Number(event.target.value) })} />
    </label>
  </div>
)
