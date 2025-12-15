# Berkeley TODO Application

A clean and functional TODO application built with React and TypeScript.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage using localStorage
- ✅ Clean, modern UI with responsive design

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at http://localhost:5173

### Production Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS3 with modern styling

## Project Structure

```
src/
├── components/
│   ├── AddTodo.tsx      # Form for adding new tasks
│   ├── TodoItem.tsx     # Individual todo item component
│   ├── TodoList.tsx     # List container for todos
│   └── FilterBar.tsx    # Filter controls
├── hooks/
│   └── useLocalStorage.ts # Custom hook for localStorage
├── types/
│   └── Todo.ts          # TypeScript interfaces
├── App.tsx              # Main app component
├── App.css              # Application styles
└── main.tsx             # Entry point
```