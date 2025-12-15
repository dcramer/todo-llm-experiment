import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'tasks.json');

export class TaskStorage {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  async load() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      this.tasks = parsed.tasks || [];
      this.nextId = parsed.nextId || 1;
    } catch (error) {
      this.tasks = [];
      this.nextId = 1;
    }
    return this;
  }

  async save() {
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify({ tasks: this.tasks, nextId: this.nextId }, null, 2)
    );
  }

  async addTask(title, description = '') {
    const task = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    this.tasks.push(task);
    await this.save();
    return task;
  }

  async completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      throw new Error(`Task with ID ${id} not found`);
    }
    if (task.completed) {
      throw new Error(`Task with ID ${id} is already completed`);
    }
    task.completed = true;
    task.completedAt = new Date().toISOString();
    await this.save();
    return task;
  }

  async deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error(`Task with ID ${id} not found`);
    }
    const [deleted] = this.tasks.splice(index, 1);
    await this.save();
    return deleted;
  }

  getTasks(filter = 'all') {
    switch (filter) {
      case 'completed':
        return this.tasks.filter(t => t.completed);
      case 'pending':
        return this.tasks.filter(t => !t.completed);
      case 'all':
      default:
        return this.tasks;
    }
  }

  getTask(id) {
    return this.tasks.find(t => t.id === id);
  }
}