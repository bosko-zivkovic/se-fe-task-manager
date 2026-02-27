import { TaskProvider } from "@/context/TaskContext";
import { TaskBoard } from "@/components/task/TaskBoard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { TaskModal } from "@/components/task/TaskModal";
import { TaskActionType, type TaskFormData } from "@/types/task";
import { useTaskContext } from "@/context/TaskContext";
import { toast } from "@/hooks/use-toast";

function TaskManagerContent() {
  const { dispatch, state } = useTaskContext();
  const [modalOpen, setModalOpen] = useState(false);

  const handleSubmit = (data: TaskFormData) => {
    dispatch({ type: TaskActionType.ADD_TASK, payload: data });
    toast({
      title: "Task created",
      description: `"${data.title}" has been added.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Task Manager
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                {state.tasks.length} task{state.tasks.length !== 1 ? "s" : ""}{" "}
                total
              </p>
            </div>
            <Button
              onClick={() => setModalOpen(true)}
              size="sm"
              className="gap-1.5"
            >
              <Plus className="h-4 w-4" />
              New Task
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <TaskBoard />
      </main>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

const Index = () => {
  return (
    <TaskProvider>
      <TaskManagerContent />
    </TaskProvider>
  );
};

export default Index;
