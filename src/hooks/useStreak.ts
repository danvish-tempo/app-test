import { useEffect } from 'react';
import { useAppState, useAppDispatch } from '../context/AppContext';
import { detectConsecutiveMisses, shouldResetStreak } from '../utils/streak';

export function useStreak() {
  const state = useAppState();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!state.user || !state.user.lastCheckinDate) return;
    if (state.currentScreen === 'streak-reset') return;

    const misses = detectConsecutiveMisses(state.user.lastCheckinDate);

    if (misses === 0) return;

    if (shouldResetStreak(misses)) {
      dispatch({ type: 'RESET_STREAK' });
    } else if (misses !== state.user.consecutiveMisses) {
      dispatch({ type: 'RECORD_MISS', payload: { misses } });
    }
  }, [state.user?.lastCheckinDate, state.currentScreen]);
}
