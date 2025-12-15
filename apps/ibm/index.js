#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { TaskStorage } from './storage.js';

const program = new Command();
const storage = new TaskStorage();

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

function displayTasks(tasks, title = 'Tasks') {
  if (tasks.length === 0) {
    console.log(chalk.yellow('No tasks found.'));
    return;
  }

  const table = new Table({
    head: [
      chalk.cyan('ID'),
      chalk.cyan('Title'),
      chalk.cyan('Description'),
      chalk.cyan('Status'),
      chalk.cyan('Created'),
      chalk.cyan('Completed')
    ],
    colWidths: [5, 30, 30, 12, 20, 20]
  });

  tasks.forEach(task => {
    table.push([
      task.id,
      task.title,
      task.description || '-',
      task.completed ? chalk.green('✓ Complete') : chalk.yellow('◯ Pending'),
      formatDate(task.createdAt),
      formatDate(task.completedAt)
    ]);
  });

  console.log(chalk.bold.blue(`\n${title}:`));
  console.log(table.toString());
}

program
  .name('todo')
  .description('A simple TODO application')
  .version('1.0.0');

program
  .command('add <title> [description]')
  .description('Add a new task')
  .action(async (title, description) => {
    try {
      await storage.load();
      const task = await storage.addTask(title, description);
      console.log(chalk.green(`✓ Task added successfully (ID: ${task.id})`));
      displayTasks([task], 'New Task');
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('complete <id>')
  .description('Mark a task as completed')
  .action(async (id) => {
    try {
      await storage.load();
      const taskId = parseInt(id, 10);
      if (isNaN(taskId)) {
        throw new Error('Invalid task ID. Please provide a number.');
      }
      const task = await storage.completeTask(taskId);
      console.log(chalk.green(`✓ Task ${taskId} marked as completed`));
      displayTasks([task], 'Completed Task');
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('delete <id>')
  .description('Delete a task')
  .action(async (id) => {
    try {
      await storage.load();
      const taskId = parseInt(id, 10);
      if (isNaN(taskId)) {
        throw new Error('Invalid task ID. Please provide a number.');
      }
      const task = await storage.deleteTask(taskId);
      console.log(chalk.green(`✓ Task ${taskId} deleted successfully`));
      console.log(chalk.gray(`Deleted: "${task.title}"`));
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('list [filter]')
  .description('List tasks (filter: all, completed, pending)')
  .action(async (filter = 'all') => {
    try {
      await storage.load();
      const validFilters = ['all', 'completed', 'pending'];
      if (!validFilters.includes(filter)) {
        throw new Error(`Invalid filter. Use one of: ${validFilters.join(', ')}`);
      }
      const tasks = storage.getTasks(filter);
      const title = filter === 'all' ? 'All Tasks' : 
                   filter === 'completed' ? 'Completed Tasks' : 'Pending Tasks';
      displayTasks(tasks, title);
      
      const total = storage.getTasks('all').length;
      const completed = storage.getTasks('completed').length;
      const pending = storage.getTasks('pending').length;
      console.log(chalk.dim(`\nSummary: ${total} total, ${completed} completed, ${pending} pending`));
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('show <id>')
  .description('Show details of a specific task')
  .action(async (id) => {
    try {
      await storage.load();
      const taskId = parseInt(id, 10);
      if (isNaN(taskId)) {
        throw new Error('Invalid task ID. Please provide a number.');
      }
      const task = storage.getTask(taskId);
      if (!task) {
        throw new Error(`Task with ID ${taskId} not found`);
      }
      displayTasks([task], `Task Details (ID: ${taskId})`);
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

if (process.argv.length === 2) {
  program.outputHelp();
}

program.parse(process.argv);