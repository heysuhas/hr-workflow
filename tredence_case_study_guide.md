# 🧩 Tredence Full Stack Intern — Case Study Guide
### HR Workflow Designer Module (React + React Flow)

> **Time budget:** 4–6 hours | **Stack:** React + TypeScript + React Flow + Vite/Next.js  
> **Goal:** A functional, architecturally clean prototype — not a pixel-perfect product.

---

## 📦 What You're Submitting

| Deliverable | Description |
|---|---|
| GitHub Repo / ZIP | Full source code, runnable locally |
| `README.md` | Architecture, design decisions, run instructions |
| Working App | Drag-drop canvas, node forms, mock API, sandbox panel |

---

## ✅ Core Deliverables Checklist

### 1. Workflow Canvas (React Flow)
- [ ] Drag nodes from a **sidebar** onto the canvas
- [ ] Connect nodes with **edges**
- [ ] **Select** a node to open its edit form
- [ ] **Delete** nodes and edges
- [ ] Auto-validate: Start Node must exist and be first

### 2. Node Types (5 total)

| Node | Key Fields |
|---|---|
| **Start** | Title, optional metadata (key-value pairs) |
| **Task** | Title\*, Description, Assignee, Due Date, custom fields (key-value) |
| **Approval** | Title, Approver Role (Manager/HRBP/Director), Auto-approve threshold (number) |
| **Automated Step** | Title, Action (from mock API), Dynamic action params |
| **End** | End Message, Summary Flag (boolean toggle) |

### 3. Mock API Layer
- [ ] `GET /automations` → returns list of automated actions with param definitions
- [ ] `POST /simulate` → accepts workflow JSON, returns step-by-step mock execution log
- Use **MSW (Mock Service Worker)** or simple local JSON mocks — no real server needed

### 4. Workflow Testing / Sandbox Panel
- [ ] Serialize the full graph
- [ ] Call `POST /simulate`
- [ ] Display a step-by-step execution log (text or timeline)
- [ ] Validate: missing connections, disconnected nodes, cycles

---

## 🗂️ Recommended Folder Structure

```
src/
├── components/
│   ├── canvas/
│   │   ├── WorkflowCanvas.tsx       # ReactFlow wrapper
│   │   ├── NodeSidebar.tsx          # Drag source panel
│   │   └── CanvasControls.tsx       # Zoom, fit-view buttons
│   ├── nodes/
│   │   ├── StartNode.tsx
│   │   ├── TaskNode.tsx
│   │   ├── ApprovalNode.tsx
│   │   ├── AutomatedStepNode.tsx
│   │   ├── EndNode.tsx
│   │   └── index.ts                 # nodeTypes map export
│   ├── forms/
│   │   ├── NodeFormPanel.tsx        # Container — renders the right form
│   │   ├── StartForm.tsx
│   │   ├── TaskForm.tsx
│   │   ├── ApprovalForm.tsx
│   │   ├── AutomatedStepForm.tsx
│   │   └── EndForm.tsx
│   ├── sandbox/
│   │   └── SandboxPanel.tsx         # Simulate + execution log
│   └── shared/
│       ├── KeyValueEditor.tsx        # Reusable key-value pair input
│       └── DynamicParamFields.tsx    # Renders action params dynamically
├── hooks/
│   ├── useWorkflow.ts               # Node/edge CRUD, graph state
│   ├── useNodeSelection.ts          # Selected node + form open/close
│   └── useSimulate.ts               # Sandbox API call + result state
├── api/
│   ├── mocks/
│   │   ├── handlers.ts              # MSW handlers
│   │   └── automations.ts           # Mock automation data
│   └── workflowApi.ts               # Typed API call functions
├── types/
│   └── workflow.ts                  # All node/edge/form TypeScript interfaces
├── store/
│   └── workflowStore.ts             # Zustand store (if using global state)
└── App.tsx
```

---

## 🏗️ Architecture & Design Decisions

### State Management
- Keep **React Flow state** (nodes, edges) in a single `useWorkflow` hook using `useNodesState` / `useEdgesState` from React Flow.
- Keep **form state** local to each form component — don't over-centralize.
- Use **Zustand** (lightweight) if state sharing between canvas and sandbox gets complex. Avoid Redux for a 4–6 hour build.

### Node Form Pattern
The `NodeFormPanel` is the single entry point — it receives the selected node and renders the correct form:

