"use client";

import { useState, useEffect, useMemo } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useKanbanStore } from '@/store/kanbanStore';
import { Task, Stage } from '@/types/kanban';
import Column from './Column';
import TaskModal from './TaskModal';
import { Search, Plus, LayoutDashboard } from 'lucide-react';

const COLUMNS: { id: Stage; title: string; color: string }[] = [
  { id: 'pending', title: '📋 Pending', color: 'bg-amber-500' },
  { id: 'in-progress', title: '🔄 In Progress', color: 'bg-blue-500' },
  { id: 'completed', title: '✅ Completed', color: 'bg-emerald-500' },
];

export default function Board() {
  const { tasks, moveTask, addTask, updateTask, deleteTask, isHydrated } = useKanbanStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const q = searchQuery.toLowerCase();
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }, [tasks, searchQuery]);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    moveTask(draggableId, destination.droppableId as Stage, destination.index);
  };

  const handleAddNewTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (title: string, description: string) => {
    if (editingTask) {
      updateTask(editingTask.id, title, description);
    } else {
      addTask(title, description);
    }
  };

  if (!mounted || !isHydrated) {
    return (
      <div className="flex flex-col h-full w-full max-w-7xl mx-auto px-4 py-8">
        {/* Header skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="h-9 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
            <div className="h-5 w-64 bg-zinc-100 dark:bg-zinc-800 rounded mt-2 animate-pulse"></div>
          </div>
          <div className="h-10 w-28 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
        </div>
        {/* Columns skeleton */}
        <div className="flex gap-6 overflow-x-auto pb-4 h-full items-start">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-1 min-w-[300px] max-w-[380px] bg-zinc-100/50 dark:bg-zinc-800/30 rounded-2xl p-4">
              <div className="h-6 w-32 bg-zinc-200 dark:bg-zinc-700 rounded mb-4 animate-pulse"></div>
              <div className="space-y-3">
                {[1, 2].map((j) => (
                  <div key={j} className="h-24 bg-white dark:bg-zinc-800 rounded-xl animate-pulse"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
            <LayoutDashboard className="text-indigo-600 dark:text-indigo-400" size={24} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              Kanban Board
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:flex-initial">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-60 pl-9 pr-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
            />
          </div>

          <button
            onClick={handleAddNewTask}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all hover:shadow-md active:scale-[0.98] whitespace-nowrap"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">New Task</span>
          </button>
        </div>
      </div>

      {/* Search indicator */}
      {searchQuery && (
        <div className="mb-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <span>
            Showing {filteredTasks.length} result{filteredTasks.length !== 1 ? 's' : ''} for &quot;{searchQuery}&quot;
          </span>
          <button
            onClick={() => setSearchQuery('')}
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Clear
          </button>
        </div>
      )}

      {/* Board columns */}
      <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 flex-1 items-start snap-x">
        <DragDropContext onDragEnd={handleDragEnd}>
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={filteredTasks.filter((t) => t.stage === column.id)}
              onEdit={handleEditTask}
              onDelete={deleteTask}
              onAddNew={column.id === 'pending' ? handleAddNewTask : undefined}
            />
          ))}
        </DragDropContext>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        initialTask={editingTask}
      />
    </div>
  );
}
