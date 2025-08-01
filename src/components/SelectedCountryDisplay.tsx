import React from 'react';

interface SelectedCountryDisplayProps {
  selectedCountry: any;
}

export const SelectedCountryDisplay: React.FC<SelectedCountryDisplayProps> = ({ selectedCountry }) => {
  if (!selectedCountry) return null;

  return (
    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded">
      <h3 className="font-semibold text-green-800">Selected Country:</h3>
      <p className="text-green-700">
        {selectedCountry.name} ({selectedCountry.code}) -{" "}
        {selectedCountry.currency}
      </p>
    </div>
  );
}; 