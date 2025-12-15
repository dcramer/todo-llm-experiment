# Linear Todo App

A modern, responsive todo application built with React and TypeScript.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage using localStorage
- ✅ Responsive design with beautiful gradient UI
- ✅ Real-time task counter

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript type checking

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3 with gradient designs

## Architecture

The application follows a component-based architecture:

- **App.tsx**: Main component managing state and business logic
- **Components**:
  - `AddTodo`: Form for adding new tasks
  - `TodoList`: Container for displaying tasks
  - `TodoItem`: Individual task display with actions
  - `FilterBar`: Task filtering controls
- **Hooks**:
  - `useLocalStorage`: Custom hook for persistent storage
- **Types**:
  - Type definitions for Todo items and filters

## Data Persistence

Tasks are automatically saved to browser localStorage and will persist across sessions.