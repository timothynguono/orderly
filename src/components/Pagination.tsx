import React from 'react';

export default function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-end gap-2 mt-4">
      <button
        className="px-3 py-1 rounded border"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
      >
        Prev
      </button>
      <div className="text-sm text-gray-600 dark:text-gray-300">
        Page {page} of {totalPages}
      </div>
      <button
        className="px-3 py-1 rounded border"
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
