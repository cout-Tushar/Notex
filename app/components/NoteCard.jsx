'use client';

export default function NoteCard({ note, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const isRecentlyUpdated = () => {
    const updatedAt = new Date(note.updatedAt);
    const now = new Date();
    const diffInMinutes = (now - updatedAt) / (1000 * 60);
    return diffInMinutes < 5;
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-zinc-100 flex-1 break-words">{note.title}</h3>
        {isRecentlyUpdated() && (
          <span className="ml-2 px-2 py-1 text-xs font-medium bg-green-800 text-green-300 rounded-full flex-shrink-0">
            Recent
          </span>
        )}
      </div>

      <p className="text-zinc-300 mb-4 whitespace-pre-wrap break-words line-clamp-4">
        {note.content}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-zinc-700">
        <div className="text-sm text-zinc-400">
          <p>Created: {formatDate(note.createdAt)}</p>
          {note.createdAt !== note.updatedAt && (
            <p className="text-xs text-zinc-500 mt-1">
              Updated: {formatDate(note.updatedAt)}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="px-4 py-2 text-sm font-medium text-blue-400 hover:bg-blue-900 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Edit note"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note)}
            className="px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-900 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Delete note"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
