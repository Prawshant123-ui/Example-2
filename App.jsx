// src/App.jsx
import React from 'react';
import AQIDonut from './charts/AQIDonut';
import AQILine from './charts/AQILine';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">AQI Dashboard (Dummy Data)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">AQI Distribution</h2>
          <AQIDonut />
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">AQI Trend</h2>
          <AQILine />
        </div>
      </div>
    </div>
  );
}

export default App;
