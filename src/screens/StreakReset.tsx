import Layout from '../components/Layout';
import Button from '../components/Button';
import { useAppState, useAppDispatch } from '../context/AppContext';
import styles from './StreakReset.module.css';

export default function StreakReset() {
  const { streakHistory } = useAppState();
  const dispatch = useAppDispatch();

  const lastStreak = streakHistory.length > 0
    ? streakHistory[streakHistory.length - 1].streakLength
    : 0;

  return (
    <div className={styles.overlay}>
      <Layout centered>
        <div className={styles.content}>
          <h1 className={styles.title}>Your streak is gone.</h1>
          <p className={styles.subtitle}>You missed 2 days.</p>

          {lastStreak > 0 && (
            <div className={styles.previousStreak}>
              <span className={styles.streakNumber}>{lastStreak}</span>
              <span className={styles.streakLabel}>days lost</span>
            </div>
          )}

          <div className={styles.cta}>
            <Button onClick={() => dispatch({ type: 'ACKNOWLEDGE_RESET' })}>
              Start Over
            </Button>
          </div>
        </div>
      </Layout>
    </div>
  );
}
