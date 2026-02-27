import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2, GripVertical } from "lucide-react";
import type { Task } from "@/types/task";
import { formatDistanceToNow } from "date-fns";

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({ task, index, onEdit, onDelete }: TaskCardProps) {
  const timeAgo = formatDistanceToNow(new Date(task.updatedAt), {
    addSuffix: true,
  });

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`group rounded-lg border bg-card p-4 shadow-sm transition-all ${
            snapshot.isDragging
              ? "shadow-lg ring-2 ring-primary/30 rotate-1"
              : "hover:shadow-md"
          }`}
        >
          <div className="flex items-start gap-2">
            <div
              {...provided.dragHandleProps}
              className="mt-1 cursor-grab text-muted-foreground/40 hover:text-muted-foreground transition-colors"
            >
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-card-foreground truncate">
                {task.title}
              </h3>
              {task.description && (
                <p className="mt-1 text-sm text-muted-foreground line-clamp-3">
                  {task.description}
                </p>
              )}
              <p className="mt-2 text-xs text-muted-foreground/60">{timeAgo}</p>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(task)}
                className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Edit task"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => onDelete(task)}
                className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                aria-label="Delete task"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
