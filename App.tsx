import { useNotes } from './hooks/useNotes';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { FileText, Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function App() {
  const {
    notes,
    activeNote,
    activeNoteId,
    setActiveNoteId,
    createNote,
    updateNote,
    deleteNote,
    searchQuery,
    setSearchQuery,
    toggleFavorite
  } = useNotes();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900/50">
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg bg-white/80 dark:bg-zinc-900/80 backdrop-blur shadow-md border border-zinc-200 dark:border-zinc-800"
        >
            {isMobileMenuOpen ? <X size={20}/> : <MenuIcon size={20}/>}
        </button>
      </div>

      {/* Sidebar - Desktop */}
      <div className="hidden md:block w-80 h-full">
        <Sidebar
          notes={notes}
          activeNoteId={activeNoteId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setActiveNoteId={setActiveNoteId}
          createNote={createNote}
          deleteNote={deleteNote}
          toggleFavorite={toggleFavorite}
          className="w-full h-full"
        />
      </div>

      {/* Sidebar - Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div 
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed inset-y-0 left-0 z-40 w-80 shadow-2xl md:hidden"
            >
                <Sidebar
                    notes={notes}
                    activeNoteId={activeNoteId}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    setActiveNoteId={(id) => {
                        setActiveNoteId(id);
                        setIsMobileMenuOpen(false);
                    }}
                    createNote={() => {
                        createNote();
                        setIsMobileMenuOpen(false);
                    }}
                    deleteNote={deleteNote}
                    toggleFavorite={toggleFavorite}
                    className="w-full h-full"
                />
            </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content */}
      <div className="flex-1 h-full flex flex-col relative">
        {activeNote ? (
          <Editor note={activeNote} updateNote={updateNote} />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center text-zinc-400 dark:text-zinc-600 bg-zinc-50/50 dark:bg-zinc-950">
            <div className="mb-6 rounded-3xl bg-white p-8 shadow-xl shadow-zinc-200/50 dark:bg-zinc-900 dark:shadow-black/50">
                <FileText size={48} className="text-indigo-500" strokeWidth={1.5} />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              Welcome to Jbross Note
            </h2>
            <p className="max-w-xs text-sm leading-relaxed">
              Select a note from the sidebar or create a new one to get started.
            </p>
            <button
                onClick={createNote}
                className="mt-8 rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-zinc-900"
            >
                Create your first note
            </button>
            
            <div className="absolute bottom-8 flex gap-4 text-xs text-zinc-400">
                <a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a>
                <a href="#" className="hover:text-indigo-500 transition-colors">Terms</a>
                <a href="#" className="hover:text-indigo-500 transition-colors">Support</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
