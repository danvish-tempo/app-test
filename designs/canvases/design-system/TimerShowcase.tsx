import '../../../src/styles/global.css';
import Timer from '../../../src/components/Timer';

export default function TimerShowcase() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--color-bg)', minHeight: '100vh' }}>
      <h2 style={{ color: 'var(--color-text)', fontSize: '1.25rem', fontWeight: 600 }}>Timer</h2>
      <Timer onStop={() => {}} />
    </div>
  );
}
