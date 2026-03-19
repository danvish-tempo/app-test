import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import DailyGoalSlotInput from '../../../src/components/DailyGoalSlotInput';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-4)',
  backgroundColor: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-lg)',
  fontSize: 'var(--text-base)',
  color: 'var(--color-text)',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'none' as const,
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--text-xs)',
  fontWeight: 600,
  color: 'var(--color-text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const sectionTitle: React.CSSProperties = {
  fontSize: 'var(--text-lg)',
  fontWeight: 700,
  color: 'var(--color-text)',
  margin: 0,
};

export default function InputShowcase() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Text Inputs */}
        <div>
          <h2 style={sectionTitle}>Text Input</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <span style={labelStyle}>Default</span>
              <input style={inputStyle} type="text" placeholder="Enter your goal..." />
            </div>
            <div>
              <span style={labelStyle}>With value</span>
              <input style={inputStyle} type="text" defaultValue="Finish landing page" />
            </div>
            <div>
              <span style={labelStyle}>Focused (accent border)</span>
              <input style={{ ...inputStyle, borderColor: 'var(--color-accent)' }} type="text" placeholder="Focused state..." />
            </div>
            <div>
              <span style={labelStyle}>Disabled</span>
              <input style={{ ...inputStyle, opacity: 0.4, cursor: 'not-allowed' }} type="text" defaultValue="Cannot edit" disabled />
            </div>
            <div>
              <span style={labelStyle}>Error</span>
              <input style={{ ...inputStyle, borderColor: 'var(--color-danger)' }} type="text" defaultValue="Invalid input" />
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-danger)', margin: '0.25rem 0 0 0' }}>This field is required</p>
            </div>
          </div>
        </div>

        {/* Textarea */}
        <div>
          <h2 style={sectionTitle}>Textarea</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <span style={labelStyle}>Default</span>
              <textarea style={textareaStyle} placeholder="Add a note (optional)" rows={3} />
            </div>
            <div>
              <span style={labelStyle}>With value</span>
              <textarea style={textareaStyle} defaultValue="Completed my morning workout. Felt great after the run!" rows={3} />
            </div>
          </div>
        </div>

        {/* Underline Input (from DailyGoalSlotInput) */}
        <div>
          <h2 style={sectionTitle}>Underline Input</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <span style={labelStyle}>Default</span>
              <input style={{
                width: '100%', padding: 'var(--space-2) 0', background: 'transparent',
                border: 'none', borderBottom: '1px solid var(--color-border)',
                color: 'var(--color-text)', fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-sans)', outline: 'none',
              }} type="text" placeholder="What's your high impact?" />
            </div>
            <div>
              <span style={labelStyle}>Focused</span>
              <input style={{
                width: '100%', padding: 'var(--space-2) 0', background: 'transparent',
                border: 'none', borderBottom: '1px solid var(--color-accent)',
                color: 'var(--color-text)', fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-sans)', outline: 'none',
              }} type="text" placeholder="Focused state..." />
            </div>
            <div>
              <span style={labelStyle}>Completed (strikethrough)</span>
              <input style={{
                width: '100%', padding: 'var(--space-2) 0', background: 'transparent',
                border: 'none', borderBottom: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)', fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-sans)', outline: 'none',
                textDecoration: 'line-through', opacity: 0.6,
              }} type="text" defaultValue="Reply to pending emails" disabled />
            </div>
          </div>
        </div>

        {/* Goal Slot Inputs */}
        <div>
          <h2 style={sectionTitle}>Goal Slot Input</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            <DailyGoalSlotInput icon={'\u{1F3AF}'} label="High Impact" text="" completed={false} onTextChange={() => {}} onToggle={() => {}} />
            <DailyGoalSlotInput icon={'\u{23F3}'} label="Been Avoiding" text="Reply to pending emails" completed={false} onTextChange={() => {}} onToggle={() => {}} />
            <DailyGoalSlotInput icon={'\u{26A1}'} label="Quick Win" text="10-min stretch" completed={true} onTextChange={() => {}} onToggle={() => {}} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
