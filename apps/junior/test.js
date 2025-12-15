const { TodoService } = require('./dist/services/TodoService');
const { Display } = require('./dist/cli/display');

console.log('Testing TODO Application\n');

const todoService = new TodoService();

// Test 1: Add tasks
console.log('1. Adding tasks...');
const task1 = todoService.addTask('Buy groceries');
console.log(`   Added: ${task1.title} (ID: ${task1.id})`);

const task2 = todoService.addTask('Finish homework');
console.log(`   Added: ${task2.title} (ID: ${task2.id})`);

const task3 = todoService.addTask('Call dentist');
console.log(`   Added: ${task3.title} (ID: ${task3.id})`);

// Test 2: List all tasks
console.log('\n2. Listing all tasks:');
const allTasks = todoService.getAllTasks();
Display.showTasks(allTasks, 'ALL TASKS');

// Test 3: Mark a task as complete
console.log('\n3. Marking first task as complete...');
todoService.markComplete(task1.id);
console.log(`   Task "${task1.title}" marked as complete`);

// Test 4: List active tasks
console.log('\n4. Active tasks:');
const activeTasks = todoService.getActiveTasks();
Display.showTasks(activeTasks, 'ACTIVE TASKS');

// Test 5: List completed tasks
console.log('\n5. Completed tasks:');
const completedTasks = todoService.getCompletedTasks();
Display.showTasks(completedTasks, 'COMPLETED TASKS');

// Test 6: Delete a task
console.log('\n6. Deleting second task...');
todoService.deleteTask(task2.id);
console.log(`   Task "${task2.title}" deleted`);

// Test 7: List all tasks after deletion
console.log('\n7. All tasks after deletion:');
const remainingTasks = todoService.getAllTasks();
Display.showTasks(remainingTasks, 'REMAINING TASKS');

// Test 8: Mark task as incomplete
console.log('\n8. Marking first task as incomplete...');
todoService.markIncomplete(task1.id);
console.log(`   Task "${task1.title}" marked as incomplete`);

// Test 9: Final state
console.log('\n9. Final state of all tasks:');
const finalTasks = todoService.getAllTasks();
Display.showTasks(finalTasks, 'FINAL STATE');

console.log('\n✓ All tests completed successfully!');
console.log('✓ Tasks are persisted in data/todos.json');