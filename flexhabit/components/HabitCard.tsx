import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import dayjs from 'dayjs';
import { Habit } from '../types/models';
import { calculateStreak } from '../utils/streak';
import { useHabitStore } from '../store/useHabitStore';

export const HabitCard: React.FC<{ habit: Habit; onOpen: () => void }> = ({ habit, onOpen }) => {
  const logs = useHabitStore((s) => s.logs.filter((l) => l.habitId === habit.id));
  const logHabit = useHabitStore((s) => s.logHabit);
  const streak = useMemo(() => calculateStreak(logs), [logs]);

  const today = dayjs().format('YYYY-MM-DD');
  const completedToday = logs.find((log) => log.date === today);

  return (
    <Pressable style={[styles.card, { borderLeftColor: habit.color }]} onPress={onOpen}>
      <View style={styles.top}>
        <Text style={styles.title}>{habit.icon} {habit.title}</Text>
        <Text style={styles.streak}>🔥 {streak.idealDays}  🟡 {streak.flexDays}</Text>
      </View>
      <Text style={styles.desc}>{habit.description || 'No description yet'}</Text>
      <View style={styles.actions}>
        {(['mini', 'normal', 'max'] as const).map((level) => (
          <Pressable
            key={level}
            onPress={() => logHabit(habit, level)}
            style={[styles.btn, completedToday?.level === level && styles.btnActive]}
          >
            <Text style={styles.btnText}>{level.toUpperCase()}</Text>
          </Pressable>
        ))}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 16, gap: 10, borderLeftWidth: 4 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700' },
  streak: { fontSize: 12, color: '#666' },
  desc: { color: '#666' },
  actions: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, padding: 8, borderRadius: 10, backgroundColor: '#F0F2F8', alignItems: 'center' },
  btnActive: { backgroundColor: '#DAD4FF' },
  btnText: { fontWeight: '600', fontSize: 12 },
});
