export type HabitLevel = 'mini' | 'normal' | 'max';
export type HabitUnit = 'minutes' | 'reps' | 'pages' | 'boolean';
export type HabitSchedule = { type: 'daily' } | { type: 'custom'; days: number[] };

export interface Habit {
  id: string;
  title: string;
  description?: string;
  miniTarget: number;
  normalTarget: number;
  maxTarget: number;
  unit: HabitUnit;
  category: string;
  color: string;
  icon: string;
  schedule: HabitSchedule;
  createdAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  level: HabitLevel;
  value: number;
  energyLevel: number;
  note?: string;
}

export interface EnergyEntry {
  date: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt?: string;
}

export interface StreakStats {
  currentStreak: number;
  idealDays: number;
  flexDays: number;
  lastCompleted?: string;
}
