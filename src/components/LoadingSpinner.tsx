import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div
      className="flex justify-center items-center p-4"
      role="status"
      aria-live="polite"
    >
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
      <span className="sr-only">Loading data...</span>
    </div>
  );
}; 