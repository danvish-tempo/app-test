import Layout from '../components/Layout';
import Button from '../components/Button';
import { useAppState, useAppDispatch } from '../context/AppContext';
import styles from './OnboardingCommit.module.css';

const GOAL_LABELS: Record<string, string> = {
  gym: 'Gym',
  coding: 'Coding',
  reading: 'Reading',
  meditation: 'Meditation',
};

export default function OnboardingCommit() {
  const { pendingGoal } = useAppState();
  const dispatch = useAppDispatch();

  if (!pendingGoal) return null;

  const goalName =
    pendingGoal.goalType === 'custom'
      ? pendingGoal.customGoalName
      : GOAL_LABELS[pendingGoal.goalType];

  return (
    <Layout centered>
      <div className={styles.content}>
        <p className={styles.label}>You are committing to:</p>
        <h1 className={styles.goal}>{goalName}</h1>
        <p className={styles.sub}>
          Every day. No excuses. Miss 2 days and you start over.
        </p>
        <div className={styles.actions}>
          <Button onClick={() => dispatch({ type: 'CONFIRM_GOAL' })}>
            Lock Goal
          </Button>
          <Button
            variant="secondary"
            onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'onboarding-goal' })}
          >
            Go Back
          </Button>
        </div>
      </div>
    </Layout>
  );
}
