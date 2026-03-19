import { useState } from 'react';
import '../../../src/styles/global.css';
import GoalCard from '../../../src/components/GoalCard';

const GOALS = [
  { type: 'gym', icon: '💪', label: 'Gym' },
  { type: 'coding', icon: '💻', label: 'Coding' },
  { type: 'reading', icon: '📖', label: 'Reading' },
  { type: 'meditation', icon: '🧘', label: 'Meditation' },
  { type: 'custom', icon: '✏️', label: 'Custom' },
];

export default function GoalCardShowcase() {
  const [selected, setSelected] = useState('coding');

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--color-bg)', minHeight: '100vh' }}>
      <h2 style={{ color: 'var(--color-text)', fontSize: '1.25rem', fontWeight: 600 }}>Goal Cards</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
        {GOALS.map((goal) => (
          <GoalCard
            key={goal.type}
            icon={goal.icon}
            label={goal.label}
            selected={selected === goal.type}
            onClick={() => setSelected(goal.type)}
          />
        ))}
      </div>
    </div>
  );
}
