export type Stage = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  stage: Stage;
  createdAt: number;
}

export interface BoardData {
  tasks: Task[];
}
