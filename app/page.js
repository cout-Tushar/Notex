'use client';

import { useState, useEffect } from 'react';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import EmptyState from './components/EmptyState';
import LoadingSpinner from './components/LoadingSpinner';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingNote, setDeletingNote] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch all notes
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/notes');
      const data = await response.json();

      if (data.success) {
        setNotes(data.data);
      } else {
        setError(data.error || 'Failed to fetch notes');
      }
    } catch (err) {
      setError('Failed to connect to the server');
      console.error('Fetch notes error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Create or update note
  const handleSubmit = async (noteData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const url = editingNote ? `/api/notes/${editingNote._id}` : '/api/notes';
      const method = editingNote ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });

      const data = await response.json();

      if (data.success) {
        if (editingNote) {
          // Optimistic update for editing
          setNotes((prevNotes) =>
            prevNotes.map((note) => (note._id === editingNote._id ? data.data : note))
          );
          setEditingNote(null);
        } else {
          // Optimistic update for creating
          setNotes((prevNotes) => [data.data, ...prevNotes]);
        }
      } else {
        setError(data.error || 'Failed to save note');
      }
    } catch (err) {
      setError('Failed to connect to the server');
      console.error('Submit note error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete note
  const handleDelete = async () => {
    if (!deletingNote) return;

    try {
      // Optimistic update
      const noteId = deletingNote._id;
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== noteId));
      setDeletingNote(null);

      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!data.success) {
        // Rollback on failure
        await fetchNotes();
        setError(data.error || 'Failed to delete note');
      }
    } catch (err) {
      // Rollback on error
      await fetchNotes();
      setError('Failed to connect to the server');
      console.error('Delete note error:', err);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-slate-900 text-zinc-100">
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
          Note<span className="text-blue-400">x</span>
        </h1>
        <p className="text-zinc-400">
          Your simple and elegant note-taking app
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 bg-red-950/40 border border-red-800 text-red-300 px-4 py-3 rounded-lg flex items-start">
          <svg
            className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Note Form */}
      <NoteForm
        note={editingNote}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
        isSubmitting={isSubmitting}
      />

      {/* Notes List */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-4">
          Your Notes {notes.length > 0 && `(${notes.length})`}
        </h2>

        {loading ? (
          <LoadingSpinner />
        ) : notes.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={handleEdit}
                onDelete={setDeletingNote}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={!!deletingNote}
        onClose={() => setDeletingNote(null)}
        onConfirm={handleDelete}
        noteTitle={deletingNote?.title || ''}
      />
    </div>
  </div>
  );}