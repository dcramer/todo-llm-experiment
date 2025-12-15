import readlineSync from 'readline-sync';
import { TodoService } from './services/TodoService';
import { Display } from './cli/display';

class TodoApp {
  private todoService: TodoService;

  constructor() {
    this.todoService = new TodoService();
  }

  run(): void {
    console.clear();
    console.log('Welcome to TODO Application!');
    
    let running = true;
    while (running) {
      Display.showMenu();
      const choice = readlineSync.question('Enter your choice: ');

      switch (choice) {
        case '1':
          this.addTask();
          break;
        case '2':
          this.listAllTasks();
          break;
        case '3':
          this.listActiveTasks();
          break;
        case '4':
          this.listCompletedTasks();
          break;
        case '5':
          this.markTaskComplete();
          break;
        case '6':
          this.markTaskIncomplete();
          break;
        case '7':
          this.deleteTask();
          break;
        case '8':
          running = false;
          console.log('\nGoodbye!');
          break;
        default:
          Display.showError('Invalid choice. Please try again.');
      }
    }
  }

  private addTask(): void {
    const title = readlineSync.question('Enter task title: ');
    if (title.trim()) {
      const task = this.todoService.addTask(title.trim());
      Display.showSuccess(`Task added: ${task.title}`);
    } else {
      Display.showError('Task title cannot be empty.');
    }
  }

  private listAllTasks(): void {
    const tasks = this.todoService.getAllTasks();
    Display.showTasks(tasks, 'ALL TASKS');
  }

  private listActiveTasks(): void {
    const tasks = this.todoService.getActiveTasks();
    Display.showTasks(tasks, 'ACTIVE TASKS');
  }

  private listCompletedTasks(): void {
    const tasks = this.todoService.getCompletedTasks();
    Display.showTasks(tasks, 'COMPLETED TASKS');
  }

  private markTaskComplete(): void {
    const tasks = this.todoService.getActiveTasks();
    if (tasks.length === 0) {
      Display.showError('No active tasks to complete.');
      return;
    }

    Display.showTasks(tasks, 'ACTIVE TASKS');
    const id = readlineSync.question('Enter task ID to mark as complete: ');
    
    if (this.todoService.markComplete(id)) {
      Display.showSuccess('Task marked as complete.');
    } else {
      Display.showError('Task not found.');
    }
  }

  private markTaskIncomplete(): void {
    const tasks = this.todoService.getCompletedTasks();
    if (tasks.length === 0) {
      Display.showError('No completed tasks to mark as incomplete.');
      return;
    }

    Display.showTasks(tasks, 'COMPLETED TASKS');
    const id = readlineSync.question('Enter task ID to mark as incomplete: ');
    
    if (this.todoService.markIncomplete(id)) {
      Display.showSuccess('Task marked as incomplete.');
    } else {
      Display.showError('Task not found.');
    }
  }

  private deleteTask(): void {
    const tasks = this.todoService.getAllTasks();
    if (tasks.length === 0) {
      Display.showError('No tasks to delete.');
      return;
    }

    Display.showTasks(tasks, 'ALL TASKS');
    const id = readlineSync.question('Enter task ID to delete: ');
    
    if (this.todoService.deleteTask(id)) {
      Display.showSuccess('Task deleted.');
    } else {
      Display.showError('Task not found.');
    }
  }
}

const app = new TodoApp();
app.run();