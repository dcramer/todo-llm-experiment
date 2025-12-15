import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { Todo } from './types';
import { TodoStorage } from './storage';

const app = express();
const PORT = 3001;
const storage = new TodoStorage();

app.use(cors());
app.use(express.json());

app.get('/api/todos', (req, res) => {
  const todos = storage.getTodos();
  const { status } = req.query;
  
  if (status === 'completed') {
    return res.json(todos.filter(todo => todo.completed));
  } else if (status === 'active') {
    return res.json(todos.filter(todo => !todo.completed));
  }
  
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Text is required' });
  }

  const newTodo: Todo = {
    id: uuidv4(),
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  storage.addTodo(newTodo);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const updatedTodo = storage.updateTodo(id, updates);
  
  if (!updatedTodo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.json(updatedTodo);
});

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  
  const deleted = storage.deleteTodo(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});