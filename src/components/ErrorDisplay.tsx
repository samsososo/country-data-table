import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="p-4 text-red-600">
      <p>Error loading countries: {message}</p>
    </div>
  );
}; 