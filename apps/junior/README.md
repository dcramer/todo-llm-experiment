# TODO Application

A simple command-line TODO application built with TypeScript.

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- List all tasks
- Filter tasks by status (active/completed)
- Persistent storage using JSON file

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build the application:
```bash
npm run build
```

3. Run the application:
```bash
npm start
```

## Development

Run in development mode with hot reload:
```bash
npm run dev
```

## Usage

The application provides an interactive CLI menu with the following options:

1. Add a new task
2. List all tasks
3. List active tasks
4. List completed tasks
5. Mark task as complete
6. Mark task as incomplete
7. Delete a task
8. Exit

Tasks are automatically saved to `data/todos.json` and persist between sessions.