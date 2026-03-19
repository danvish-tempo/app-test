import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';

export default function ProofWrapper() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--color-accent)', fontSize: 'var(--text-sm)' }}>&larr; Back</span>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>Submit Proof</h2>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '0.25rem' }}>
          <div style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-accent)', color: '#fff', textAlign: 'center', fontSize: 'var(--text-sm)', fontWeight: 500 }}>Upload Photo</div>
          <div style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', color: 'var(--color-text-muted)', textAlign: 'center', fontSize: 'var(--text-sm)', fontWeight: 500 }}>Log Time</div>
        </div>
        <div style={{ width: '100%', padding: '2.5rem', border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', color: 'var(--color-text-muted)' }}>
          <span style={{ fontSize: '2rem' }}>📷</span>
          <span>Take or upload a photo</span>
        </div>
        <textarea
          placeholder="Add a note (optional)"
          rows={3}
          style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-base)', color: 'var(--color-text)', resize: 'none', fontFamily: 'inherit' }}
        />
        <Button disabled>Submit</Button>
      </div>
    </Layout>
  );
}
