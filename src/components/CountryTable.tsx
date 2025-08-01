import React, { useEffect, useMemo, useState } from "react";
import { useQuery, ApolloError } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import { useRecoilState, useRecoilValue } from "recoil";
import { GET_ALL_COUNTRIES } from "../graphql/queries";
import {
  tableFiltersState,
  paginationState,
  selectedCountryState,
} from "../recoil/atoms";
import { CountryForm } from "./CountryForm";
import { CountryFilters } from "./CountryFilters";
import { CountryPagination } from "./CountryPagination";
import { Country, GetAllCountriesData } from "../types";

function useDebounce<T>(value, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

function getCountryFlag(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}



export const CountryTable: React.FC = () => {
  const {
    data,
    loading,
    error,
  }: { data?: GetAllCountriesData; loading: boolean; error?: ApolloError } =
    useQuery<GetAllCountriesData>(GET_ALL_COUNTRIES);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get("page") || "1", 10);
  const initialPerPage = parseInt(searchParams.get("perPage") || "10", 10);

  const [filters, setFilters] = useRecoilState(tableFiltersState);
  const [pagination, setPagination] = useRecoilState(paginationState);
  const selectedCountry = useRecoilValue(selectedCountryState);

  const [showForm, setShowForm] = useState<boolean>(false);

  const debouncedSearchName = useDebounce<string>(filters.searchName, 300);
  const debouncedSearchCode = useDebounce<string>(filters.searchCode, 300);

  useEffect(() => {
    setSearchParams({
      page: pagination.page.toString(),
      perPage: pagination.perPage.toString(),
    });
  }, [pagination.page, pagination.perPage, setSearchParams]);

  const filtered = useMemo<Country[]>(() => {
    if (!data) return [];
    return data.countries.filter(
      (c) =>
        (!filters.continent || c.continent.code === filters.continent) &&
        (!filters.currency || c.currency === filters.currency) &&
        (!debouncedSearchCode ||
          c.code.toLowerCase() === debouncedSearchCode.toLowerCase()) &&
        c.name.toLowerCase().includes(debouncedSearchName.toLowerCase())
    );
  }, [
    data,
    filters.continent,
    filters.currency,
    debouncedSearchName,
    debouncedSearchCode,
  ]);

  const total = filtered.length;
  const totalPages = Math.max(Math.ceil(total / pagination.perPage), 1);

  const paginated = useMemo<Country[]>(
    () =>
      filtered.slice(
        (pagination.page - 1) * pagination.perPage,
        pagination.page * pagination.perPage
      ),
    [filtered, pagination.page, pagination.perPage]
  );

  useEffect(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, [
    pagination.perPage,
    filters.continent,
    filters.currency,
    debouncedSearchName,
    debouncedSearchCode,
  ]);

  const tableWrapperClass = "overflow-x-auto w-full";

  if (loading) {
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
  }

  if (error) {
    return (
      <div className="p-4 text-red-600">
        <p>Error loading countries: {error.message}</p>
      </div>
    );
  }

  const handleFormSubmit = (values: any) => {
    console.log("Form submitted:", values);
    setShowForm(false);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Country Data</h2>
      </div>

      {showForm && (
        <div className="mb-6">
          <CountryForm
            onSubmit={handleFormSubmit}
            continents={data?.continents || []}
          />
        </div>
      )}

      {selectedCountry && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded">
          <h3 className="font-semibold text-green-800">Selected Country:</h3>
          <p className="text-green-700">
            {selectedCountry.name} ({selectedCountry.code}) -{" "}
            {selectedCountry.currency}
          </p>
        </div>
      )}

      <CountryFilters data={data} />

      <div className="mb-2 text-gray-700">Total entries: {total}</div>

      <div className={tableWrapperClass}>
        <table className="min-w-full bg-white border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Flag</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Code</th>
              <th className="px-4 py-2 border">Continent</th>
              <th className="px-4 py-2 border">Currency</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((c) => (
              <tr key={c.code} className="hover:bg-gray-50">
                <td className="px-4 py-2 border text-center" data-label="Flag">
                  <span className="text-2xl">{getCountryFlag(c.code)}</span>
                </td>
                <td className="px-4 py-2 border" data-label="Name">
                  {c.name}
                </td>
                <td className="px-4 py-2 border" data-label="Code">
                  {c.code}
                </td>
                <td className="px-4 py-2 border" data-label="Continent">
                  {c.continent.name}
                </td>
                <td className="px-4 py-2 border" data-label="Currency">
                  {c.currency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CountryPagination totalPages={totalPages} />
    </div>
  );
};
