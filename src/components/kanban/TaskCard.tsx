"use client";

import { Draggable } from '@hello-pangea/dnd';
import { Task } from '@/types/kanban';
import { Pencil, Trash2, GripVertical, Clock } from 'lucide-react';
import { useState } from 'react';

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function timeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function TaskCard({ task, index, onEdit, onDelete }: TaskCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    onDelete(task.id);
    setShowConfirm(false);
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`group bg-white dark:bg-zinc-800/80 rounded-xl border transition-all duration-200 mb-2.5 ${
            snapshot.isDragging
              ? 'shadow-xl ring-2 ring-indigo-500/50 scale-[1.02] border-indigo-300 dark:border-indigo-600'
              : 'shadow-sm border-zinc-200/80 dark:border-zinc-700/50 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-600'
          }`}
        >
          {/* Delete confirmation overlay */}
          {showConfirm && (
            <div className="p-4 flex flex-col gap-3">
              <p className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                Delete &quot;{task.title}&quot;?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-3 py-1.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Normal card content */}
          {!showConfirm && (
            <div className="p-3.5">
              <div className="flex items-start gap-2">
                {/* Drag handle */}
                <div
                  {...provided.dragHandleProps}
                  className="mt-0.5 text-zinc-300 dark:text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing shrink-0"
                >
                  <GripVertical size={16} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 break-words leading-snug">
                      {task.title}
                    </h4>
                    {/* Action buttons */}
                    <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <button
                        onClick={() => onEdit(task)}
                        className="p-1.5 text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-md transition-colors"
                        title="Edit task"
                        type="button"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={handleDelete}
                        className="p-1.5 text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                        title="Delete task"
                        type="button"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {task.description && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-3 break-words leading-relaxed">
                      {task.description}
                    </p>
                  )}

                  {/* Timestamp */}
                  <div className="flex items-center gap-1 mt-2.5 text-zinc-400 dark:text-zinc-500">
                    <Clock size={11} />
                    <span className="text-[11px]">{timeAgo(task.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
