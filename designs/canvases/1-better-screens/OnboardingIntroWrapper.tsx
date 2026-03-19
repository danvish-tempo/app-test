import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';

export default function OnboardingIntroWrapper() {
  return (
    <Layout centered>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em', textAlign: 'center' }}>
          Get <span style={{ color: 'var(--color-accent)' }}>1%</span> better
          <br />
          at one thing
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-lg)', maxWidth: 280, lineHeight: 1.5, textAlign: 'center' }}>
          Pick one goal. Prove it daily. Miss two days and you start over.
        </p>
        <div style={{ width: '100%', maxWidth: 300, marginTop: '1rem' }}>
          <Button>Start</Button>
        </div>
      </div>
    </Layout>
  );
}
