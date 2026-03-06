import { create } from 'zustand';
import dayjs from 'dayjs';
import * as Haptics from 'expo-haptics';
import { Achievement, Habit, HabitLevel, HabitLog } from '../types/models';
import { energyRepo, habitRepo, initDb, logRepo } from '../services/db';

const defaultAchievements: Achievement[] = [
  { id: 'streak7', title: '7 day streak', description: 'Complete 7 days in a row' },
  { id: 'habit30', title: '30 habits completed', description: 'Log any 30 completions' },
  { id: 'firstmax', title: 'First MAX', description: 'Finish your first MAX level' },
  { id: 'comeback', title: 'Comeback', description: 'Complete after one missed day' },
];

interface HabitState {
  habits: Habit[];
  logs: HabitLog[];
  energyToday: number;
  rescueTokens: number;
  achievements: Achievement[];
  initialized: boolean;
  init: () => void;
  setEnergy: (level: 1 | 2 | 3 | 4 | 5) => void;
  addHabit: (habit: Habit) => void;
  logHabit: (habit: Habit, level: HabitLevel, value?: number) => void;
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  logs: [],
  energyToday: 3,
  rescueTokens: 1,
  achievements: defaultAchievements,
  initialized: false,

  init: () => {
    initDb();
    const today = dayjs().format('YYYY-MM-DD');
    const energy = energyRepo.get(today)?.level ?? 3;
    const habits = habitRepo.all().map((h) => ({ ...h, schedule: JSON.parse((h as any).schedule) }));
    const logs = habits.flatMap((h) => logRepo.byHabit(h.id));

    set({ initialized: true, energyToday: energy, habits, logs });
  },

  setEnergy: (level) => {
    const today = dayjs().format('YYYY-MM-DD');
    energyRepo.set(today, level);
    set({ energyToday: level });
  },

  addHabit: (habit) => {
    habitRepo.insert(habit);
    set((s) => ({ habits: [habit, ...s.habits] }));
  },

  logHabit: (habit, level, value) => {
    const entry: HabitLog = {
      id: Math.random().toString(36).slice(2),
      habitId: habit.id,
      date: dayjs().format('YYYY-MM-DD'),
      level,
      value: value ?? (level === 'mini' ? habit.miniTarget : level === 'normal' ? habit.normalTarget : habit.maxTarget),
      energyLevel: get().energyToday,
    };
    logRepo.insert(entry);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    set((s) => ({ logs: [entry, ...s.logs] }));
  },
}));
