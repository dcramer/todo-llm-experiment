import { Task } from '../types/Task';
import { Storage } from '../storage/Storage';

export class TodoService {
  private tasks: Task[] = [];
  private storage: Storage;

  constructor() {
    this.storage = new Storage();
    this.loadTasks();
  }

  private loadTasks(): void {
    this.tasks = this.storage.load();
  }

  private saveTasks(): void {
    this.storage.save(this.tasks);
  }

  private generateId(): string {
    return Date.now().toString();
  }

  addTask(title: string): Task {
    const newTask: Task = {
      id: this.generateId(),
      title,
      completed: false,
      createdAt: new Date()
    };
    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  deleteTask(id: string): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      this.saveTasks();
      return true;
    }
    return false;
  }

  markComplete(id: string): boolean {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = true;
      this.saveTasks();
      return true;
    }
    return false;
  }

  markIncomplete(id: string): boolean {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = false;
      this.saveTasks();
      return true;
    }
    return false;
  }

  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  getActiveTasks(): Task[] {
    return this.tasks.filter(task => !task.completed);
  }

  getCompletedTasks(): Task[] {
    return this.tasks.filter(task => task.completed);
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }
}