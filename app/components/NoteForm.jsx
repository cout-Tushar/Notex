'use client';

import { useState, useEffect } from 'react';

export default function NoteForm({ note, onSubmit, onCancel, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }

    if (!content.trim()) {
      newErrors.content = 'Content is required';
    } else if (content.length > 10000) {
      newErrors.content = 'Content cannot exceed 10000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ title, content });
    }
  };

  const isEditing = !!note;

  return (
    <form className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-md p-6 mb-8" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-zinc-100 mb-6">
        {isEditing ? 'Edit Note' : 'Create New Note'}
      </h2>

      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-zinc-300 mb-2">
          Title
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors bg-zinc-800 text-zinc-100 ${
            errors.title
              ? 'border-red-500 focus:ring-red-500'
              : 'border-zinc-700 focus:ring-blue-500'
          }`}
          placeholder="Enter note title..."
          disabled={isSubmitting}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        <p className="text-zinc-400 text-xs mt-1">{title.length}/200 characters</p>
      </div>

      <div className="mb-6">
        <label htmlFor="content" className="block text-sm font-medium text-zinc-300 mb-2">
          Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors resize-none bg-zinc-800 text-zinc-100 ${
            errors.content
              ? 'border-red-500 focus:ring-red-500'
              : 'border-zinc-700 focus:ring-blue-500'
          }`}
          placeholder="Write your note content..."
          disabled={isSubmitting}
        />
        {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
        <p className="text-zinc-400 text-xs mt-1">{content.length}/10000 characters</p>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {isEditing ? 'Updating...' : 'Creating...'}
            </span>
          ) : (
            isEditing ? 'Update Note' : 'Create Note'
          )}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-6 py-2 border border-zinc-700 text-zinc-300 rounded-lg hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:ring-offset-0 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
