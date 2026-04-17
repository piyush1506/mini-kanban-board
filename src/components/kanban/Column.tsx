"use client";

import { Droppable } from '@hello-pangea/dnd';
import { Task, Stage } from '@/types/kanban';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

interface ColumnProps {
  id: Stage;
  title: string;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onAddNew?: () => void;
}

const stageColors: Record<Stage, string> = {
  'pending': 'bg-amber-400',
  'in-progress': 'bg-blue-500',
  'completed': 'bg-emerald-500',
};

export default function Column({ id, title, tasks, onEdit, onDelete, onAddNew }: ColumnProps) {
  return (
    <div className="flex flex-col flex-1 min-w-[300px] max-w-[380px] bg-zinc-100/70 dark:bg-zinc-800/30 rounded-2xl shrink-0 transition-colors border border-zinc-200/50 dark:border-zinc-700/30">
      {/* Column Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-2.5">
          <div className={`w-2.5 h-2.5 rounded-full ${stageColors[id]}`}></div>
          <h3 className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm tracking-wide">
            {title}
          </h3>
          <span className="bg-zinc-200/80 dark:bg-zinc-700/60 text-zinc-600 dark:text-zinc-300 text-xs font-bold px-2 py-0.5 rounded-full min-w-[22px] text-center">
            {tasks.length}
          </span>
        </div>
        {id === 'pending' && onAddNew && (
          <button
            onClick={onAddNew}
            className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            title="Add task"
          >
            <Plus size={16} />
          </button>
        )}
      </div>

      {/* Droppable area */}
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 min-h-[120px] transition-colors duration-200 rounded-xl px-3 pb-3 ${
              snapshot.isDraggingOver
                ? 'bg-indigo-50/60 dark:bg-indigo-900/10'
                : ''
            }`}
          >
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex items-center justify-center py-10 border-2 border-dashed border-zinc-200 dark:border-zinc-700/50 rounded-xl mt-1">
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  {id === 'pending' ? 'Create your first task' : 'Drag tasks here'}
                </p>
              </div>
            )}
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
