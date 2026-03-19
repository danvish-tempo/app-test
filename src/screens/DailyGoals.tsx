import Layout from '../components/Layout';
import Button from '../components/Button';
import ModeNav from '../components/ModeNav';
import ThemeToggle from '../components/ThemeToggle';
import DailyGoalSlotInput from '../components/DailyGoalSlotInput';
import { useAppState, useAppDispatch } from '../context/AppContext';
import { useDailyGoalsReset } from '../hooks/useDailyGoalsReset';
import { isPerfectDay } from '../utils/perfectDay';
import { calculateTodayStatus } from '../utils/streak';
import type { DailyGoalSlot } from '../types';
import styles from './DailyGoals.module.css';

const SLOTS: { slot: DailyGoalSlot; icon: string; label: string }[] = [
  { slot: 'high-impact', icon: '\u{1F3AF}', label: 'High Impact' },
  { slot: 'been-avoiding', icon: '\u{23F3}', label: 'Been Avoiding' },
  { slot: 'quick-win', icon: '\u{26A1}', label: 'Quick Win' },
];

export default function DailyGoals() {
  const { user, checkins, dailyGoals, activeMode } = useAppState();
  const dispatch = useAppDispatch();

  useDailyGoalsReset();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const completedCount = dailyGoals
    ? dailyGoals.goals.filter(g => g.completed).length
    : 0;

  const habitCompleted = user
    ? calculateTodayStatus(user.lastCheckinDate, checkins) === 'completed'
    : false;

  const perfectDay = isPerfectDay(habitCompleted, dailyGoals);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <ModeNav
          activeMode={activeMode}
          onModeChange={mode => dispatch({ type: 'SET_ACTIVE_MODE', payload: mode })}
        />

        <div className={styles.header}>
          <p className={styles.date}>{dateStr}</p>
          <h1 className={styles.title}>What are your 3 goals for today?</h1>
          <div className={`${styles.badge} ${completedCount === 3 ? styles.badgeComplete : ''}`}>
            {completedCount}/3
          </div>
        </div>

        <div className={styles.goalsList}>
          {SLOTS.map(({ slot, icon, label }) => {
            const goal = dailyGoals?.goals.find(g => g.slot === slot);
            return (
              <DailyGoalSlotInput
                key={slot}
                icon={icon}
                label={label}
                text={goal?.text ?? ''}
                completed={goal?.completed ?? false}
                onTextChange={text =>
                  dispatch({ type: 'SET_DAILY_GOAL_TEXT', payload: { slot, text } })
                }
                onToggle={() =>
                  dispatch({ type: 'TOGGLE_DAILY_GOAL', payload: { slot } })
                }
              />
            );
          })}
        </div>

        {perfectDay && (
          <div className={styles.perfectDay}>
            <span className={styles.perfectDayIcon}>{'\u{2B50}'}</span>
            <span>Perfect Day!</span>
          </div>
        )}

        <div className={styles.actions}>
          <Button
            variant="secondary"
            onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'progress' })}
          >
            View Progress
          </Button>
          <div className={styles.themeRow}>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </Layout>
  );
}
