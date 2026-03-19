import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';

const weeklyData = [
  { day: 'Mon', completed: 3, total: 3 },
  { day: 'Tue', completed: 2, total: 3 },
  { day: 'Wed', completed: 3, total: 3 },
  { day: 'Thu', completed: 1, total: 3 },
  { day: 'Fri', completed: 3, total: 3 },
  { day: 'Sat', completed: 0, total: 3 },
  { day: 'Sun', completed: 2, total: 3 },
];

const habitWeek = [true, true, true, false, true, true, false];
const habitDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{
      width: '100%', height: '8px', borderRadius: '9999px',
      backgroundColor: 'var(--color-surface-hover)', overflow: 'hidden',
    }}>
      <div style={{
        width: `${pct}%`, height: '100%', borderRadius: '9999px',
        backgroundColor: color, transition: 'width 300ms ease',
      }} />
    </div>
  );
}

export default function ProgressBarsWrapper() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Weekly Goals Completion */}
        <div>
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 1rem 0' }}>
            Weekly Goals
          </h2>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem',
          }}>
            {weeklyData.map(d => (
              <div key={d.day} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ width: '2rem', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                  {d.day}
                </span>
                <div style={{ flex: 1 }}>
                  <ProgressBar
                    value={d.completed}
                    max={d.total}
                    color={d.completed === d.total ? 'var(--color-success)' : d.completed === 0 ? 'var(--color-danger)' : 'var(--color-accent)'}
                  />
                </div>
                <span style={{
                  fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)',
                  color: d.completed === d.total ? 'var(--color-success)' : 'var(--color-text-muted)',
                  width: '1.5rem', textAlign: 'right',
                }}>
                  {d.completed}/{d.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Habit Streak Dots */}
        <div>
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 1rem 0' }}>
            Habit Streak — This Week
          </h2>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1.25rem',
          }}>
            {habitDays.map((day, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '9999px',
                  backgroundColor: habitWeek[i] ? 'var(--color-success)' : 'var(--color-surface-hover)',
                  border: habitWeek[i] ? 'none' : '2px solid var(--color-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: habitWeek[i] ? 'var(--color-bg)' : 'var(--color-text-muted)',
                  fontSize: 'var(--text-sm)', fontWeight: 600,
                }}>
                  {habitWeek[i] ? '\u2713' : ''}
                </div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Overall completion rate */}
        <div>
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 1rem 0' }}>
            Overall Completion
          </h2>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '1rem',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1.25rem',
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>Goals completed</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-success)', fontFamily: 'var(--font-mono)' }}>67%</span>
              </div>
              <ProgressBar value={67} max={100} color="var(--color-success)" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>Habit consistency</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>71%</span>
              </div>
              <ProgressBar value={71} max={100} color="var(--color-accent)" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>Perfect days</span>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>43%</span>
              </div>
              <ProgressBar value={43} max={100} color="var(--color-warning)" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
