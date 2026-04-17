# Mini Kanban Board

A Trello-like Kanban board built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. Manage tasks across workflow stages with drag-and-drop support, persistent storage, and a polished UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

## ✨ Features

### Core
- **Create Cards** — Add tasks with title and description; new cards land in the Pending column
- **View Board** — Three columns: Pending, In Progress, Completed
- **Move Cards** — Drag & drop cards between columns or reorder within a column
- **Edit Cards** — Inline edit title and description via modal
- **Delete Cards** — Delete with an inline confirmation prompt (no browser alerts)

### Bonus
- **Drag & Drop** — Powered by `@hello-pangea/dnd` for smooth cross-column and intra-column reordering
- **Data Persistence** — Tasks are saved to `localStorage` via Zustand's `persist` middleware
- **Search / Filter** — Real-time search across task titles and descriptions
- **Loading Skeletons** — Skeleton UI while the store hydrates from localStorage
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Timestamps** — Each card shows relative creation time (e.g. "5m ago")

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 (Functional Components) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| State Management | Zustand (with localStorage persistence) |
| Drag & Drop | @hello-pangea/dnd |
| Icons | Lucide React |

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles & Tailwind import
│   ├── layout.tsx           # Root layout (Server Component)
│   ├── page.tsx             # Home page (renders Board)
│   └── global-error.tsx     # Global error boundary
├── components/
│   └── kanban/
│       ├── Board.tsx        # Main board with DnD context & search
│       ├── Column.tsx       # Droppable column component
│       ├── TaskCard.tsx     # Draggable task card component
│       └── TaskModal.tsx    # Create/Edit task modal
├── store/
│   └── kanbanStore.ts       # Zustand store with persist middleware
└── types/
    └── kanban.ts            # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/mini-kanban-board.git
cd mini-kanban-board

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🧩 Architecture Decisions

- **Server & Client Components** — `layout.tsx` is a Server Component handling metadata and fonts. `Board.tsx` and its children are Client Components (marked with `"use client"`) since they use React hooks and browser APIs.
- **Zustand + Persist** — Lightweight state management with automatic `localStorage` persistence. A hydration guard prevents SSR/client mismatches.
- **@hello-pangea/dnd** — A maintained fork of `react-beautiful-dnd` with full React 19 compatibility.
- **Inline Delete Confirmation** — Instead of `window.confirm()`, the card shows an inline confirmation UI for a better UX.

## 📄 License

MIT
