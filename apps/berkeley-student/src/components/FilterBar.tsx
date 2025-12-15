import React from 'react';
import { FilterType } from '../types/Todo';

interface FilterBarProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange, activeCount }) => {
  return (
    <div className="filter-bar">
      <span className="todo-count">{activeCount} active {activeCount === 1 ? 'task' : 'tasks'}</span>
      <div className="filter-buttons">
        <button
          className={currentFilter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={currentFilter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          className={currentFilter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>
    </div>
  );
};