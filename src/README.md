# Project Structure

This document describes the clean, organized structure of the HR Workflow Designer project.

## Directory Structure

```
src/
├── api/                    # API client and mock handlers
│   ├── client.ts          # API client functions
│   └── mocks/
│       └── handlers.ts    # MSW mock service worker handlers
│
├── components/            # React components
│   ├── flow/              # Flow canvas related components
│   │   ├── FlowCanvas.tsx      # Main flow canvas component
│   │   └── SidebarNodes.tsx     # Sidebar for adding nodes
│   ├── nodes/             # Node type definitions
│   │   └── CustomNodes.tsx     # Custom node components
│   └── panels/            # Sidebar panels
│       ├── NodeEditPanel.tsx   # Node editing form
│       └── SandboxPanel.tsx   # Workflow simulation panel
│
├── contexts/              # React contexts
│   └── SelectedNodeContext.tsx  # Context for selected node state
│
├── constants/            # Application constants
│   └── nodeDefaults.ts   # Default node configurations
│
├── hooks/                # Custom React hooks (empty, ready for future use)
│
├── types/                # TypeScript type definitions
│   └── index.ts         # Node type definitions and interfaces
│
├── utils/                # Utility functions
│   └── graph.ts         # Graph validation and serialization utilities
│
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles
```

## Key Features

- **Organized Components**: Components are grouped by functionality (flow, nodes, panels)
- **Separation of Concerns**: API, types, constants, and utilities are separated
- **Scalable Structure**: Easy to add new features without cluttering
- **Type Safety**: Centralized type definitions in `types/`
- **Reusable Constants**: Node defaults and configurations in `constants/`

## File Naming Conventions

- Components: PascalCase (e.g., `FlowCanvas.tsx`)
- Utilities: camelCase (e.g., `graph.ts`)
- Types: camelCase (e.g., `index.ts`)
- Constants: camelCase (e.g., `nodeDefaults.ts`)

