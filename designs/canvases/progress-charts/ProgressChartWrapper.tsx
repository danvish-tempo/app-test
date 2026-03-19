import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';

const chartData = [
  { day: 1, cumulative: 1 },
  { day: 2, cumulative: 2 },
  { day: 3, cumulative: 3 },
  { day: 5, cumulative: 4 },
  { day: 6, cumulative: 5 },
  { day: 7, cumulative: 6 },
  { day: 9, cumulative: 7 },
  { day: 10, cumulative: 8 },
  { day: 11, cumulative: 9 },
  { day: 12, cumulative: 10 },
  { day: 14, cumulative: 11 },
];

const maxCumulative = chartData[chartData.length - 1].cumulative;
const maxDay = chartData[chartData.length - 1].day;

export default function ProgressChartWrapper() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--color-text)', margin: 0 }}>
          Cumulative Check-ins
        </h2>

        <div style={{ width: '100%', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem' }}>
          <svg viewBox={`0 0 ${maxDay * 20 + 40} 200`} style={{ width: '100%', height: 'auto' }}>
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

            {/* Area fill */}
            <polygon
              fill="var(--color-accent)"
              opacity="0.1"
              points={`${chartData[0].day * 20 + 10},180 ${chartData
                .map(d => `${d.day * 20 + 10},${180 - (d.cumulative / maxCumulative) * 160}`)
                .join(' ')} ${chartData[chartData.length - 1].day * 20 + 10},180`}
            />

            {/* Line */}
            <polyline
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={chartData
                .map(d => `${d.day * 20 + 10},${180 - (d.cumulative / maxCumulative) * 160}`)
                .join(' ')}
            />

            {/* Dots */}
            {chartData.map(d => (
              <circle
                key={d.day}
                cx={d.day * 20 + 10}
                cy={180 - (d.cumulative / maxCumulative) * 160}
                r="4"
                fill="var(--color-accent)"
              />
            ))}

            <text x={maxDay * 10 + 10} y="198" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">
              Days
            </text>
          </svg>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {[
            { value: '7', label: 'Current streak' },
            { value: '11', label: 'Total check-ins' },
            { value: '14', label: 'Best streak' },
          ].map(s => (
            <div key={s.label} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
              padding: '1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
            }}>
              <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-accent)' }}>{s.value}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textAlign: 'center' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
