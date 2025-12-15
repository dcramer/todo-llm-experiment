import React from 'react';
import { TodoProvider } from './contexts/TodoContext';
import { AddTodo } from './components/AddTodo';
import { FilterButtons } from './components/FilterButtons';
import { TodoList } from './components/TodoList';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto max-w-2xl px-4 py-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            Todo List
          </h1>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <AddTodo />
            <FilterButtons />
            <TodoList />
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;