export type TaskStage = "pending" | "in-progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  stage: TaskStage;
  createdAt: string;
  updatedAt: string;
}

export interface TaskState {
  tasks: Task[];
}

export enum TaskActionType {
  ADD_TASK,
  UPDATE_TASK,
  DELETE_TASK,
  MOVE_TASK,
  REORDER_TASKS,
  HYDRATE,
}

export type TaskAction =
  | { type: TaskActionType.ADD_TASK; payload: Omit<Task, "id" | "createdAt" | "updatedAt"> }
  | { type: TaskActionType.UPDATE_TASK; payload: { id: string; updates: Partial<Pick<Task, "title" | "description" | "stage">> } }
  | { type: TaskActionType.DELETE_TASK; payload: { id: string } }
  | { type: TaskActionType.MOVE_TASK; payload: { taskId: string; newStage: TaskStage; newIndex: number } }
  | { type: TaskActionType.REORDER_TASKS; payload: { stage: TaskStage; startIndex: number; endIndex: number } }
  | { type: TaskActionType.HYDRATE; payload: Task[] };

export interface TaskFormData {
  title: string;
  description: string;
  stage: TaskStage;
}

export const STAGE_CONFIG: Record<TaskStage, { label: string; emoji: string }> = {
  pending: { label: "Pending", emoji: "⏳" },
  "in-progress": { label: "In Progress", emoji: "🔧" },
  completed: { label: "Completed", emoji: "✅" },
};

export const STAGES: TaskStage[] = ["pending", "in-progress", "completed"];
