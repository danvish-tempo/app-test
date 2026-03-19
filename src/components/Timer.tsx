import { useTimer } from '../hooks/useTimer';
import Button from './Button';
import styles from './Timer.module.css';

interface TimerProps {
  onStop: (seconds: number) => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function Timer({ onStop }: TimerProps) {
  const { elapsed, isRunning, start, stop, reset } = useTimer();

  function handleStop() {
    stop();
    onStop(elapsed);
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.time}>{formatTime(elapsed)}</span>
      <div className={styles.controls}>
        {!isRunning && elapsed === 0 && (
          <Button onClick={start}>Start Timer</Button>
        )}
        {isRunning && (
          <Button variant="danger" onClick={handleStop}>
            Stop
          </Button>
        )}
        {!isRunning && elapsed > 0 && (
          <>
            <p className={styles.done}>Session logged: {formatTime(elapsed)}</p>
            <Button variant="secondary" onClick={reset}>
              Reset
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
