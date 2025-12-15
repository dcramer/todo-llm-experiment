# TODO CLI Application

A simple command-line TODO application built with Node.js that allows you to manage tasks efficiently.

## Features

- Add new tasks with optional descriptions
- Mark tasks as completed
- Delete tasks
- List all tasks with filtering options (all, completed, pending)
- Persistent storage using JSON file
- Beautiful CLI interface with colors and tables

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make the application executable (optional):
```bash
chmod +x index.js
```

## Usage

### Add a new task
```bash
node index.js add "Task title" "Optional description"
# Example:
node index.js add "Buy groceries" "Milk, bread, eggs"
```

### List tasks
```bash
# List all tasks
node index.js list

# List only completed tasks
node index.js list completed

# List only pending tasks
node index.js list pending
```

### Complete a task
```bash
node index.js complete <task-id>
# Example:
node index.js complete 1
```

### Delete a task
```bash
node index.js delete <task-id>
# Example:
node index.js delete 2
```

### Show task details
```bash
node index.js show <task-id>
# Example:
node index.js show 1
```

### Get help
```bash
node index.js --help
```

## Data Storage

Tasks are stored in a `tasks.json` file in the application directory. This file is automatically created when you add your first task.

## Requirements

- Node.js version 14.0.0 or higher

## Quick Start Example

```bash
# Install dependencies
npm install

# Add some tasks
node index.js add "Learn Node.js"
node index.js add "Build TODO app" "Create a CLI-based task manager"
node index.js add "Write documentation"

# View all tasks
node index.js list

# Complete a task
node index.js complete 1

# View pending tasks only
node index.js list pending
```