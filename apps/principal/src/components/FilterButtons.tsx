import React from 'react';
import { useTodos } from '../contexts/TodoContext';
import { FilterType } from '../types/Todo';

export const FilterButtons: React.FC = () => {
  const { filter, setFilter, todos } = useTodos();

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  const filters: { type: FilterType; label: string }[] = [
    { type: 'all', label: 'All' },
    { type: 'active', label: 'Active' },
    { type: 'completed', label: 'Completed' }
  ];

  return (
    <div className="flex gap-2 justify-center mb-6">
      {filters.map(({ type, label }) => (
        <button
          key={type}
          onClick={() => setFilter(type)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filter === type
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {label} ({counts[type]})
        </button>
      ))}
    </div>
  );
};