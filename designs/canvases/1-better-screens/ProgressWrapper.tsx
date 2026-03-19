import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';

export default function ProgressWrapper() {
  const chartData = [
    { day: 1, cum: 1 }, { day: 2, cum: 2 }, { day: 3, cum: 3 },
    { day: 5, cum: 4 }, { day: 6, cum: 5 }, { day: 7, cum: 6 },
    { day: 8, cum: 7 },
  ];
  const maxCum = 7;
  const maxDay = 8;

  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--color-accent)', fontSize: 'var(--text-sm)' }}>&larr; Back</span>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>Progress</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {[{ val: '7', label: 'Current streak' }, { val: '7', label: 'Total check-ins' }, { val: '7', label: 'Best streak' }].map((s) => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', padding: '1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)' }}>
              <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-accent)' }}>{s.val}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textAlign: 'center' }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div style={{ width: '100%', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem' }}>
          <svg viewBox="0 0 220 120" style={{ width: '100%', height: 'auto' }}>
            {[0, 0.5, 1].map((pct) => (
              <line key={pct} x1="20" y1={100 - pct * 80} x2="200" y2={100 - pct * 80} stroke="var(--color-border)" strokeWidth="0.5" />
            ))}
            <polyline
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={chartData.map((d) => `${20 + (d.day / maxDay) * 180},${100 - (d.cum / maxCum) * 80}`).join(' ')}
            />
            {chartData.map((d) => (
              <circle key={d.day} cx={20 + (d.day / maxDay) * 180} cy={100 - (d.cum / maxCum) * 80} r="3" fill="var(--color-accent)" />
            ))}
            <text x="110" y="115" textAnchor="middle" fill="var(--color-text-muted)" fontSize="8">Days</text>
          </svg>
        </div>

        <Button variant="secondary">Back to Home</Button>
      </div>
    </Layout>
  );
}
