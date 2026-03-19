import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import GoalCard from '../../../src/components/GoalCard';
import ModeNav from '../../../src/components/ModeNav';
import StatusBadge from '../../../src/components/StatusBadge';

const sectionTitle: React.CSSProperties = {
  fontSize: 'var(--text-lg)',
  fontWeight: 700,
  color: 'var(--color-text)',
  margin: 0,
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--text-xs)',
  fontWeight: 600,
  color: 'var(--color-text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '0.5rem',
};

/* Pill tab styles matching ProofSubmission */
const tabBarStyle: React.CSSProperties = {
  display: 'flex',
  gap: '0.25rem',
  background: 'var(--color-surface)',
  borderRadius: 'var(--radius-lg)',
  padding: '0.25rem',
};

const tabStyle: React.CSSProperties = {
  flex: 1,
  padding: '0.75rem',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--text-sm)',
  fontWeight: 500,
  color: 'var(--color-text-muted)',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
  textAlign: 'center',
};

const activeTabStyle: React.CSSProperties = {
  ...tabStyle,
  background: 'var(--color-accent)',
  color: '#fff',
};

/* Custom checkbox */
function Checkbox({ checked, label }: { checked: boolean; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
      <div style={{
        width: '24px', height: '24px', borderRadius: 'var(--radius-sm)',
        border: checked ? 'none' : '2px solid var(--color-border)',
        backgroundColor: checked ? 'var(--color-accent)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 200ms ease', flexShrink: 0,
      }}>
        {checked && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7L5.5 10L11.5 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span style={{
        fontSize: 'var(--text-base)', color: 'var(--color-text)',
        textDecoration: checked ? 'line-through' : 'none',
        opacity: checked ? 0.6 : 1,
      }}>{label}</span>
    </div>
  );
}

/* Custom radio */
function Radio({ checked, label }: { checked: boolean; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
      <div style={{
        width: '22px', height: '22px', borderRadius: '9999px',
        border: `2px solid ${checked ? 'var(--color-accent)' : 'var(--color-border)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 200ms ease', flexShrink: 0,
      }}>
        {checked && (
          <div style={{ width: '12px', height: '12px', borderRadius: '9999px', backgroundColor: 'var(--color-accent)' }} />
        )}
      </div>
      <span style={{ fontSize: 'var(--text-base)', color: 'var(--color-text)' }}>{label}</span>
    </div>
  );
}

/* Toggle switch */
function Toggle({ on, label }: { on: boolean; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 'var(--text-base)', color: 'var(--color-text)' }}>{label}</span>
      <div style={{
        width: '44px', height: '24px', borderRadius: '9999px',
        backgroundColor: on ? 'var(--color-success)' : 'var(--color-surface-hover)',
        border: on ? 'none' : '1px solid var(--color-border)',
        position: 'relative', cursor: 'pointer', transition: 'all 200ms ease',
      }}>
        <div style={{
          width: '20px', height: '20px', borderRadius: '9999px',
          backgroundColor: '#fff',
          position: 'absolute', top: '2px',
          left: on ? '22px' : '2px',
          transition: 'left 200ms ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        }} />
      </div>
    </div>
  );
}

/* Circle checkbox (from DailyGoalSlotInput) */
function CircleCheck({ checked, label }: { checked: boolean; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '9999px',
        border: checked ? 'none' : '2px solid var(--color-border)',
        backgroundColor: checked ? 'var(--color-success)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: checked ? 'var(--color-bg)' : 'transparent',
        flexShrink: 0,
      }}>
        {checked && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span style={{
        fontSize: 'var(--text-base)', color: checked ? 'var(--color-text-muted)' : 'var(--color-text)',
        textDecoration: checked ? 'line-through' : 'none',
      }}>{label}</span>
    </div>
  );
}

export default function SelectionShowcase() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Goal Cards */}
        <div>
          <h2 style={sectionTitle}>Goal Cards</h2>
          <p style={labelStyle}>Single select — tap to pick</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            <GoalCard icon={'\u{1F3CB}'} label="Gym" selected={false} onClick={() => {}} />
            <GoalCard icon={'\u{1F4BB}'} label="Coding" selected={true} onClick={() => {}} />
            <GoalCard icon={'\u{1F4D6}'} label="Reading" selected={false} onClick={() => {}} />
          </div>
        </div>

        {/* Mode Nav (pill toggle) */}
        <div>
          <h2 style={sectionTitle}>Mode Toggle</h2>
          <p style={labelStyle}>Pill-style two-tab nav</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <ModeNav activeMode="streak" onModeChange={() => {}} />
            <ModeNav activeMode="goals" onModeChange={() => {}} />
          </div>
        </div>

        {/* Segmented tabs */}
        <div>
          <h2 style={sectionTitle}>Segmented Tabs</h2>
          <p style={labelStyle}>From proof submission</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={tabBarStyle}>
              <div style={activeTabStyle}>Upload Photo</div>
              <div style={tabStyle}>Log Time</div>
            </div>
            <div style={tabBarStyle}>
              <div style={tabStyle}>Upload Photo</div>
              <div style={activeTabStyle}>Log Time</div>
            </div>
          </div>
        </div>

        {/* Status Badges */}
        <div>
          <h2 style={sectionTitle}>Status Badges</h2>
          <p style={labelStyle}>State indicators</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <StatusBadge status="pending" />
            <StatusBadge status="completed" />
            <StatusBadge status="missed" />
          </div>
        </div>

        {/* Checkboxes */}
        <div>
          <h2 style={sectionTitle}>Checkboxes</h2>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '1rem',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem',
          }}>
            <p style={{ ...labelStyle, margin: 0 }}>Square</p>
            <Checkbox checked={false} label="Unchecked item" />
            <Checkbox checked={true} label="Checked item" />
            <div style={{ borderTop: '1px solid var(--color-border)', margin: '0.25rem 0' }} />
            <p style={{ ...labelStyle, margin: 0 }}>Circle (goal style)</p>
            <CircleCheck checked={false} label="Incomplete goal" />
            <CircleCheck checked={true} label="Completed goal" />
          </div>
        </div>

        {/* Radio buttons */}
        <div>
          <h2 style={sectionTitle}>Radio Buttons</h2>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '1rem',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem',
          }}>
            <Radio checked={true} label="Option A (selected)" />
            <Radio checked={false} label="Option B" />
            <Radio checked={false} label="Option C" />
          </div>
        </div>

        {/* Toggle switches */}
        <div>
          <h2 style={sectionTitle}>Toggles</h2>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: '1rem',
            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', padding: '1rem',
          }}>
            <Toggle on={true} label="Notifications" />
            <Toggle on={false} label="Dark mode" />
            <Toggle on={true} label="Daily reminders" />
          </div>
        </div>

      </div>
    </Layout>
  );
}
