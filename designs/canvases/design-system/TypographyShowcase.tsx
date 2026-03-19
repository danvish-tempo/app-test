import '../../../src/styles/global.css';

export default function TypographyShowcase() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--color-bg)', minHeight: '100vh' }}>
      <h2 style={{ color: 'var(--color-text)', fontSize: '1.25rem', fontWeight: 600 }}>Typography &amp; Colors</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <span style={{ fontSize: 'var(--text-streak)', fontWeight: 800, lineHeight: 1, background: 'linear-gradient(135deg, var(--color-accent), var(--color-success))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>42</span>
        <span style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--color-text)' }}>Heading 3XL</span>
        <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text)' }}>Heading 2XL</span>
        <span style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--color-text)' }}>Heading XL</span>
        <span style={{ fontSize: 'var(--text-lg)', fontWeight: 500, color: 'var(--color-text)' }}>Body Large</span>
        <span style={{ fontSize: 'var(--text-base)', color: 'var(--color-text)' }}>Body Base</span>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Body Small (muted)</span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Label XS</span>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '0.5rem 0' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <label style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Color Palette</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
          {[
            { name: 'Accent', var: '--color-accent' },
            { name: 'Success', var: '--color-success' },
            { name: 'Warning', var: '--color-warning' },
            { name: 'Danger', var: '--color-danger' },
            { name: 'Surface', var: '--color-surface' },
            { name: 'Border', var: '--color-border' },
          ].map((c) => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: `var(${c.var})`, border: '1px solid var(--color-border)' }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