```tsx
// NodeFormPanel.tsx
const formMap = {
  start: StartForm,
  task: TaskForm,
  approval: ApprovalForm,
  automatedStep: AutomatedStepForm,
  end: EndForm,
};

export const NodeFormPanel = ({ node, onUpdate }) => {
  const Form = formMap[node.type];
  return <Form data={node.data} onUpdate={(updated) => onUpdate(node.id, updated)} />;
};
```

This pattern means adding a new node type = adding one form component + one entry to the map. **Evaluators will notice this.**

### Custom Node Pattern (React Flow)
Each node component receives `data` and `selected` props from React Flow:

```tsx
// TaskNode.tsx
export const TaskNode = ({ data, selected }: NodeProps<TaskNodeData>) => (
  <div className={`node task-node ${selected ? 'selected' : ''}`}>
    <Handle type="target" position={Position.Top} />
    <div className="node-header">📋 {data.title || 'Task'}</div>
    <div className="node-sub">{data.assignee || 'Unassigned'}</div>
    <Handle type="source" position={Position.Bottom} />
  </div>
);
```

Register all custom nodes in a `nodeTypes` object and pass it to `<ReactFlow nodeTypes={nodeTypes} />` — **outside the component render**, otherwise React Flow re-renders on every change.

### Mock API with MSW

```ts
// api/mocks/handlers.ts
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/automations', () =>
    HttpResponse.json([
      { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
      { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
    ])
  ),
  http.post('/simulate', async ({ request }) => {
    const workflow = await request.json();
    // Build a mock step log from the workflow nodes
    const steps = workflow.nodes.map((n, i) => ({
      step: i + 1,
      nodeId: n.id,
      type: n.type,
      status: 'completed',
      message: `Executed: ${n.data.title || n.type}`,
    }));
    return HttpResponse.json({ success: true, steps });
  }),
];
```

### Graph Validation Logic

```ts
// Inside useSimulate.ts or a validate util
export const validateWorkflow = (nodes, edges) => {
  const errors = [];
  const startNodes = nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) errors.push('Workflow must have a Start node.');
  if (startNodes.length > 1) errors.push('Only one Start node is allowed.');

  const endNodes = nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) errors.push('Workflow must have an End node.');

  // Check for disconnected nodes (no edges in or out, except start/end)
  nodes.forEach(node => {
    const hasEdge = edges.some(e => e.source === node.id || e.target === node.id);
    if (!hasEdge) errors.push(`Node "${node.data.title || node.id}" is disconnected.`);
  });

  return errors;
};
```

---

## 📝 README.md Template

Your README is evaluated directly. Use this structure:

```md
# HR Workflow Designer

## Overview
A visual drag-and-drop HR workflow builder built with React, TypeScript, and React Flow.

## Tech Stack
- React 18 + TypeScript
- React Flow (v11)
- Vite
- MSW (Mock Service Worker) for API mocking
- Tailwind CSS
- Zustand (state management)

## Getting Started
\`\`\`bash
npm install
npm run dev
\`\`\`

## Architecture
- **`/components/canvas`** — ReactFlow wrapper and sidebar
- **`/components/nodes`** — Custom node renderers per type
- **`/components/forms`** — Node config forms, rendered by NodeFormPanel
- **`/components/sandbox`** — Workflow simulator panel
- **`/hooks`** — Custom hooks: useWorkflow, useNodeSelection, useSimulate
- **`/api`** — MSW mock handlers and typed API functions
- **`/types`** — Shared TypeScript interfaces

## Design Decisions
- `nodeTypes` is defined outside React component scope to avoid unnecessary re-renders (React Flow requirement).
- NodeFormPanel uses a type→component map for open/closed extensibility.
- Validation runs client-side before calling /simulate, giving instant feedback.
- Zustand is used for cross-component workflow state; local useState for form fields.

## What's Implemented
- [x] All 5 node types with custom renderers
- [x] Node config forms with full field sets
- [x] Drag from sidebar, connect, delete
- [x] Mock API (GET /automations, POST /simulate)
- [x] Sandbox panel with step log and validation
- [x] Dynamic param fields in AutomatedStep form

## What I'd Add With More Time
- [ ] Export/Import workflow as JSON
- [ ] Visual validation errors on nodes (red border)
- [ ] Undo/Redo (React Flow has built-in history hooks)
- [ ] Auto-layout (Dagre or ELK)
- [ ] Node templates / presets
```

