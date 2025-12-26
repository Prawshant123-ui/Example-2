// src/charts/AQIDonut.jsx
import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import './setupCharts';

const AQIDonut = () => {
  const [aqiData, setAqiData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    // Dummy AQI data
    const labels = ['Kathmandu', 'Pokhara', 'Biratnagar', 'Nepalgunj', 'Dhangadhi'];
    const data = [95, 70, 110, 55, 120]; // AQI values

    const backgroundColor = data.map(value => {
      if (value <= 50) return '#34D399';   // Good
      if (value <= 100) return '#FBBF24';  // Moderate
      if (value <= 150) return '#F87171';  // Unhealthy for sensitive
      return '#EF4444';                     // Unhealthy
    });

    setAqiData({
      labels,
      datasets: [{ data, backgroundColor, hoverOffset: 20 }],
    });
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: 'white' } },
      tooltip: { enabled: true, callbacks: { label: t => `AQI: ${t.raw}` } },
    },
    animation: { animateRotate: true, animateScale: true },
  };

  return <Doughnut data={aqiData} options={options} />;
};

export default AQIDonut;
