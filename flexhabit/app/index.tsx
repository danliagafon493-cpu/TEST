import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import ConfettiCannon from 'react-native-confetti-cannon';
import { EnergyCheckin } from '../components/EnergyCheckin';
import { HabitCard } from '../components/HabitCard';
import { useHabitStore } from '../store/useHabitStore';

export default function HomeScreen() {
  const router = useRouter();
  const habits = useHabitStore((s) => s.habits);
  const energyToday = useHabitStore((s) => s.energyToday);
  const setEnergy = useHabitStore((s) => s.setEnergy);
  const logs = useHabitStore((s) => s.logs);
  const [showConfetti, setShowConfetti] = useState(false);

  React.useEffect(() => {
    if (logs.length > 0 && logs[0].level === 'max') {
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 1500);
      return () => clearTimeout(t);
    }
  }, [logs]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {showConfetti && <ConfettiCannon count={45} origin={{ x: 180, y: 0 }} fadeOut />}
      <Text style={styles.h1}>FlexHabit</Text>
      <Text style={styles.sub}>Гибкий трекер привычек под уровень энергии</Text>
      <EnergyCheckin value={energyToday} onChange={setEnergy} />

      <View style={styles.listHead}>
        <Text style={styles.section}>Today habits</Text>
      </View>

      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} onOpen={() => router.push(`/habit/${habit.id}`)} />
      ))}

      {!habits.length && <Text style={styles.empty}>Добавь первую привычку на экране Add.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { padding: 16, gap: 12, paddingBottom: 110 },
  h1: { fontSize: 28, fontWeight: '700' },
  sub: { color: '#667085', marginBottom: 6 },
  section: { fontSize: 18, fontWeight: '700' },
  listHead: { marginTop: 6 },
  empty: { color: '#6A7180', padding: 10 },
});
