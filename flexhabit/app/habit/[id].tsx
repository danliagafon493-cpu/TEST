import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Heatmap } from '../../components/Heatmap';
import { useHabitStore } from '../../store/useHabitStore';
import { calculateStreak } from '../../utils/streak';

export default function HabitDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const habit = useHabitStore((s) => s.habits.find((h) => h.id === id));
  const logs = useHabitStore((s) => s.logs.filter((l) => l.habitId === id));

  if (!habit) {
    return <View style={styles.center}><Text>Habit not found</Text></View>;
  }

  const streak = calculateStreak(logs);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{habit.icon} {habit.title}</Text>
      <Text style={styles.subtitle}>{habit.description}</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Streak</Text>
        <Text>Current streak: {streak.currentStreak}</Text>
        <Text>🔥 Ideal days: {streak.idealDays}</Text>
        <Text>🟡 Flex days: {streak.flexDays}</Text>
      </View>

      <View style={styles.card}>
        <Heatmap logs={logs} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Completion history</Text>
        {logs.slice(0, 15).map((log) => (
          <Text key={log.id}>{log.date} — {log.level.toUpperCase()} ({log.value})</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Notes</Text>
        <Text style={{ color: '#6E6E78' }}>AI-подсказка: пробуй выполнять {habit.miniTarget} {habit.unit} даже в загруженные дни.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { padding: 16, gap: 10, paddingBottom: 120 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { color: '#6E6E78' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, gap: 4 },
  cardTitle: { fontWeight: '700', marginBottom: 6 },
});
