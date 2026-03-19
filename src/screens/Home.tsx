import Layout from '../components/Layout';
import Button from '../components/Button';
import ModeNav from '../components/ModeNav';
import ThemeToggle from '../components/ThemeToggle';
import StreakDisplay from '../components/StreakDisplay';
import StatusBadge from '../components/StatusBadge';
import { useAppState, useAppDispatch } from '../context/AppContext';
import { useStreak } from '../hooks/useStreak';
import { useNotifications } from '../hooks/useNotifications';
import { calculateTodayStatus } from '../utils/streak';
import styles from './Home.module.css';

const GOAL_LABELS: Record<string, string> = {
  gym: 'Gym',
  coding: 'Coding',
  reading: 'Reading',
  meditation: 'Meditation',
};

export default function Home() {
  const { user, checkins, activeMode } = useAppState();
  const dispatch = useAppDispatch();

  useStreak();
  useNotifications();

  if (!user) return null;

  const todayStatus = calculateTodayStatus(user.lastCheckinDate, checkins);
  const goalName =
    user.goalType === 'custom' ? user.customGoalName : GOAL_LABELS[user.goalType];
  const isCompleted = todayStatus === 'completed';

  return (
    <Layout>
      <div className={styles.wrapper}>
        <ModeNav
          activeMode={activeMode}
          onModeChange={mode => dispatch({ type: 'SET_ACTIVE_MODE', payload: mode })}
        />
        <p className={styles.goalName}>{goalName}</p>

        <div className={styles.streakSection}>
          <StreakDisplay count={user.currentStreak} />
          <StatusBadge status={todayStatus} />
        </div>

        {user.consecutiveMisses === 1 && (
          <p className={styles.missWarning}>
            You missed yesterday. Don't lose your streak!
          </p>
        )}

        <div className={styles.actions}>
          <Button
            onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'proof' })}
            disabled={isCompleted}
          >
            {isCompleted ? 'Done for today' : 'Submit Proof'}
          </Button>

          <Button
            variant="secondary"
            onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'progress' })}
          >
            View Progress
          </Button>
        </div>

        <div className={styles.footer}>
          {user.bestStreak > 0 && (
            <p className={styles.bestStreak}>Best streak: {user.bestStreak} days</p>
          )}
          <ThemeToggle />
        </div>
      </div>
    </Layout>
  );
}
