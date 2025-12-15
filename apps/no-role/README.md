# TODO Application

A modern, responsive TODO application built with React and TypeScript.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage using localStorage
- ✅ Task statistics
- ✅ Clean, modern UI with gradient design

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

1. **Add a Task**: Type your task in the input field and click "Add Task" or press Enter
2. **Complete a Task**: Click the checkbox next to any task to mark it as complete
3. **Delete a Task**: Click the "Delete" button to remove a task
4. **Filter Tasks**: Use the filter buttons to view All, Active, or Completed tasks
5. **Persistence**: All tasks are automatically saved to your browser's local storage

## Project Structure

```
src/
├── components/       # React components
│   ├── AddTodo.tsx  # Form for adding new tasks
│   ├── TodoItem.tsx # Individual task item
│   ├── TodoList.tsx # List of tasks with filtering
│   └── FilterBar.tsx # Filter controls
├── hooks/           # Custom React hooks
│   └── useLocalStorage.ts # Local storage persistence
├── types/           # TypeScript type definitions
│   └── Todo.ts      # Todo and Filter types
├── App.tsx          # Main application component
├── App.css          # Application styles
└── main.tsx         # Application entry point
```

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3 with modern gradients
- Local Storage API