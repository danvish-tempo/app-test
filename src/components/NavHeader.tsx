import styles from './NavHeader.module.css';

interface NavHeaderProps {
  title: string;
  onBack: () => void;
}

export default function NavHeader({ title, onBack }: NavHeaderProps) {
  return (
    <div className={styles.header}>
      <button className={styles.back} onClick={onBack}>
        &larr; Back
      </button>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}
