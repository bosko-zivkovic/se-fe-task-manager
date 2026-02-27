import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
  type Dispatch,
} from "react";
import { type Task, type TaskState, type TaskAction, type TaskStage, TaskActionType } from "@/types/task";
import { generateId, now } from "@/lib/utils";

const STORAGE_KEY = "task-manager-state";

function getTasksByStage(tasks: Task[], stage: TaskStage): Task[] {
  return tasks.filter((t) => t.stage === stage);
}

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case TaskActionType.ADD_TASK: {
      const newTask: Task = {
        ...action.payload,
        id: generateId(),
        createdAt: now(),
        updatedAt: now(),
      };
      return { tasks: [...state.tasks, newTask] };
    }
    case TaskActionType.UPDATE_TASK: {
      return {
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, ...action.payload.updates, updatedAt: now() }
            : t,
        ),
      };
    }
    case TaskActionType.DELETE_TASK: {
      return { tasks: state.tasks.filter((t) => t.id !== action.payload.id) };
    }
    case TaskActionType.MOVE_TASK: {
      const { taskId, newStage, newIndex } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      if (!task) return state;

      const otherTasks = state.tasks.filter((t) => t.id !== taskId);
      const updatedTask: Task = { ...task, stage: newStage, updatedAt: now() };

      // Rebuild: tasks not in newStage + insert at newIndex within newStage
      const stageTasks = otherTasks.filter((t) => t.stage === newStage);
      const restTasks = otherTasks.filter((t) => t.stage !== newStage);
      stageTasks.splice(newIndex, 0, updatedTask);

      return { tasks: [...restTasks, ...stageTasks] };
    }
    case TaskActionType.REORDER_TASKS: {
      const { stage, startIndex, endIndex } = action.payload;
      const stageTasks = getTasksByStage(state.tasks, stage);
      const restTasks = state.tasks.filter((t) => t.stage !== stage);

      const [moved] = stageTasks.splice(startIndex, 1);
      stageTasks.splice(endIndex, 0, moved);

      return { tasks: [...restTasks, ...stageTasks] };
    }
    case TaskActionType.HYDRATE: {
      return { tasks: action.payload };
    }
    default:
      return state;
  }
}

function loadState(): TaskState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Task[];
      return { tasks: parsed };
    }
  } catch {
    console.warn("Failed to load tasks from localStorage");
  }
  return { tasks: [] };
}

function saveState(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.warn("Failed to save tasks to localStorage");
  }
}

interface TaskContextValue {
  state: TaskState;
  dispatch: Dispatch<TaskAction>;
  getTasksByStage: (stage: TaskStage) => Task[];
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, undefined, loadState);

  // Persist to localStorage on every change
  useEffect(() => {
    saveState(state.tasks);
  }, [state.tasks]);

  // Cross-tab sync via storage event
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const tasks = JSON.parse(e.newValue) as Task[];
          dispatch({ type: TaskActionType.HYDRATE, payload: tasks });
        } catch {
          // Ignore malformed data from other tabs
        }
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const getByStage = useCallback(
    (stage: TaskStage) => state.tasks.filter((t) => t.stage === stage),
    [state.tasks],
  );

  return (
    <TaskContext.Provider
      value={{ state, dispatch, getTasksByStage: getByStage }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used within TaskProvider");
  return ctx;
}
