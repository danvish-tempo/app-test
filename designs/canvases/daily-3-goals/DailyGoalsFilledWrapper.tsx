import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import ModeNav from '../../../src/components/ModeNav';
import DailyGoalSlotInput from '../../../src/components/DailyGoalSlotInput';

export default function DailyGoalsFilledWrapper() {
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
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            fontSize: 'var(--text-sm)',
            fontWeight: 700,
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-mono)',
          }}>
            1/3
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <DailyGoalSlotInput icon={'\u{1F3AF}'} label="High Impact" text="Finish landing page redesign" completed={true} onTextChange={() => {}} onToggle={() => {}} />
          <DailyGoalSlotInput icon={'\u{23F3}'} label="Been Avoiding" text="Reply to pending emails" completed={false} onTextChange={() => {}} onToggle={() => {}} />
          <DailyGoalSlotInput icon={'\u{26A1}'} label="Quick Win" text="10-min stretch" completed={false} onTextChange={() => {}} onToggle={() => {}} />
        </div>
      </div>
    </Layout>
  );
}
