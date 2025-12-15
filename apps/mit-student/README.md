# MIT Todo Application

A full-stack TODO application built with TypeScript, React, and Express.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Persistent storage (survives application restart)
- ✅ Real-time UI updates
- ✅ Responsive design

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Backend**: Express.js with TypeScript
- **Storage**: JSON file persistence
- **Build Tool**: Vite
- **Styling**: Custom CSS with gradient design

## Installation

```bash
npm install
```

## Running the Application

Start both frontend and backend servers:

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3001
- Frontend dev server on http://localhost:3000

## API Endpoints

- `GET /api/todos` - Get all todos (optional query param: ?status=completed|active)
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Project Structure

```
mit-student/
├── server/          # Backend Express server
│   ├── index.ts     # Main server file
│   ├── storage.ts   # File-based storage
│   └── types.ts     # TypeScript interfaces
├── src/             # Frontend React app
│   ├── components/  # React components
│   ├── App.tsx      # Main app component
│   └── types.ts     # Frontend types
└── data/            # Persistent storage
    └── todos.json   # Todo data file
```

## Architecture Decisions

1. **File-based storage**: Simple JSON file persistence for easy deployment and no database dependencies
2. **TypeScript**: Type safety across frontend and backend
3. **Component-based UI**: Modular React components for maintainability
4. **RESTful API**: Standard HTTP methods for CRUD operations
5. **Concurrent development**: Both servers run simultaneously for efficient development