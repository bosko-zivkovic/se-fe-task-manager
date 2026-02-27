# Task Manager — Kanban Board

A responsive Task Manager built with **React**, **TypeScript**, and **Tailwind CSS** featuring drag-and-drop Kanban board functionality.

## Run locally

### Prerequisites

- Node.js (recommended: LTS)
- yarn

### Install

```bash
yarn install
```

### Start dev server

```bash
yarn run dev
```

Then open the URL printed in your terminal (typically `http://localhost:8080`).

### Build & preview production

```bash
yarn run build
yarn run preview
```

### Deployment

Vercel

## Features

- **Kanban Board** — Three stages: Pending, In Progress, Completed
- **Drag & Drop** — Move tasks between columns and reorder within columns (`@hello-pangea/dnd`)
- **CRUD** — Add, edit, delete tasks via modal dialogs with validation

### Bonus Points

- **Persistence** — `localStorage` with automatic save
- **Cross-Tab Sync** — `storage` event listener keeps all tabs in sync
- **Responsive** — Grid on desktop, stacked on mobile

## Architecture

| Layer       | Implementation                     |
| ----------- | ---------------------------------- |
| State       | Context API + `useReducer`         |
| Persistence | `useEffect` → `localStorage`       |
| Cross-Tab   | `storage` event → `HYDRATE` action |
| DnD         | `@hello-pangea/dnd`                |

### Components

- `TaskBoard` — DragDropContext orchestrator
- `TaskColumn` — Droppable column per stage
- `TaskCard` — Draggable card with edit/delete
- `TaskModal` — Add/Edit form
- `DeleteConfirmDialog` — Confirmation dialog

## Tech Stack

React 18 · TypeScript · Tailwind CSS · shadcn/ui · @hello-pangea/dnd · date-fns · Vite
