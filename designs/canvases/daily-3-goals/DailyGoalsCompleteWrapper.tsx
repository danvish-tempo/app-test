import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import ModeNav from '../../../src/components/ModeNav';
import DailyGoalSlotInput from '../../../src/components/DailyGoalSlotInput';

export default function DailyGoalsCompleteWrapper() {
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '1rem', flex: 1 }}>
        <ModeNav activeMode="goals" onModeChange={() => {}} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', textAlign: 'center' }}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontWeight: 500 }}>{dateStr}</p>
          <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
            What are your 3 goals for today?
          </h1>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(52, 211, 153, 0.15)',
            border: '1px solid var(--color-success)',
            fontSize: 'var(--text-sm)',
            fontWeight: 700,
            color: 'var(--color-success)',
            fontFamily: 'var(--font-mono)',
          }}>
            3/3
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <DailyGoalSlotInput icon={'\u{1F3AF}'} label="High Impact" text="Finish landing page redesign" completed={true} onTextChange={() => {}} onToggle={() => {}} />
          <DailyGoalSlotInput icon={'\u{23F3}'} label="Been Avoiding" text="Reply to pending emails" completed={true} onTextChange={() => {}} onToggle={() => {}} />
          <DailyGoalSlotInput icon={'\u{26A1}'} label="Quick Win" text="10-min stretch" completed={true} onTextChange={() => {}} onToggle={() => {}} />
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '1rem',
          borderRadius: '1rem',
          background: 'rgba(52, 211, 153, 0.1)',
          border: '1px solid var(--color-success)',
          color: 'var(--color-success)',
          fontWeight: 700,
          fontSize: 'var(--text-lg)',
        }}>
          <span style={{ fontSize: '1.5rem' }}>{'\u{2B50}'}</span>
          <span>Perfect Day!</span>
        </div>
      </div>
    </Layout>
  );
}
