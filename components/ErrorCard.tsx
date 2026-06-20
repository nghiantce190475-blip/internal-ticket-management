import React from 'react';

interface ErrorCardProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorCard({ message = "An error occurred while loading data", onRetry }: ErrorCardProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center shadow-sm">
      <h3 className="text-lg font-semibold text-red-800 mb-2">An error occurred</h3>
      <p className="text-sm text-red-600 mb-4">{message}</p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="inline-flex h-9 items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-red-700"
        >
          Retry
        </button>
      )}
    </div>
  );
}
