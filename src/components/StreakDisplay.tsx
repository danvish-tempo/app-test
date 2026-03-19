import styles from './StreakDisplay.module.css';

interface StreakDisplayProps {
  count: number;
}

export default function StreakDisplay({ count }: StreakDisplayProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.number}>{count}</span>
      <span className={styles.label}>day streak</span>
    </div>
  );
}
