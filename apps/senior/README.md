# Todo Application

A modern, feature-rich todo application built with React and TypeScript.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage using localStorage
- ✅ Responsive and modern UI

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3 with modern styling

## Project Structure

```
src/
├── components/       # React components
│   ├── TodoItem.tsx
│   ├── TodoList.tsx
│   ├── AddTodo.tsx
│   └── FilterBar.tsx
├── types/           # TypeScript type definitions
│   └── Todo.ts
├── hooks/           # Custom React hooks
│   └── useLocalStorage.ts
├── App.tsx          # Main application component
├── App.css          # Application styles
└── main.tsx         # Application entry point
```