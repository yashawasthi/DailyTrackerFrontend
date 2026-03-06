import { useEffect, useMemo, useState } from 'react';
import AppShell from '../components/AppShell.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskModal from '../components/TaskModal.jsx';
import { request } from '../api/http.js';
import { useAuth } from '../context/AuthContext.jsx';

const todayKey = () => new Date().toISOString().slice(0, 10);

const formatDate = (dateKey) => {
  const date = new Date(`${dateKey}T00:00:00`);
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

export default function DashboardPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [entriesByTask, setEntriesByTask] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setError('');
    try {
      const [tasksData, heatmapData] = await Promise.all([
        request('/tasks', { token }),
        request('/tasks/heatmap/all', { token })
      ]);

      setTasks(tasksData.tasks);

      const mapping = {};
      heatmapData.heatmaps.forEach((item) => {
        mapping[item.task._id] = item.entries;
      });
      setEntriesByTask(mapping);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateTask = async (payload) => {
    setLoading(true);
    setError('');
    try {
      await request('/tasks', { method: 'POST', token, body: payload });
      setModalOpen(false);
      await fetchData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (taskId, answer) => {
    try {
      const result = await request(`/tasks/${taskId}/entry`, {
        method: 'PUT',
        token,
        body: { answer, date: selectedDate }
      });

      setEntriesByTask((prev) => {
        const existing = prev[taskId] || [];
        const filtered = existing.filter((item) => item.date !== result.entry.date);
        return { ...prev, [taskId]: [...filtered, result.entry] };
      });
    } catch (err) {
      setError(err.message);
    }
  };

  const completion = useMemo(() => {
    if (!tasks.length) return 0;
    const accomplished = tasks.filter((task) => {
      const entry = (entriesByTask[task._id] || []).find((item) => item.date === selectedDate);
      return entry?.success;
    }).length;

    return Math.round((accomplished / tasks.length) * 100);
  }, [tasks, entriesByTask, selectedDate]);

  return (
    <AppShell
      title="Your Daily Goals"
      subtitle="Choose any date (past or present), answer each task, and build momentum over time."
    >
      <div className="dashboard-actions">
        <button className="button" onClick={() => setModalOpen(true)} type="button">
          + Create Task
        </button>

        <div className="date-box">
          <label htmlFor="entry-date">Entry date</label>
          <input
            id="entry-date"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </div>

        <div className="metric-box">
          <span>Completion for {formatDate(selectedDate)}</span>
          <strong>{completion}%</strong>
        </div>
      </div>

      {error ? <p className="error-text">{error}</p> : null}

      {tasks.length ? (
        <div className="task-grid">
          {tasks.map((task) => {
            const selectedEntry = (entriesByTask[task._id] || []).find((item) => item.date === selectedDate);
            return (
              <TaskCard
                key={task._id}
                task={task}
                entry={selectedEntry}
                onAnswer={handleAnswer}
                dateLabel={formatDate(selectedDate)}
              />
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <p>No tasks yet. Create your first goal to start tracking daily progress.</p>
        </div>
      )}

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreateTask}
        loading={loading}
      />
    </AppShell>
  );
}
