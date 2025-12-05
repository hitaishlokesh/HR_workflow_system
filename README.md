# HR Workflow Designer (Prototype)

## Overview
Prototype HR workflow designer using React + React Flow + TypeScript.
Features:
- Add nodes (Start, Task, Approval, Automated, End)
- Connect nodes with edges
- Select a node and edit dynamic form fields
- Mock API (MSW) with `/automations` and `/simulate`
- Sandbox panel to simulate execution with basic validation (start node present, cycle detection).

## Run (dev)
1. npm install
2. npm run dev
3. Open http://localhost:5173

MSW runs automatically in dev to intercept `/automations` and `/simulate`.

## Design notes
- `src/components/FlowCanvas.tsx` encapsulates React Flow state.
- Node forms emit `update-node` events; `FlowCanvas` listens and updates nodes (pragmatic for prototype).
- Node forms use `react-hook-form` for controlled inputs and easy validation/extension.
- Mock API implemented with MSW; `/simulate` returns a step-by-step log produced by traversing the graph.
- Graph validation includes: presence of a Start node, cycle detection, and isolated node detection.

## Next steps
- Add drag-and-drop from the sidebar into the canvas
- Replace global events with proper context/state
- Richer simulation semantics (approvals, branching)
- Export/Import JSON, Undo/Redo, Node templates
