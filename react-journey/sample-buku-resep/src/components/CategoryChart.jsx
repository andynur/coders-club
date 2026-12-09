import {
  BarController, BarElement, CategoryScale, Chart, LinearScale, Tooltip,
} from 'chart.js';
import { useEffect, useMemo, useRef } from 'react';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

export default function CategoryChart({ recipes, theme }) {
  const canvasRef = useRef(null);
  const counts = useMemo(() => {
    const totals = {};
    for (const recipe of recipes) {
      totals[recipe.category] = (totals[recipe.category] ?? 0) + 1;
    }
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [recipes]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const styles = getComputedStyle(canvasRef.current);
    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: counts.map(([category]) => category),
        datasets: [{
          label: 'Jumlah resep',
          data: counts.map(([, count]) => count),
          backgroundColor: styles.getPropertyValue('--color-chart').trim(),
          borderRadius: 5,
          maxBarThickness: 18,
        }],
      },
      options: {
        color: styles.getPropertyValue('--color-chart-label').trim(),
        indexAxis: 'y',
        maintainAspectRatio: false,
        animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : undefined,
        scales: {
          x: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: styles.getPropertyValue('--color-chart-grid').trim() },
          },
          y: { grid: { display: false }, border: { display: false } },
        },
      },
    });

    return () => chart.destroy();
  }, [counts, theme]);

  return (
    <section className="panel dashboard-panel" aria-labelledby="chart-heading">
      <h2 id="chart-heading">Resep per kategori</h2>
      <p className="muted">Jumlah resep untuk tiap jenis masakan.</p>
      {counts.length > 0 ? (
        <div className="chart-area">
          <canvas ref={canvasRef} role="img" aria-label={counts.map(([category, count]) =>
            `${category} ${count} resep`).join(', ')} />
        </div>
      ) : <p className="empty-message">Tambahkan resep untuk melihat grafik kategori.</p>}
    </section>
  );
}
