import dayjs from 'dayjs';
import { HabitLog, StreakStats } from '../types/models';

/**
 * Flexible streak algorithm:
 * - normal/max count as ideal day
 * - mini counts as flex day and keeps streak alive
 * - gap (skipped day) breaks streak unless rescued externally
 */
export const calculateStreak = (logs: HabitLog[]): StreakStats => {
  if (!logs.length) {
    return { currentStreak: 0, idealDays: 0, flexDays: 0 };
  }

  const byDate = new Map<string, HabitLog>();
  logs
    .slice()
    .sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf())
    .forEach((log) => byDate.set(log.date, log));

  const sortedDates = Array.from(byDate.keys()).sort();
  let cursor = dayjs(sortedDates[sortedDates.length - 1]);
  let currentStreak = 0;
  let idealDays = 0;
  let flexDays = 0;

  // Walk backward until the first missing day.
  while (true) {
    const key = cursor.format('YYYY-MM-DD');
    const log = byDate.get(key);
    if (!log) break;

    currentStreak += 1;
    if (log.level === 'mini') {
      flexDays += 1;
    } else {
      idealDays += 1;
    }

    cursor = cursor.subtract(1, 'day');
  }
  return {
    currentStreak,
    idealDays,
    flexDays,
    lastCompleted: sortedDates[sortedDates.length - 1],
  };
};

export const recommendationByEnergy = (energy: number): 'mini' | 'normal' | 'max' => {
  if (energy <= 2) return 'mini';
  if (energy <= 4) return 'normal';
  return 'max';
};
