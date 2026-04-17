import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, Stage } from '../types/kanban';

interface KanbanState {
  tasks: Task[];
  addTask: (title: string, description: string) => void;
  updateTask: (id: string, title: string, description: string) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStage: Stage, newIndex?: number) => void;
  isHydrated: boolean;
  setHydrated: () => void;
}

export const useKanbanStore = create<KanbanState>()(
  persist(
    (set) => ({
      tasks: [],
      isHydrated: false,
      setHydrated: () => set({ isHydrated: true }),
      addTask: (title, description) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              description,
              stage: 'pending',
              createdAt: Date.now(),
            },
          ],
        })),
        
      updateTask: (id, title, description) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, title, description } : task
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      moveTask: (taskId, newStage, newIndex) => {
        set((state) => {
          const taskIndex = state.tasks.findIndex((t) => t.id === taskId);
          if (taskIndex === -1) return state;

          const newTasks = [...state.tasks];
          const [movedTask] = newTasks.splice(taskIndex, 1);
          movedTask.stage = newStage;

          if (newIndex !== undefined) {
             // In a more complex scenario, we'd need to reorder within the same list/array properly,
             // factoring in the items in the same stage. For simplicity, we just shove it back
             // and handle rendering via filter by stage.
             // If we really want structural ordering, state.tasks should probably be a map or grouping.
             
             // Since we only sort by `createdAt` or use D&D ordering, let's keep it simple here.
             // The hello-pangea/dnd needs precise array ordering to work well with cross-column
             // drag and drop.
             
             // Get tasks NOT in the newStage first
             const otherTasks = newTasks.filter(t => t.stage !== newStage);
             // Get tasks IN the newStage
             const stageTasks = newTasks.filter(t => t.stage === newStage);
             
             // Insert into the new place among the stage tasks
             stageTasks.splice(newIndex, 0, movedTask);
             
             return { tasks: [...otherTasks, ...stageTasks] };
          } else {
             newTasks.push(movedTask);
             return { tasks: newTasks };
          }
        });
      },
    }),
    {
      name: 'kanban-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
