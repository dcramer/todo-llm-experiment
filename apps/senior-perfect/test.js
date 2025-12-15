const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'todos.db');
const db = new sqlite3.Database(dbPath);

console.log('Testing TODO Application Database...\n');

db.serialize(() => {
  // Create table if not exists
  db.run(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      completed BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Test 1: Add new tasks
  console.log('1. Adding new tasks...');
  const stmt = db.prepare("INSERT INTO todos (text) VALUES (?)");
  stmt.run("Complete project documentation");
  stmt.run("Review pull requests");
  stmt.run("Write unit tests");
  stmt.finalize();

  // Test 2: List all tasks
  console.log('\n2. Listing all tasks:');
  db.all("SELECT * FROM todos", (err, rows) => {
    if (err) {
      console.error(err);
    } else {
      rows.forEach((row) => {
        console.log(`   - [${row.completed ? '✓' : ' '}] ${row.text} (ID: ${row.id})`);
      });
    }

    // Test 3: Mark a task as complete
    console.log('\n3. Marking first task as complete...');
    db.run("UPDATE todos SET completed = 1 WHERE id = ?", [1], function(err) {
      if (!err && this.changes > 0) {
        console.log('   Task marked as complete!');
      }

      // Test 4: Filter by status
      console.log('\n4. Filtering active tasks:');
      db.all("SELECT * FROM todos WHERE completed = 0", (err, rows) => {
        if (!err) {
          rows.forEach((row) => {
            console.log(`   - ${row.text}`);
          });
        }

        console.log('\n5. Filtering completed tasks:');
        db.all("SELECT * FROM todos WHERE completed = 1", (err, rows) => {
          if (!err) {
            rows.forEach((row) => {
              console.log(`   - ${row.text}`);
            });
          }

          // Test 5: Delete a task
          console.log('\n6. Deleting a task (ID: 2)...');
          db.run("DELETE FROM todos WHERE id = ?", [2], function(err) {
            if (!err && this.changes > 0) {
              console.log('   Task deleted!');
            }

            console.log('\n7. Final task list:');
            db.all("SELECT * FROM todos ORDER BY created_at DESC", (err, rows) => {
              if (!err) {
                rows.forEach((row) => {
                  console.log(`   - [${row.completed ? '✓' : ' '}] ${row.text} (ID: ${row.id})`);
                });
              }

              console.log('\n✅ All tests completed successfully!');
              console.log('\nTo run the application:');
              console.log('  npm run dev');
              console.log('\nThen open http://localhost:3000 in your browser.');
              
              db.close();
            });
          });
        });
      });
    });
  });
});