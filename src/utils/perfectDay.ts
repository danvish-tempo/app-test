import type { DailyGoalsDay } from '../types';
import { getToday, isSameDay } from './dates';

export function isPerfectDay(
  habitCompleted: boolean,
  dailyGoals: DailyGoalsDay | null,
): boolean {
  if (!habitCompleted) return false;
  if (!dailyGoals) return false;
  if (!isSameDay(dailyGoals.date, getToday())) return false;
  return dailyGoals.goals.every(g => g.completed);
}
