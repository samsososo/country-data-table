import React from "react";
import { CountryTable } from "./components/CountryTable";

const App: React.FC = () => (
  <div className="container mx-auto max-w-7xl">
    <div className="bg-white shadow-lg rounded-lg m-4">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900">Country Data Table</h1>
      </div>
      <div className="p-6">
        <CountryTable />
      </div>
    </div>
  </div>
);

export default App;
