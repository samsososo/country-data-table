import React from 'react';

interface Continent {
  code: string;
  name: string;
}

interface Country {
  code: string;
  name: string;
  currency: string | null;
  continent: Continent;
}

interface CountryTableBodyProps {
  countries: Country[];
}

function getCountryFlag(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export const CountryTableBody: React.FC<CountryTableBodyProps> = ({ countries }) => {
  return (
    <tbody>
      {countries.map((c) => (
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
  );
}; 