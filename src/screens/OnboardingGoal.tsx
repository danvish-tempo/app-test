import { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import NavHeader from '../components/NavHeader';
import GoalCard from '../components/GoalCard';
import { useAppDispatch } from '../context/AppContext';
import type { GoalType } from '../types';
import styles from './OnboardingGoal.module.css';

const GOALS: { type: GoalType; icon: string; label: string }[] = [
  { type: 'gym', icon: '💪', label: 'Gym' },
  { type: 'coding', icon: '💻', label: 'Coding' },
  { type: 'reading', icon: '📖', label: 'Reading' },
  { type: 'meditation', icon: '🧘', label: 'Meditation' },
  { type: 'custom', icon: '✏️', label: 'Custom' },
];

export default function OnboardingGoal() {
  const dispatch = useAppDispatch();
  const [selected, setSelected] = useState<GoalType | null>(null);
  const [customName, setCustomName] = useState('');

  const canContinue = selected && (selected !== 'custom' || customName.trim().length > 0);

  function handleContinue() {
    if (!selected) return;
    dispatch({
      type: 'SET_PENDING_GOAL',
      payload: {
        goalType: selected,
        customGoalName: selected === 'custom' ? customName.trim() : undefined,
      },
    });
  }

  return (
    <Layout>
      <div className={styles.wrapper}>
        <NavHeader
          title="Choose your one goal"
          onBack={() => dispatch({ type: 'SET_SCREEN', payload: 'onboarding-intro' })}
        />
        <p className={styles.warning}>You can't easily change this later</p>

        <div className={styles.grid}>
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

        {selected === 'custom' && (
          <input
            className={styles.customInput}
            type="text"
            placeholder="Enter your goal..."
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            maxLength={30}
            autoFocus
          />
        )}

        <div className={styles.cta}>
          <Button onClick={handleContinue} disabled={!canContinue}>
            Continue
          </Button>
        </div>
      </div>
    </Layout>
  );
}

