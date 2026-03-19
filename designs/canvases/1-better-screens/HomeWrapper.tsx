import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';
import StreakDisplay from '../../../src/components/StreakDisplay';
import StatusBadge from '../../../src/components/StatusBadge';

export default function HomeWrapper() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', paddingTop: '4rem', flex: 1 }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>
          Coding
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <StreakDisplay count={7} />
          <StatusBadge status="pending" />
        </div>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
          <Button>Submit Proof</Button>
          <Button variant="secondary">View Progress</Button>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)', marginTop: 'auto', paddingBottom: '1rem' }}>
          Best streak: 14 days
        </p>
      </div>
    </Layout>
  );
}
