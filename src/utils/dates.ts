export function getToday(): string {
  return formatDate(new Date());
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isSameDay(a: string, b: string): boolean {
  return a === b;
}

export function daysBetween(a: string, b: string): number {
  const dateA = new Date(a + 'T00:00:00');
  const dateB = new Date(b + 'T00:00:00');
  const diff = Math.abs(dateB.getTime() - dateA.getTime());
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

export function daysSince(dateStr: string): number {
  return daysBetween(dateStr, getToday());
}
