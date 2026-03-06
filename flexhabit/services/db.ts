import * as SQLite from 'expo-sqlite';
import { Habit, HabitLog } from '../types/models';

const db = SQLite.openDatabaseSync('flexhabit.db');

export const initDb = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      miniTarget INTEGER,
      normalTarget INTEGER,
      maxTarget INTEGER,
      unit TEXT,
      category TEXT,
      color TEXT,
      icon TEXT,
      schedule TEXT,
      createdAt TEXT
    );

    CREATE TABLE IF NOT EXISTS habit_logs (
      id TEXT PRIMARY KEY NOT NULL,
      habitId TEXT,
      date TEXT,
      level TEXT,
      value INTEGER,
      energyLevel INTEGER,
      note TEXT
    );

    CREATE TABLE IF NOT EXISTS energy_entries (
      date TEXT PRIMARY KEY NOT NULL,
      level INTEGER
    );
  `);
};

export const habitRepo = {
  all: (): Habit[] => db.getAllSync('SELECT * FROM habits ORDER BY createdAt DESC') as Habit[],
  insert: (habit: Habit) =>
    db.runSync(
      `INSERT INTO habits (id,title,description,miniTarget,normalTarget,maxTarget,unit,category,color,icon,schedule,createdAt)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        habit.id,
        habit.title,
        habit.description ?? '',
        habit.miniTarget,
        habit.normalTarget,
        habit.maxTarget,
        habit.unit,
        habit.category,
        habit.color,
        habit.icon,
        JSON.stringify(habit.schedule),
        habit.createdAt,
      ],
    ),
};

export const logRepo = {
  byHabit: (habitId: string): HabitLog[] =>
    db.getAllSync('SELECT * FROM habit_logs WHERE habitId = ? ORDER BY date DESC', [habitId]) as HabitLog[],
  insert: (log: HabitLog) =>
    db.runSync(
      `INSERT INTO habit_logs (id,habitId,date,level,value,energyLevel,note)
       VALUES (?,?,?,?,?,?,?)`,
      [log.id, log.habitId, log.date, log.level, log.value, log.energyLevel, log.note ?? ''],
    ),
};

export const energyRepo = {
  set: (date: string, level: number) =>
    db.runSync('INSERT OR REPLACE INTO energy_entries (date, level) VALUES (?, ?)', [date, level]),
  get: (date: string) =>
    db.getFirstSync<{ date: string; level: number }>('SELECT * FROM energy_entries WHERE date = ?', [date]),
};
