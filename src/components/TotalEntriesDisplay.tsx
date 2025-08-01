import React from 'react';

interface TotalEntriesDisplayProps {
  total: number;
}

export const TotalEntriesDisplay: React.FC<TotalEntriesDisplayProps> = ({ total }) => {
  return (
    <div className="mb-2 text-gray-700">Total entries: {total}</div>
  );
}; 