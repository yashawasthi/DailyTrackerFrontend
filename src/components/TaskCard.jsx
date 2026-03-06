export default function TaskCard({ task, entry, onAnswer, dateLabel }) {
  return (
    <article className="task-card" style={{ '--task-accent': task.color }}>
      <div className="task-head">
        <h3>{task.title}</h3>
        <span className="task-pill">{task.yesMeansSuccess ? 'Yes = success' : 'No = success'}</span>
      </div>
      <p>{task.question}</p>

      <div className="answer-row">
        <button
          className={entry?.answer === 'yes' ? 'answer yes active' : 'answer yes'}
          onClick={() => onAnswer(task._id, 'yes')}
          type="button"
        >
          Yes
        </button>
        <button
          className={entry?.answer === 'no' ? 'answer no active' : 'answer no'}
          onClick={() => onAnswer(task._id, 'no')}
          type="button"
        >
          No
        </button>
      </div>

      {entry ? (
        <p className={entry.success ? 'status success' : 'status failed'}>
          {entry.success ? `Accomplished on ${dateLabel}` : `Not accomplished on ${dateLabel}`}
        </p>
      ) : (
        <p className="status neutral">No update for {dateLabel} yet.</p>
      )}
    </article>
  );
}
