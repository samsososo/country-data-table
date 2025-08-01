import React from 'react';
import { useRecoilState } from 'recoil';
import { tableFiltersState } from '../recoil/atoms';
import { CountryFiltersProps } from '../types';

export const CountryFilters: React.FC<CountryFiltersProps> = ({ data }) => {
  const [filters, setFilters] = useRecoilState(tableFiltersState);

  return (
    <div className="flex flex-wrap gap-4 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label htmlFor="continent" className="mr-2">
          Continent:
        </label>
        <select
          id="continent"
          value={filters.continent}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, continent: e.target.value }))
          }
          className="p-2 border rounded"
        >
          <option value="">All</option>
          {data?.continents.map((ct) => (
            <option key={ct.code} value={ct.code}>
              {ct.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label htmlFor="currency" className="mr-2">
          Currency:
        </label>
        <select
          id="currency"
          value={filters.currency}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, currency: e.target.value }))
          }
          className="p-2 border rounded"
        >
          <option value="">All</option>
          {Array.from(
            new Set(data?.countries.map((c) => c.currency).filter(Boolean))
          ).map((cur) => (
            <option key={cur!} value={cur!}>
              {cur}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label htmlFor="searchName" className="mr-2">
          Search Name:
        </label>
        <input
          id="searchName"
          type="search"
          value={filters.searchName}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, searchName: e.target.value }))
          }
          className="p-2 border rounded w-full sm:w-auto"
          placeholder="Type to search..."
        />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label htmlFor="searchCode" className="mr-2">
          Search Code:
        </label>
        <input
          id="searchCode"
          type="search"
          value={filters.searchCode}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, searchCode: e.target.value }))
          }
          className="p-2 border rounded w-full sm:w-24"
          placeholder="e.g. US"
        />
      </div>
    </div>
  );
}; 