import React from 'react';
import { useTodos } from '../contexts/TodoContext';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
  const { filteredTodos } = useTodos();

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        No tasks to display
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};