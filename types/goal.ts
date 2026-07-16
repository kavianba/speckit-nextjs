export interface Goal {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  createdAt: string;
  completed: boolean;
  completedAt?: string;
}

export interface NewGoalPayload {
  title: string;
  description: string;
  dueDate: string;
}
