import styles from './ModeNav.module.css';

interface ModeNavProps {
  activeMode: 'streak' | 'goals';
  onModeChange: (mode: 'streak' | 'goals') => void;
}

export default function ModeNav({ activeMode, onModeChange }: ModeNavProps) {
  return (
    <div className={styles.nav}>
      <button
        className={`${styles.tab} ${activeMode === 'streak' ? styles.active : ''}`}
        onClick={() => onModeChange('streak')}
      >
        1% Better
      </button>
      <button
        className={`${styles.tab} ${activeMode === 'goals' ? styles.active : ''}`}
        onClick={() => onModeChange('goals')}
      >
        3 Goals
      </button>
    </div>
  );
}
