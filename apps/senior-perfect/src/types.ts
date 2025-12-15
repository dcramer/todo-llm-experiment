export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  created_at: string;
}

export type FilterType = 'all' | 'active' | 'completed';