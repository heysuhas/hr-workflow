# Project Context: HR Workflow Designer

## What This Project Is
This project is a hackathon-ready implementation of the Tredence Full Stack Intern case study for an HR Workflow Designer module. It is a client-side workflow builder that focuses on architecture quality, type safety, interaction design, and a credible simulation flow rather than backend infrastructure.

The app is meant to demonstrate:
- visual workflow composition
- typed node configuration
- graph validation and reasoning
- clean separation of concerns
- polished UI/UX suitable for evaluator review

## Core Problem Being Solved
HR teams often need to define repeatable workflows for candidate intake, approvals, documentation, and onboarding operations. This project provides a visual builder where a user can:
- drag HR workflow steps onto a canvas
- connect them into a graph
- configure each step through structured forms
- validate whether the graph is logically executable
- run a sandbox simulation to inspect the execution order

## Deliverables Mapping

### 1. Workflow Canvas
Implemented.

Included behavior:
- drag nodes from a left sidebar onto the canvas
- connect nodes with edges in React Flow
- select nodes to open a right-side configuration panel
- delete nodes from the form panel or via selection updates
- delete edges using native React Flow edge interactions
- automatic validation state updates as the graph changes

### 2. Five Node Types
Implemented.

Node types:
- `Start`
- `Task`
- `Approval`
- `Automated Step`
- `End`

Each node type has:
- its own TypeScript data interface
- its own custom renderer
- its own form component

### 3. Mock API Layer
Implemented with MSW.

Endpoints:
- `GET /automations`
- `POST /simulate`

Important note:
The mock API is intentionally mocked because the case study explicitly allows local mocks or MSW instead of a real backend. This is not filler or placeholder work; it is the intended approach for the assignment.

### 4. Workflow Testing / Sandbox Panel
Implemented.

Included behavior:
- serializes the graph
- validates before simulation
- sends data to `POST /simulate`
- renders ordered execution steps
- surfaces graph issues directly in the sandbox and on nodes

## Extra Credit Implemented
Implemented bonus features:
- visual validation errors on nodes
- export workflow JSON
- import workflow JSON
- mini-map
- zoom controls
- background grid
- auto-layout using Dagre

Not implemented:
- undo/redo history
- node version history

## Architecture Summary

### State Management
Shared graph state lives in Zustand:
- `nodes`
- `edges`
- `selectedNodeId`
- `lastValidationErrors`

This is used because the canvas, toolbar, forms, and sandbox all need to coordinate around the same workflow graph.

### Forms
Each node has an isolated form component:
- `StartForm`
- `TaskForm`
- `ApprovalForm`
- `AutomatedStepForm`
- `EndForm`

`NodeFormPanel` acts as the entry point for rendering the right form based on node type.

### Validation
Validation is done on the client through `src/utils/workflowValidation.ts`.

Current checks:
- workflow must contain a Start node
- workflow can only contain one Start node
- workflow must contain at least one End node
- Start cannot have incoming edges
- End cannot have outgoing edges
- non-Start nodes must have incoming connections
- non-End nodes must have outgoing connections
- nodes disconnected from Start are flagged
- cycles are flagged

Validation is not just triggered by a button. It is also refreshed when the workflow graph changes.

### Simulation
The simulation is intentionally lightweight and deterministic:
- execution order is derived from the graph
- MSW returns a step log per node
- the sandbox renders a readable execution timeline

This keeps the app honest to the assignment scope while still feeling like a product prototype.

## UI/UX Direction
The interface follows the case-study guidance:
- dark left sidebar
- light canvas
- right-side slide-in style form panel
- bottom sandbox panel
- clean node cards with icons, accents, and subtle shadows

The UI is meant to feel like a real internal operations tool rather than a marketing page.

## Files That Matter Most
- `src/store/workflowStore.ts`: graph CRUD, selection, validation marking, import/export flow
- `src/utils/workflowValidation.ts`: graph correctness rules
- `src/components/canvas/WorkflowCanvas.tsx`: main React Flow integration
- `src/components/forms/NodeFormPanel.tsx`: typed node editing entry point
- `src/components/sandbox/SandboxPanel.tsx`: simulation UX
- `src/api/mocks/handlers.ts`: mock API behavior
- `src/types/workflow.ts`: shared model contracts

## Assumptions and Tradeoffs
- The assignment explicitly allows mocked APIs, so no real backend was added.
- Simulation is linearized for clarity rather than implementing a full workflow engine.
- The app prioritizes completeness, maintainability, and evaluator readability over exotic abstractions.
- Export/import is plain JSON to keep the workflow portable and easy to demo.

## How To Demo It
Suggested judging demo sequence:
1. Open the app and show the starter workflow with all five node types already represented.
2. Drag in a new node from the sidebar.
3. Select a node and edit its configuration fields.
4. Break the graph intentionally to show automatic validation errors.
5. Fix the graph and run the sandbox simulation.
6. Export the workflow JSON.
7. Import it back or import a modified file.
8. Trigger auto-layout to show extra-credit polish.

## What Is Real vs Mocked
Real:
- UI
- graph state
- drag/drop behavior
- connections
- forms
- validation
- JSON export/import
- auto-layout
- simulation panel

Mocked by design:
- automation catalog API
- workflow simulation API

## Submission Readiness
This repository is intended to be evaluator-ready:
- build passes
- lint passes
- README is customized
- starter scaffold leftovers were removed
- implementation aligns with the deliverables and extra-credit guidance
