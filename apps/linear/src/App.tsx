import { useState, useMemo } from 'react';
import './App.css';
import { Todo, FilterType } from './types/Todo';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('linear-todos', []);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(
    () => todos.filter(todo => !todo.completed).length,
    [todos]
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Linear Todo</h1>
        <p>Organize your tasks efficiently</p>
      </header>
      
      <div className="app-content">
        <AddTodo onAdd={addTodo} />
        
        {todos.length > 0 && (
          <FilterBar
            currentFilter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
          />
        )}
        
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
      
      <footer className="app-footer">
        Built with React & TypeScript
      </footer>
    </div>
  );
}

export default App;