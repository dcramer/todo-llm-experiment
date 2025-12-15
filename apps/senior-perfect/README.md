# TODO Application

A full-stack TODO application built with React, TypeScript, Express, and SQLite.

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Filter tasks by status (All, Active, Completed)
- Persistent storage with SQLite
- Clean, modern UI

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

This will start both the backend server (port 3001) and frontend dev server (port 3000).

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: SQLite3
- **Styling**: CSS3

## Project Structure

```
├── server/           # Backend API
│   └── index.ts      # Express server with SQLite
├── src/              # Frontend React app
│   ├── components/   # React components
│   ├── App.tsx       # Main app component
│   ├── types.ts      # TypeScript types
│   └── *.css         # Styles
├── todos.db          # SQLite database (auto-created)
└── package.json      # Dependencies and scripts
```