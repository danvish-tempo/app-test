import '../../../src/styles/global.css';
import Button from '../../../src/components/Button';

export default function ButtonShowcase() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', backgroundColor: 'var(--color-bg)', minHeight: '100vh' }}>
      <h2 style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)', fontWeight: 700, margin: 0 }}>Primary</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Button>Primary Button</Button>
        <Button disabled>Primary Disabled</Button>
        <Button fullWidth={false}>Primary Inline</Button>
      </div>

      <h2 style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)', fontWeight: 700, margin: 0 }}>Secondary</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Button variant="secondary">Secondary Button</Button>
        <Button variant="secondary" disabled>Secondary Disabled</Button>
        <Button variant="secondary" fullWidth={false}>Secondary Inline</Button>
      </div>

      <h2 style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)', fontWeight: 700, margin: 0 }}>Danger</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Button variant="danger">Danger Button</Button>
        <Button variant="danger" disabled>Danger Disabled</Button>
        <Button variant="danger" fullWidth={false}>Danger Inline</Button>
      </div>
    </div>
  );
}
