import type { Checkin, DayStatus } from '../types';
import { getToday, isSameDay, daysSince } from './dates';

export function calculateTodayStatus(
  lastCheckinDate: string | null,
  checkins: Checkin[],
): DayStatus {
  const today = getToday();
  const todayCheckin = checkins.find((c) => isSameDay(c.date, today));
  if (todayCheckin) return 'completed';

  if (lastCheckinDate && daysSince(lastCheckinDate) >= 2) return 'missed';

  return 'pending';
}

export function detectConsecutiveMisses(lastCheckinDate: string | null): number {
  if (!lastCheckinDate) return 0;
  const missed = daysSince(lastCheckinDate) - 1;
  return Math.max(0, missed);
}

export function shouldResetStreak(consecutiveMisses: number): boolean {
  return consecutiveMisses >= 2;
}
