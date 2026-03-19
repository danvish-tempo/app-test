import styles from './DailyGoalSlotInput.module.css';

interface DailyGoalSlotInputProps {
  icon: string;
  label: string;
  text: string;
  completed: boolean;
  onTextChange: (text: string) => void;
  onToggle: () => void;
}

export default function DailyGoalSlotInput({
  icon,
  label,
  text,
  completed,
  onTextChange,
  onToggle,
}: DailyGoalSlotInputProps) {
  return (
    <div className={`${styles.card} ${completed ? styles.completed : ''}`}>
      <div className={styles.header}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.label}>{label}</span>
        <button
          className={`${styles.checkbox} ${completed ? styles.checked : ''}`}
          onClick={onToggle}
          disabled={text.trim() === ''}
          aria-label={completed ? `Mark "${label}" incomplete` : `Mark "${label}" complete`}
        >
          {completed && (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>
      <input
        className={`${styles.input} ${completed ? styles.inputCompleted : ''}`}
        type="text"
        placeholder={`What's your ${label.toLowerCase()}?`}
        value={text}
        onChange={e => onTextChange(e.target.value)}
        disabled={completed}
      />
    </div>
  );
}
