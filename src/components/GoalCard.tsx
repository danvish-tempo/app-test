import styles from './GoalCard.module.css';

interface GoalCardProps {
  icon: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}

export default function GoalCard({ icon, label, selected, onClick }: GoalCardProps) {
  return (
    <button
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={onClick}
    >
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
