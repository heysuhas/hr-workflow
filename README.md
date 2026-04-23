# HR Workflow Designer

## Overview
A visual drag-and-drop HR workflow builder built with React, TypeScript, React Flow, MSW, Zustand, and Tailwind CSS. It lets users compose HR process graphs, configure every node type, validate graph correctness, simulate execution through a mock API, and export/import workflow JSON.

## Reference Screenshot
![HR Workflow Designer](./screenshots/workflow-desktop.png)

## Tech Stack
- React + TypeScript + Vite
- React Flow for the node canvas
- MSW for mocked `GET /automations` and `POST /simulate`
- Zustand for shared workflow state
- Tailwind CSS for the application UI
- Dagre for bonus auto-layout
- Lucide React for accessible interface icons

## Getting Started
```bash
npm install
npm run dev
```

Build check:
```bash
npm run build
```

## Architecture
- `src/components/canvas` contains the React Flow wrapper, draggable sidebar, and canvas toolbar.
- `src/components/nodes` contains custom renderers for Start, Task, Approval, Automated Step, and End nodes. The `nodeTypes` map is defined outside component render scope.
- `src/components/forms` contains one form per node type and a `NodeFormPanel` dispatcher.
- `src/components/shared` contains reusable key-value and dynamic automation parameter editors.
- `src/components/sandbox` contains the validation/simulation panel and execution timeline.
- `src/hooks` wraps workflow state, node selection, and simulation behavior.
- `src/store/workflowStore.ts` owns graph CRUD, selection, validation marking, JSON import, and auto-layout.
- `src/api` contains typed API functions and MSW mock handlers.
- `src/types/workflow.ts` centralizes the graph, node-data, API, and validation interfaces.
- `src/utils` contains graph validation, execution ordering, layout, and ID helpers.

## Design Decisions
- React Flow graph state is centralized in Zustand so the canvas, form panel, sandbox, and toolbar can coordinate without prop drilling.
- Forms remain focused and type-specific. `NodeFormPanel` dispatches by node type, so adding a new node type means adding one renderer, one form, and one map entry.
- The mock API is accessed through typed functions instead of inline constants, keeping the frontend close to a real integration boundary.
- Validation runs before simulation and also marks invalid nodes visually with red borders and warning icons.
- The graph validator checks for Start/End requirements, invalid Start/End edge direction, missing incoming/outgoing connections, disconnected nodes, and cycles.
- Auto-layout is implemented with Dagre as a medium-effort extra-credit feature.

## What's Implemented
- [x] Drag nodes from the sidebar onto the canvas
- [x] Connect nodes with edges
- [x] Select nodes and edit full node-specific forms
- [x] Delete selected nodes and connected edges
- [x] All five node types with typed data models and custom renderers
- [x] Dynamic automation actions loaded from `GET /automations`
- [x] `POST /simulate` mock endpoint with ordered execution logs
- [x] Sandbox validation and step-by-step timeline output
- [x] Visual validation errors on nodes
- [x] Export/import workflow JSON
- [x] Mini-map, zoom controls, background grid, and fit-view
- [x] Auto-layout with Dagre

## What I'd Add With More Time
- [ ] Undo/redo with a graph snapshot history
- [ ] Branch condition rules on edges
- [ ] Persisted workflow templates
- [ ] Richer simulation branches for approvals and failed automated steps
- [ ] Collaborative comments and node ownership