---

## ⭐ Extra Credit Features (Bonus — Do These If Time Allows)

Ranked by **impact vs effort**:

| Feature | Why It Impresses | Effort |
|---|---|---|
| **Visual validation errors on nodes** | Red border/icon on invalid nodes — shows graph reasoning | Low |
| **Export / Import JSON** | One button each, `JSON.stringify` the nodes+edges | Low |
| **Mini-map** | Single line — `<MiniMap />` from React Flow | Trivial |
| **Zoom controls** | `<Controls />` from React Flow | Trivial |
| **Undo / Redo** | Use `useUndoable` or React Flow's snapshot pattern | Medium |
| **Auto-layout (Dagre)** | `dagre` npm package + layout utility function | Medium |
| **Node version history** | Store edit history per node in Zustand | High |

### Quick Wins (definitely do these)
```tsx
// Add to WorkflowCanvas.tsx — free polish
import { MiniMap, Controls, Background } from 'reactflow';

<ReactFlow ...>
  <Background variant="dots" gap={16} size={1} />
  <Controls />
  <MiniMap nodeColor={(n) => nodeColorMap[n.type]} />
</ReactFlow>
```

---

## 🎨 UI / Theme Tips

Reference the Tredence UI screenshot — it uses a **dark sidebar + light canvas** layout with a clean card-style node design. Key things to match:

- **Color palette**: Dark nav (`#1a1a2e` range), white canvas, orange/amber accents for active states
- **Node cards**: Rounded corners, subtle shadow, icon + title + subtext layout
- **Sidebar**: Draggable node type pills/cards with icons
- **Form panel**: Right-side slide-in panel (not a modal) — keeps the canvas visible
- **Sandbox**: Bottom panel or right panel with a timeline/log style output

Use **Tailwind CSS** — it's explicitly listed in the JD as preferred. Keep class names semantic.

---

## ⚡ Time Management (4–6 hour split)

| Phase | Time | Focus |
|---|---|---|
| Setup + types | 30 min | Vite/Next.js, React Flow install, define all TS interfaces first |
| Canvas + nodes | 60 min | Custom node components, sidebar drag-to-canvas |
| Forms | 75 min | All 5 forms, KeyValueEditor, DynamicParamFields |
| Mock API + hooks | 45 min | MSW setup, `useWorkflow`, `useSimulate` |
| Sandbox panel | 30 min | Serialize, POST, render log, validation errors |
| Polish + README | 30 min | Tailwind cleanup, README, commit |

**Tip:** Define all TypeScript interfaces in `/types/workflow.ts` first. This forces you to think through the data model before writing components and prevents rewrites.

---

## 🔑 Things Evaluators Specifically Look For

1. **`nodeTypes` defined outside component** — Shows you read the React Flow docs properly
2. **Type-safe node data** — `NodeProps<TaskNodeData>` generics, not `any`
3. **NodeFormPanel dispatch pattern** — Extensible to new node types without touching existing code
4. **Validation before simulate** — Shows you think about graph correctness
5. **Clean hook separation** — Canvas logic in `useWorkflow`, not dumped in `App.tsx`
6. **README quality** — They literally list "Communication" as an assessment criterion

---

## 🚫 Common Mistakes to Avoid

- ❌ Defining `nodeTypes` inside the component (causes infinite re-renders)
- ❌ Using `any` for node data types
- ❌ Putting all state in one giant `App.tsx`
- ❌ Skipping MSW — inline hardcoded data with no abstraction layer looks lazy
- ❌ No TypeScript generics on forms (use `React.FC<{ data: TaskNodeData; onUpdate: ... }>`)
- ❌ Forgetting edge validation — a workflow with no edges is invalid

---

## 📌 Quick Install Reference

```bash
# Scaffold
npm create vite@latest hr-workflow -- --template react-ts
cd hr-workflow

# Core
npm install reactflow

# Styling
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# State
npm install zustand

# Mock API
npm install msw --save-dev
npx msw init public/

# Bonus: auto-layout
npm install dagre @types/dagre
```

---

> **Bottom line:** The evaluators want to see that you can architect, not just code. Clean folder structure + typed interfaces + extensible form pattern + a working sandbox will score higher than a flashy UI with messy internals. Ship the core well, then add bonus features.
