import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';

export default function StreakResetWrapper() {
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Layout centered>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, color: 'var(--color-danger)' }}>Your streak is gone.</h1>
          <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-text-muted)' }}>You missed 2 days.</p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', margin: '1rem 0' }}>
            <span style={{ fontSize: 'var(--text-streak)', fontWeight: 800, color: 'var(--color-text-muted)', lineHeight: 1, opacity: 0.5 }}>14</span>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>days lost</span>
          </div>
          <div style={{ width: '100%', maxWidth: 300, marginTop: '1rem' }}>
            <Button>Start Over</Button>
          </div>
        </div>
      </Layout>
    </div>
  );
}
