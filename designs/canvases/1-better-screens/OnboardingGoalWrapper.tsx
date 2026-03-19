import '../../../src/styles/global.css';
import Layout from '../../../src/components/Layout';
import Button from '../../../src/components/Button';
import GoalCard from '../../../src/components/GoalCard';

const GOALS = [
  { type: 'gym', icon: '💪', label: 'Gym' },
  { type: 'coding', icon: '💻', label: 'Coding' },
  { type: 'reading', icon: '📖', label: 'Reading' },
  { type: 'meditation', icon: '🧘', label: 'Meditation' },
  { type: 'custom', icon: '✏️', label: 'Custom' },
];

export default function OnboardingGoalWrapper() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '2.5rem' }}>
        <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, textAlign: 'center' }}>Choose your one goal</h2>
        <p style={{ color: 'var(--color-warning)', fontSize: 'var(--text-sm)', textAlign: 'center' }}>You can't easily change this later</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
          {GOALS.map((goal) => (
            <GoalCard
              key={goal.type}
              icon={goal.icon}
              label={goal.label}
              selected={goal.type === 'coding'}
              onClick={() => {}}
            />
          ))}
        </div>
        <div style={{ marginTop: '1rem' }}>
          <Button>Continue</Button>
        </div>
      </div>
    </Layout>
  );
}
