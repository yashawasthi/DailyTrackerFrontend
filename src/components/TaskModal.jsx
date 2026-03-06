import { useEffect, useState } from 'react';

const defaultTask = {
  title: '',
  question: '',
  yesMeansSuccess: true,
  color: '#14b8a6'
};

export default function TaskModal({ open, onClose, onCreate, loading }) {
  const [form, setForm] = useState(defaultTask);

  useEffect(() => {
    if (!open) return;

    const onEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate(form);
    setForm(defaultTask);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="close-button" onClick={onClose} type="button" aria-label="Close modal">
          x
        </button>
        <h2>Create a new goal</h2>
        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Task title
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            Daily question
            <input
              name="question"
              value={form.question}
              onChange={handleChange}
              placeholder="Did you eat sugar today?"
              required
            />
          </label>
          <label>
            Accent color
            <input name="color" type="color" value={form.color} onChange={handleChange} />
          </label>
          <label className="checkbox-row">
            <input
              name="yesMeansSuccess"
              type="checkbox"
              checked={form.yesMeansSuccess}
              onChange={handleChange}
            />
            Yes means success for this task
          </label>
          <p className="hint">
            {form.yesMeansSuccess
              ? 'Answering YES will count as accomplished.'
              : 'Answering NO will count as accomplished.'}
          </p>
          <button className="button full" disabled={loading} type="submit">
            {loading ? 'Creating...' : 'Create task'}
          </button>
        </form>
      </div>
    </div>
  );
}
