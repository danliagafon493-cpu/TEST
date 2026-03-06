import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useHabitStore } from '../store/useHabitStore';

export default function ProfileScreen() {
  const achievements = useHabitStore((s) => s.achievements);
  const rescueTokens = useHabitStore((s) => s.rescueTokens);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.title}>Rescue Tokens</Text>
        <Text style={styles.big}>🛟 {rescueTokens} / week</Text>
        <Text style={styles.sub}>Используй токен, чтобы восстановить серию после пропуска.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Achievements</Text>
        {achievements.map((a) => (
          <View key={a.id} style={styles.item}>
            <Text style={styles.itemTitle}>🏆 {a.title}</Text>
            <Text style={styles.sub}>{a.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.sub}>• Smart reminders enabled</Text>
        <Text style={styles.sub}>• Dark / light theme follow system</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { padding: 16, gap: 10, paddingBottom: 100 },
  h1: { fontSize: 28, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, gap: 6 },
  title: { fontWeight: '700' },
  big: { fontSize: 28, fontWeight: '700' },
  sub: { color: '#6E6E78' },
  item: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#ECEFF5' },
  itemTitle: { fontWeight: '600' },
});
