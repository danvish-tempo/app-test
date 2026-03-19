import Layout from '../components/Layout';
import Button from '../components/Button';
import NavHeader from '../components/NavHeader';
import { useAppState, useAppDispatch } from '../context/AppContext';
import { daysBetween } from '../utils/dates';
import styles from './Progress.module.css';

export default function Progress() {
  const { user, checkins } = useAppState();
  const dispatch = useAppDispatch();

  if (!user) return null;

  const chartData = checkins.map((c, i) => ({
    day: daysBetween(user.goalCreatedAt, c.date) + 1,
    cumulative: i + 1,
  }));

  const maxCumulative = chartData.length > 0 ? chartData[chartData.length - 1].cumulative : 0;
  const maxDay = chartData.length > 0 ? chartData[chartData.length - 1].day : 1;

  return (
    <Layout>
      <div className={styles.wrapper}>
        <NavHeader
          title="Progress"
          onBack={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })}
        />

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{user.currentStreak}</span>
            <span className={styles.statLabel}>Current streak</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{checkins.length}</span>
            <span className={styles.statLabel}>Total check-ins</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{user.bestStreak}</span>
            <span className={styles.statLabel}>Best streak</span>
          </div>
        </div>

        {chartData.length > 0 ? (
          <div className={styles.chartContainer}>
            <svg viewBox={`0 0 ${Math.max(maxDay * 20 + 40, 300)} 200`} className={styles.chart}>
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
                <line
                  key={pct}
                  x1="30"
                  y1={180 - pct * 160}
                  x2={maxDay * 20 + 30}
                  y2={180 - pct * 160}
                  stroke="var(--color-border)"
                  strokeWidth="0.5"
                />
              ))}

              {/* Line */}
              <polyline
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={chartData
                  .map(
                    (d) =>
                      `${d.day * 20 + 10},${180 - (d.cumulative / Math.max(maxCumulative, 1)) * 160}`
                  )
                  .join(' ')}
              />

              {/* Dots */}
              {chartData.map((d) => (
                <circle
                  key={d.day}
                  cx={d.day * 20 + 10}
                  cy={180 - (d.cumulative / Math.max(maxCumulative, 1)) * 160}
                  r="4"
                  fill="var(--color-accent)"
                />
              ))}

              {/* X axis label */}
              <text x={maxDay * 10 + 10} y="198" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">
                Days
              </text>
            </svg>
          </div>
        ) : (
          <p className={styles.empty}>
            No check-ins yet. Submit your first proof to see your progress!
          </p>
        )}

        <Button
          variant="secondary"
          onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })}
        >
          Back to Home
        </Button>
      </div>
    </Layout>
  );
}
