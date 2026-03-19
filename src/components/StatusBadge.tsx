import type { DayStatus } from '../types';
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
  status: DayStatus;
}

const STATUS_CONFIG: Record<DayStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'pending' },
  completed: { label: 'Completed', className: 'completed' },
  missed: { label: 'Missed', className: 'missed' },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`${styles.badge} ${styles[config.className]}`}>
      {config.label}
    </span>
  );
}
