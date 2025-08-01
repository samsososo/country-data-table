import React from 'react';
import { useRecoilState } from 'recoil';
import { paginationState } from '../recoil/atoms';
import { CountryPaginationProps } from '../types';

export const CountryPagination: React.FC<CountryPaginationProps> = ({ totalPages }) => {
  const [pagination, setPagination] = useRecoilState(paginationState);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-2">
      <div className="flex items-center gap-2">
        <label htmlFor="perPage">Entries per page:</label>
        <select
          id="perPage"
          value={pagination.perPage}
          onChange={(e) =>
            setPagination((prev) => ({
              ...prev,
              perPage: Number(e.target.value),
            }))
          }
          className="p-2 border rounded"
        >
          {[10, 20, 50, 100].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            setPagination((prev) => ({
              ...prev,
              page: Math.max(1, prev.page - 1),
            }))
          }
          disabled={pagination.page === 1}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {pagination.page} of {totalPages}
        </span>
        <button
          onClick={() =>
            setPagination((prev) => ({
              ...prev,
              page: Math.min(totalPages, prev.page + 1),
            }))
          }
          disabled={pagination.page === totalPages}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}; 