import '../../../src/styles/global.css';
import StreakDisplay from '../../../src/components/StreakDisplay';

export default function StreakShowcase() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', alignItems: 'center', background: 'var(--color-bg)', minHeight: '100vh' }}>
      <h2 style={{ color: 'var(--color-text)', fontSize: '1.25rem', fontWeight: 600 }}>Streak Display</h2>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Day Zero</label>
        <StreakDisplay count={0} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Early Streak</label>
        <StreakDisplay count={7} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Strong Streak</label>
        <StreakDisplay count={42} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>100+ Days</label>
        <StreakDisplay count={128} />
      </div>
    </div>
  );
}
