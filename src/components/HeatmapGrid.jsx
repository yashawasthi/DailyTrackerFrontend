const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toDateKey = (year, monthIndex, day) => {
  const month = `${monthIndex + 1}`.padStart(2, '0');
  const date = `${day}`.padStart(2, '0');
  return `${year}-${month}-${date}`;
};

const buildMonthCells = (year, monthIndex) => {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const offset = firstDay.getDay();
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    const day = index - offset + 1;
    if (day < 1 || day > daysInMonth) return null;
    return toDateKey(year, monthIndex, day);
  });
};

export default function HeatmapGrid({ entries, color, year }) {
  const entryMap = new Map(entries.map((item) => [item.date, item]));

  return (
    <div className="heatmap-year">
      {MONTH_NAMES.map((monthName, monthIndex) => {
        const cells = buildMonthCells(year, monthIndex);

        return (
          <div key={monthName} className="month-block">
            <div className="month-grid">
              {cells.map((key, idx) => {
                if (!key) {
                  return <div key={`${monthName}-empty-${idx}`} className="heat-cell month-empty" />;
                }

                const entry = entryMap.get(key);
                const level = entry ? (entry.success ? 2 : 1) : 0;

                return (
                  <div
                    key={key}
                    className={`heat-cell level-${level}`}
                    style={level === 2 ? { '--heat-accent': color } : {}}
                    title={`${key} - ${entry ? (entry.success ? 'Accomplished' : 'Failed') : 'No data'}`}
                  />
                );
              })}
            </div>
            <p className="month-label">{monthName}</p>
          </div>
        );
      })}
    </div>
  );
}
