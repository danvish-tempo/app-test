import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';

export default function OnboardingCommitWrapper() {
  return (
    <Layout centered>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-lg)' }}>You are committing to:</p>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--color-accent)' }}>Coding</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', maxWidth: 260, textAlign: 'center' }}>
          Every day. No excuses. Miss 2 days and you start over.
        </p>
        <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
          <Button>Lock Goal</Button>
          <Button variant="secondary">Go Back</Button>
        </div>
      </div>
    </Layout>
  );
}
