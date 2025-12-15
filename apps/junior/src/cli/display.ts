import { Task } from '../types/Task';

export class Display {
  static showTasks(tasks: Task[], title: string): void {
    console.log(`\n${title}`);
    console.log('='.repeat(50));
    
    if (tasks.length === 0) {
      console.log('No tasks found.');
      return;
    }

    tasks.forEach(task => {
      const status = task.completed ? '[✓]' : '[ ]';
      const date = task.createdAt.toLocaleDateString();
      console.log(`${status} ${task.id}: ${task.title} (Created: ${date})`);
    });
  }

  static showMenu(): void {
    console.log('\n=== TODO APPLICATION ===');
    console.log('1. Add a new task');
    console.log('2. List all tasks');
    console.log('3. List active tasks');
    console.log('4. List completed tasks');
    console.log('5. Mark task as complete');
    console.log('6. Mark task as incomplete');
    console.log('7. Delete a task');
    console.log('8. Exit');
    console.log('========================');
  }

  static showSuccess(message: string): void {
    console.log(`✓ ${message}`);
  }

  static showError(message: string): void {
    console.log(`✗ ${message}`);
  }
}