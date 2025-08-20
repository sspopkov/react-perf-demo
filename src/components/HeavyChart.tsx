import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useMemo } from 'react';

ChartJS.register(LineElement, PointElement, LinearScale, Title, Tooltip, Legend, CategoryScale);

const HeavyChart = () => {
  const data = useMemo(() => {
    const labels = Array.from({ length: 200 }, (_, i) => `T${i}`);
    const series = labels.map((_, i) => Math.sin(i / 10) * 50 + 50 + Math.random() * 10);
    return {
      labels,
      datasets: [
        {
          label: 'Synthetic load',
          data: series,
          borderColor: '#0d6efd',
          backgroundColor: 'rgba(13,110,253,0.2)',
          tension: 0.3,
        },
      ],
    };
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } },
  } as const;

  return (
    <div style={{ height: 320 }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default HeavyChart;
