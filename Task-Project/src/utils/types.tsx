export type TaskStatus = "None" | "InProgress" | "Complete";

export type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
};