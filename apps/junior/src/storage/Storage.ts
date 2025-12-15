import fs from 'fs';
import path from 'path';
import { Task } from '../types/Task';

export class Storage {
  private filePath: string;

  constructor(fileName: string = 'todos.json') {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir);
    }
    this.filePath = path.join(dataDir, fileName);
    this.initializeFile();
  }

  private initializeFile(): void {
    if (!fs.existsSync(this.filePath)) {
      this.save([]);
    }
  }

  load(): Task[] {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      const tasks = JSON.parse(data);
      return tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  }

  save(tasks: Task[]): void {
    try {
      const data = JSON.stringify(tasks, null, 2);
      fs.writeFileSync(this.filePath, data, 'utf-8');
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }
}