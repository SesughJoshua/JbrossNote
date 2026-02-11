import React from 'react';
import { Note } from '../types';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';

interface EditorProps {
  note: Note;
  updateNote: (id: string, updates: Partial<Note>) => void;
}

export function Editor({ note, updateNote }: EditorProps) {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNote(note.id, { title: e.target.value });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNote(note.id, { content: e.target.value });
  };

  return (
    <main className="flex h-full flex-col bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 px-8 py-4">
        <span className="flex items-center gap-2 text-xs font-medium text-zinc-400">
           <Clock size={12} />
           Last edited {format(note.updatedAt, 'MMM d, yyyy h:mm a')}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-8 py-8 space-y-4">
          <input
            type="text"
            value={note.title}
            onChange={handleTitleChange}
            placeholder="Note Title"
            className="w-full bg-transparent text-4xl font-bold tracking-tight text-zinc-900 placeholder:text-zinc-300 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-700"
          />
          
          <textarea
            value={note.content}
            onChange={handleContentChange}
            placeholder="Start typing..."
            className="h-[calc(100vh-200px)] w-full resize-none bg-transparent text-lg leading-relaxed text-zinc-700 placeholder:text-zinc-300 focus:outline-none dark:text-zinc-300 dark:placeholder:text-zinc-800"
          />
        </div>
      </div>
    </main>
  );
}
