import { useEffect, useState } from 'react';
import AppShell from '../components/AppShell.jsx';
import HeatmapGrid from '../components/HeatmapGrid.jsx';
import { request } from '../api/http.js';
import { useAuth } from '../context/AuthContext.jsx';

const currentYear = new Date().getFullYear();

const createYearOptions = (centerYear) => {
  const years = [];
  for (let year = centerYear - 10; year <= centerYear + 10; year += 1) {
    years.push(year);
  }
  return years;
};

export default function HeatmapPage() {
  const { token } = useAuth();
  const [heatmaps, setHeatmaps] = useState([]);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setError('');
        const startDate = `${selectedYear}-01-01`;
        const endDate = `${selectedYear}-12-31`;
        const data = await request(
          `/tasks/heatmap/all?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`,
          { token }
        );
        setHeatmaps(data.heatmaps);
      } catch (err) {
        setError(err.message);
      }
    };

    load();
  }, [token, selectedYear]);

  const yearOptions = createYearOptions(selectedYear);

  return (
    <AppShell
      title="Task Heatmaps"
      subtitle="Move year-by-year and review each month block for every task."
    >
      <div className="heatmap-toolbar">
        <button className="button ghost" type="button" onClick={() => setSelectedYear((prev) => prev - 1)}>
          Previous year
        </button>

        <div className="year-select-wrap">
          <label htmlFor="year-select">Year</label>
          <select
            id="year-select"
            value={selectedYear}
            onChange={(event) => setSelectedYear(Number(event.target.value))}
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <button className="button ghost" type="button" onClick={() => setSelectedYear((prev) => prev + 1)}>
          Next year
        </button>
      </div>

      {error ? <p className="error-text">{error}</p> : null}
      {heatmaps.length ? (
        <div className="heatmap-list">
          {heatmaps.map((row) => (
            <article key={row.task._id} className="heatmap-card">
              <header>
                <h3>{row.task.title}</h3>
                <p>
                  {row.task.question} · {selectedYear}
                </p>
              </header>
              <HeatmapGrid entries={row.entries} color={row.task.color} year={selectedYear} />
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No heatmaps yet. Create and update tasks from your dashboard.</p>
        </div>
      )}
    </AppShell>
  );
}
