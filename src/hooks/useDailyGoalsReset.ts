import { useEffect } from 'react';
import { useAppState, useAppDispatch } from '../context/AppContext';
import { getToday, isSameDay } from '../utils/dates';

export function useDailyGoalsReset() {
  const { dailyGoals } = useAppState();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!dailyGoals) return;
    const today = getToday();
    if (!isSameDay(dailyGoals.date, today)) {
      dispatch({ type: 'RESET_DAILY_GOALS' });
    }
  }, [dailyGoals, dispatch]);
}
