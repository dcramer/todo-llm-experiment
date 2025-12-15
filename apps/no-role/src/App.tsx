import { useState, useMemo } from 'react';
import { Todo, FilterType } from './types/Todo';
import { AddTodo } from './components/AddTodo';
import { TodoList } from './components/TodoList';
import { FilterBar } from './components/FilterBar';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<FilterType>('all');

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const todoCount = useMemo(() => ({
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>TODO App</h1>
        <p>Stay organized, get things done!</p>
      </header>
      
      <div className="app-content">
        <AddTodo onAdd={handleAddTodo} />
        
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          todoCount={todoCount}
        />
        
        <TodoList
          todos={todos}
          filter={filter}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </div>
      
      <div className="stats">
        <span>Total Tasks: {todoCount.all}</span>
        <span>Completed: {todoCount.completed}</span>
        <span>Remaining: {todoCount.active}</span>
      </div>
    </div>
  );
}

export default App;