import { Droppable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import type { Task, TaskStage } from "@/types/task";
import { STAGE_CONFIG } from "@/types/task";
import { TaskCard } from "./TaskCard";

interface TaskColumnProps {
  stage: TaskStage;
  tasks: Task[];
  onAddTask: (stage: TaskStage) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
}

const stageStyles: Record<TaskStage, string> = {
  pending: "border-t-pending",
  "in-progress": "border-t-inprogress",
  completed: "border-t-done",
};

const badgeStyles: Record<TaskStage, string> = {
  pending: "bg-pending/10 text-pending",
  "in-progress": "bg-inprogress/10 text-inprogress",
  completed: "bg-done/10 text-done",
};

export function TaskColumn({
  stage,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: TaskColumnProps) {
  const config = STAGE_CONFIG[stage];

  return (
    <div
      className={`flex flex-col rounded-xl border border-t-4 bg-muted/30 ${stageStyles[stage]}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{config.emoji}</span>
          <h2 className="font-bold text-foreground">{config.label}</h2>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${badgeStyles[stage]}`}
          >
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(stage)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label={`Add task to ${config.label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={stage}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 space-y-2 p-3 pt-1 min-h-[120px] transition-colors rounded-b-xl ${
              snapshot.isDraggingOver ? "bg-accent/50" : ""
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex h-20 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 text-sm text-muted-foreground/40">
                Drop tasks here
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
