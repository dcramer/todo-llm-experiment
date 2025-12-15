import fs from 'fs';
import path from 'path';
import { Todo } from './types';

const DATA_FILE = path.join(__dirname, '../data/todos.json');
const DATA_DIR = path.dirname(DATA_FILE);

export class TodoStorage {
  constructor() {
    this.ensureDataFile();
  }

  private ensureDataFile(): void {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      this.saveTodos([]);
    }
  }

  getTodos(): Todo[] {
    try {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading todos:', error);
      return [];
    }
  }

  saveTodos(todos: Todo[]): void {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  }

  addTodo(todo: Todo): void {
    const todos = this.getTodos();
    todos.push(todo);
    this.saveTodos(todos);
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | null {
    const todos = this.getTodos();
    const index = todos.findIndex(todo => todo.id === id);
    
    if (index === -1) {
      return null;
    }

    todos[index] = { ...todos[index], ...updates, updatedAt: new Date() };
    this.saveTodos(todos);
    return todos[index];
  }

  deleteTodo(id: string): boolean {
    const todos = this.getTodos();
    const filteredTodos = todos.filter(todo => todo.id !== id);
    
    if (todos.length === filteredTodos.length) {
      return false;
    }

    this.saveTodos(filteredTodos);
    return true;
  }
}