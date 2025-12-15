# Todo Application

A modern, responsive TODO application built with React, TypeScript, and Tailwind CSS.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage using localStorage
- ✅ Responsive design
- ✅ Type-safe with TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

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

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
src/
├── components/       # React components
│   ├── AddTodo.tsx  # Form for adding new todos
│   ├── TodoItem.tsx # Individual todo item
│   ├── TodoList.tsx # List of todos
│   └── FilterButtons.tsx # Filter controls
├── contexts/        # React contexts
│   └── TodoContext.tsx # Todo state management
├── types/           # TypeScript types
│   └── Todo.ts      # Todo type definitions
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
└── index.css        # Tailwind CSS imports
```

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Context API** - State management
- **localStorage** - Data persistence