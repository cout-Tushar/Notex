'use client';

export default function DeleteConfirmDialog({ isOpen, onClose, onConfirm, noteTitle }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">

        <div className="flex items-start mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-950/50 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <div className="ml-4 flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">
              Delete Note
            </h3>
            <p className="text-sm text-zinc-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-zinc-200">"{noteTitle}"</span>?
              <br />
              This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-zinc-300 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-zinc-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-red-500 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
