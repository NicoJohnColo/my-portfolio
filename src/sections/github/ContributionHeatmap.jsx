import React, { useCallback } from 'react';

const MONTH_LABELS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const LEGEND_LEVELS = [0, 1, 2, 3, 4];

/**
 * Memoized 52-week contribution heatmap using single-container event delegation
 * instead of per-cell listeners (eliminating 728 inline closures).
 */
const ContributionHeatmap = ({ calendarData, onHoverDay, onLeaveDay }) => {
  const handleMouseOver = useCallback(
    (e) => {
      const cell = e.target.closest('.gh-day-cell');
      if (!cell || !cell.dataset.tip) return;
      const rect = cell.getBoundingClientRect();
      onHoverDay({
        x: rect.left + rect.width / 2,
        y: rect.top - 8,
        text: cell.dataset.tip
      });
    },
    [onHoverDay]
  );

  return (
    <div className="gh-calendar-container">
      <div className="gh-calendar-header">
        <span className="gh-contrib-summary">
          <strong>{calendarData.totalCount} contributions</strong> in the last year (reference cadence)
        </span>
        <span className="gh-contrib-setting">Snapshot Matrix</span>
      </div>

      <div className="gh-heatmap-scroll-area">
        <div className="gh-heatmap-layout">
          <div className="gh-days-legend">
            <span className="gh-day-label">Mon</span>
            <span className="gh-day-label">Wed</span>
            <span className="gh-day-label">Fri</span>
          </div>

          <div className="gh-heatmap-matrix-block">
            <div className="gh-months-header">
              {MONTH_LABELS.map((m) => (
                <span key={m} className="gh-month-label">{m}</span>
              ))}
            </div>

            <div
              className="gh-squares-grid"
              onMouseOver={handleMouseOver}
              onMouseLeave={onLeaveDay}
            >
              {calendarData.weeks.map((week, wIdx) => (
                <div key={wIdx} className="gh-week-column">
                  {week.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      className={`gh-day-cell level-${day.level}`}
                      data-tip={`${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="gh-calendar-footer">
        <a
          href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="gh-learn-link"
        >
          Learn how we count contributions
        </a>

        <div className="gh-legend-block">
          <span className="gh-legend-text">Less</span>
          {LEGEND_LEVELS.map((lvl) => (
            <span key={lvl} className={`gh-legend-cell level-${lvl}`} />
          ))}
          <span className="gh-legend-text">More</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ContributionHeatmap);
