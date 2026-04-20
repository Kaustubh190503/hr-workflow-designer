# HR Workflow Designer

A visual, drag-and-drop HR workflow builder — **Tredence Studio Full Stack Internship Case Study**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No auth or env vars needed.

---

## Features

- **Visual canvas** — React Flow drag-and-drop workflow editor with minimap & controls
- **5 custom node types** — Start, Task, Approval, Automated Step, End
- **Per-node config forms** — Dynamic, type-safe editing panel per node type
- **Mock API** — `/api/automations` (GET) and `/api/simulate` (POST) via Next.js Route Handlers
- **Simulation sandbox** — Animated step-by-step execution log with graph validation (cycles, disconnected nodes, missing start/end)
- **Export JSON** — Serialise entire workflow as downloadable JSON

---

## Architecture

```
hr-workflow-designer/
├── app/
│   ├── api/
│   │   ├── automations/route.ts   # GET /api/automations
│   │   └── simulate/route.ts      # POST /api/simulate
│   ├── layout.tsx
│   ├── page.tsx                   # Root — composes all panels
│   └── globals.css
├── types/
│   └── workflow.ts                # TypeScript interfaces & discriminated union
├── lib/
│   └── mockApi.ts                 # Mock data + BFS simulation engine + cycle detection
├── hooks/
│   ├── useWorkflowStore.ts        # Zustand store — nodes, edges, selection
│   ├── useAutomations.ts          # Fetch & cache automation actions
│   └── useSimulation.ts           # POST workflow → step-by-step result
└── components/
    ├── WorkflowCanvas.tsx         # ReactFlow canvas
    ├── nodes/
    │   ├── BaseNode.tsx           # Shared node shell: handles, selection, click
    │   └── NodeTypes.tsx          # 5 typed node components
    ├── forms/
    │   └── NodeConfigForm.tsx     # Dispatcher + per-type controlled forms
    └── panels/
        ├── NodeSidebar.tsx        # Left — add nodes
        ├── ConfigPanel.tsx        # Right — edit selected node
        ├── SimulationPanel.tsx    # Modal — run & view simulation
        └── Toolbar.tsx            # Top — Export + Test actions
```

---

## Key Design Decisions

**Zustand over Context** — selector-based subscriptions prevent unnecessary re-renders in a canvas with many nodes. Zero provider boilerplate.

**Discriminated union types** — `WorkflowNodeData` is a tagged union on `type`. The `NodeConfigForm` dispatcher switches on `data.type` to render the correct sub-form, making adding new node types a ~10 line change.

**Separated mock layer** — `lib/mockApi.ts` contains pure functions with simulated latency. Route handlers are thin wrappers. Replacing with a real backend means only touching `mockApi.ts`.

**BFS simulation** — The simulate endpoint does a real topological traversal, validates the graph (cycles via DFS, disconnected nodes, missing terminals), then generates contextual step messages per node type.

**Controlled forms → Zustand** — No local form state. Each sub-form calls `updateNodeData(nodeId, patch)` directly, so the canvas node re-renders in real-time as you type.

---

## Validation

| Rule | Detail |
|------|--------|
| Start node required | Exactly 1 |
| End node required | At least 1 |
| No disconnected nodes | All non-terminal nodes must connect |
| No cycles | DFS path tracking |

---

## What I'd Add with More Time

1. True drag-from-sidebar (onDragStart/onDrop with cursor placement)
2. Undo/Redo via Zustand `temporal` middleware (zundo)
3. Auto-layout with Dagre.js
4. Visual validation errors shown on nodes
5. Import JSON (reverse of Export)
6. Persistent storage (localStorage or FastAPI + PostgreSQL)
7. Node templates that pre-populate the canvas
8. E2E tests with Cypress/Playwright
9. Storybook for component documentation

---

## Tech Stack

| | |
|-|-|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Canvas | @xyflow/react v12 |
| State | Zustand |
| Styling | Tailwind CSS v4 |
| Build | Turbopack |
