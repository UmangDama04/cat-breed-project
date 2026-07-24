import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function IntelligenceChart({ breeds = [] }) {
  if (!breeds || breeds.length === 0) {
    return null;
  }

  // Display up to 8 breeds for a clean bar chart
  const displayBreeds = breeds.slice(0, 8);

  const labels = displayBreeds.map((b) => b.name);
  const dataValues = displayBreeds.map((b) => b.intelligence || 0);

  const data = {
    labels,
    datasets: [
      {
        label: 'Intelligence Rating (1 to 5)',
        data: dataValues,
        backgroundColor: 'rgba(234, 88, 12, 0.85)',
        borderColor: '#ea580c',
        borderWidth: 1,
        borderRadius: 8,
        hoverBackgroundColor: '#c2410c',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            family: 'system-ui',
            weight: 'bold',
          },
          color: '#374151',
        },
      },
      title: {
        display: true,
        text: 'Cat Breeds Intelligence Rating Comparison',
        font: {
          size: 16,
          weight: 'bold',
          family: 'system-ui',
        },
        color: '#1f2937',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `Intelligence: ${context.raw} / 5`;
          },
        },
      },
    },
    scales: {
      y: {
        min: 0,
        max: 5,
        ticks: {
          stepSize: 1,
          font: {
            size: 12,
          },
        },
        grid: {
          color: 'rgba(254, 215, 170, 0.4)',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="bento-card mb-4" style={{ height: '340px' }}>
      <Bar data={data} options={options} />
    </div>
  );
}
