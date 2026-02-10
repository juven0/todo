export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  date: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  date?: string;
}
