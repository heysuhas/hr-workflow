import { NodeSidebar } from './components/canvas/NodeSidebar'
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas'
import { NodeFormPanel } from './components/forms/NodeFormPanel'
import { SandboxPanel } from './components/sandbox/SandboxPanel'
import { useNodeSelection } from './hooks/useNodeSelection'

const App = () => {
  const { selectedNode } = useNodeSelection()

  return (
    <main className="app-shell">
      <NodeSidebar />
      <div className="workspace">
        <WorkflowCanvas />
        <SandboxPanel />
      </div>
      <NodeFormPanel node={selectedNode} />
    </main>
  )
}

export default App
