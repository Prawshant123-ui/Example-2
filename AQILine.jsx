// src/charts/AQILine.jsx
import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import './setupCharts';

const cities = ['Kathmandu', 'Pokhara', 'Biratnagar'];

const AQILine = () => {
  const [aqiHistory, setAqiHistory] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    // Dummy historical AQI data for 7 days
    const labels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
    const datasets = cities.map((city, i) => ({
      label: city,
      data: Array.from({ length: 7 }, () => Math.floor(Math.random() * 1000) + 30),
      borderColor: `hsl(${i * 100}, 70%, 50%)`,
      backgroundColor: 'transparent',
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 8,
      borderWidth: 3,
    }));

    setAqiHistory({ labels, datasets });
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: 'white' } },
      tooltip: { enabled: true },
    },
    animation: { duration: 1000, easing: 'easeInOutQuad' },
    scales: { x: { ticks: { color: 'white' } }, y: { ticks: { color: 'white' } } },
  };

  return <Line data={aqiHistory} options={options} />;
};

export default AQILine;
