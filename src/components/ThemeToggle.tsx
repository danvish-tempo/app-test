import { useAppState, useAppDispatch } from '../context/AppContext';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
  const { theme } = useAppState();
  const dispatch = useAppDispatch();
  const isLight = theme === 'light';

  return (
    <button
      className={styles.toggle}
      onClick={() => dispatch({ type: 'SET_THEME', payload: isLight ? 'dark' : 'light' })}
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
    >
      <span className={`${styles.icon} ${isLight ? styles.sunActive : ''}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.17 3.17L4.23 4.23M11.77 11.77L12.83 12.83M3.17 12.83L4.23 11.77M11.77 4.23L12.83 3.17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className={styles.track}>
        <span className={`${styles.thumb} ${isLight ? styles.thumbLight : ''}`} />
      </span>
      <span className={`${styles.icon} ${!isLight ? styles.moonActive : ''}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M13.5 9.5A5.5 5.5 0 016.5 2.5 6 6 0 1013.5 9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
