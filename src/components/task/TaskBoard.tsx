import { useState, useCallback } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { useTaskContext } from "@/context/TaskContext";
import type { Task, TaskStage, TaskFormData } from "@/types/task";
import { toast } from "@/hooks/use-toast";
import { STAGES, TaskActionType } from "@/types/task";
import { TaskColumn } from "./TaskColumn";
import { TaskModal } from "./TaskModal";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

export function TaskBoard() {
  const { dispatch, getTasksByStage } = useTaskContext();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStage, setDefaultStage] = useState<TaskStage>("pending");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      const { source, destination, draggableId } = result;
      if (!destination) return;
      if (
        source.droppableId === destination.droppableId &&
        source.index === destination.index
      )
        return;

      const sourceStage = source.droppableId as TaskStage;
      const destStage = destination.droppableId as TaskStage;

      if (sourceStage === destStage) {
        dispatch({
          type: TaskActionType.REORDER_TASKS,
          payload: {
            stage: sourceStage,
            startIndex: source.index,
            endIndex: destination.index,
          },
        });
      } else {
        dispatch({
          type: TaskActionType.MOVE_TASK,
          payload: {
            taskId: draggableId,
            newStage: destStage,
            newIndex: destination.index,
          },
        });
      }
    },
    [dispatch],
  );

  const handleAddTask = useCallback((stage: TaskStage) => {
    setEditingTask(null);
    setDefaultStage(stage);
    setModalOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task);
    setDefaultStage(task.stage);
    setModalOpen(true);
  }, []);

  const handleDeleteTask = useCallback((task: Task) => {
    setTaskToDelete(task);
    setDeleteDialogOpen(true);
  }, []);

  const handleModalSubmit = useCallback(
    (data: TaskFormData) => {
      if (editingTask) {
        dispatch({
          type: TaskActionType.UPDATE_TASK,
          payload: { id: editingTask.id, updates: data },
        });
        toast({
          title: "Task updated",
          description: `"${data.title}" has been updated.`,
        });
      } else {
        dispatch({ type: TaskActionType.ADD_TASK, payload: data });
        toast({
          title: "Task created",
          description: `"${data.title}" has been added.`,
        });
      }
    },
    [dispatch, editingTask],
  );

  const handleConfirmDelete = useCallback(() => {
    if (taskToDelete) {
      dispatch({
        type: TaskActionType.DELETE_TASK,
        payload: { id: taskToDelete.id },
      });
      toast({
        title: "Task deleted",
        description: `"${taskToDelete.title}" has been removed.`,
        variant: "destructive",
      });
    }
    setDeleteDialogOpen(false);
    setTaskToDelete(null);
  }, [dispatch, taskToDelete]);

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {STAGES.map((stage) => (
            <TaskColumn
              key={stage}
              stage={stage}
              tasks={getTasksByStage(stage)}
              onAddTask={handleAddTask}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>
      </DragDropContext>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        task={editingTask}
        defaultStage={defaultStage}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        task={taskToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteDialogOpen(false);
          setTaskToDelete(null);
        }}
      />
    </>
  );
}
