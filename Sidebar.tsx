import React from 'react';
import { Note } from '../types';
import { NoteItem } from './NoteItem';
import { Plus, Search, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface SidebarProps {
  notes: Note[];
  activeNoteId: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setActiveNoteId: (id: string) => void;
  createNote: () => void;
  deleteNote: (id: string) => void;
  toggleFavorite: (id: string, e: React.MouseEvent) => void;
  className?: string;
}

export function Sidebar({
  notes,
  activeNoteId,
  searchQuery,
  setSearchQuery,
  setActiveNoteId,
  createNote,
  deleteNote,
  toggleFavorite,
  className = ''
}: SidebarProps) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <aside className={`flex h-full flex-col bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-xl border-r border-zinc-200 dark:border-zinc-800 ${className}`}>
      {/* Header */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-indigo-500/20 shadow-sm">
                    <img 
                        src="https://drive.google.com/uc?export=view&id=1koFGxIg1Ht-Nwj2Iu3nshgkNewVG-t-Z" 
                        alt="Jbross" 
                        className="h-full w-full object-cover"
                        onError={(e) => {
                            // Fallback if image fails
                            (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Jbross&background=6366f1&color=fff';
                        }}
                    />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                    Jbross<span className="text-indigo-500">Note</span>
                </h1>
            </div>
            <button
              onClick={() => setIsDark(!isDark)}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-zinc-800 border-none py-2.5 pl-10 pr-4 text-sm font-medium text-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:text-zinc-100"
          />
        </div>
        
        <button
            onClick={createNote}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-2.5 text-sm font-semibold text-white shadow-lg shadow-zinc-900/10 transition-transform active:scale-95 dark:bg-indigo-600 dark:shadow-indigo-900/20 hover:bg-zinc-800 dark:hover:bg-indigo-500"
        >
            <Plus size={18} />
            New Note
        </button>
      </div>

      {/* Note List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        <AnimatePresence mode='popLayout'>
            {notes.length === 0 ? (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center px-4"
                >
                    <p className="text-sm text-zinc-400 dark:text-zinc-500">
                        {searchQuery ? "No notes found matching your search." : "No notes yet. Create one to get started!"}
                    </p>
                </motion.div>
            ) : (
                notes.map((note) => (
                    <NoteItem
                        key={note.id}
                        note={note}
                        isActive={activeNoteId === note.id}
                        onClick={() => setActiveNoteId(note.id)}
                        onDelete={deleteNote}
                        onToggleFavorite={toggleFavorite}
                    />
                ))
            )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
