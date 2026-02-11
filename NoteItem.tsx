import React from 'react';
import { Note } from '../types';
import { format } from 'date-fns';
import { Star, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface NoteItemProps {
  note: Note;
  isActive: boolean;
  onClick: () => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

export function NoteItem({
  note,
  isActive,
  onClick,
  onDelete,
  onToggleFavorite,
}: NoteItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
      onClick={onClick}
      className={cn(
        'group relative cursor-pointer rounded-xl p-4 transition-all duration-200 border border-transparent',
        isActive
          ? 'bg-white shadow-md border-zinc-100 dark:bg-zinc-800 dark:border-zinc-700'
          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'
      )}
    >
      <div className="mb-1 flex items-start justify-between">
        <h3
          className={cn(
            'truncate text-sm font-semibold pr-6',
            isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-700 dark:text-zinc-300',
            !note.title && 'italic text-zinc-400'
          )}
        >
          {note.title || 'Untitled Note'}
        </h3>
        <button
            onClick={(e) => onToggleFavorite(note.id, e)}
            className={cn(
              "transition-colors hover:scale-110",
               note.isFavorite ? "text-amber-400 fill-amber-400" : "text-zinc-300 dark:text-zinc-600 hover:text-amber-400"
            )}
        >
             <Star size={14} className={cn(note.isFavorite && "fill-current")} />
        </button>
      </div>

      <p className="line-clamp-2 text-xs text-zinc-500 dark:text-zinc-500 mb-3 h-8">
        {note.content || 'No additional text'}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium text-zinc-400">
            {format(note.updatedAt, 'MMM d, yyyy')}
        </span>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(note.id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
          title="Delete note"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </motion.div>
  );
}
