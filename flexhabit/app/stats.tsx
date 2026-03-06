import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { VictoryAxis, VictoryBar, VictoryChart, VictoryPie, VictoryTheme } from 'victory-native';
import { useHabitStore } from '../store/useHabitStore';

export default function StatsScreen() {
  const logs = useHabitStore((s) => s.logs);

  const levelData = useMemo(() => {
    const mini = logs.filter((l) => l.level === 'mini').length;
    const normal = logs.filter((l) => l.level === 'normal').length;
    const max = logs.filter((l) => l.level === 'max').length;
    return [
      { x: 'MINI', y: mini },
      { x: 'NORMAL', y: normal },
      { x: 'MAX', y: max },
    ];
  }, [logs]);

  const energyVsSuccess = useMemo(() => {
    return [1, 2, 3, 4, 5].map((e) => ({
      x: String(e),
      y: logs.filter((l) => l.energyLevel === e).length,
    }));
  }, [logs]);

  const successRate = logs.length ? Math.min(100, Math.round((logs.length / 30) * 100)) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Analytics</Text>
      <View style={styles.card}>
        <Text style={styles.title}>MINI / NORMAL / MAX ratio</Text>
        <VictoryPie
          theme={VictoryTheme.material}
          colorScale={['#FDBA2D', '#56CCF2', '#00C48C']}
          data={levelData}
          width={340}
          height={240}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Energy vs Success</Text>
        <VictoryChart theme={VictoryTheme.material} domainPadding={18} width={340} height={250}>
          <VictoryAxis />
          <VictoryAxis dependentAxis />
          <VictoryBar data={energyVsSuccess} style={{ data: { fill: '#6A5AE0' } }} />
        </VictoryChart>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Weekly summary</Text>
        <Text>Completion rate: {successRate}%</Text>
        <Text>Insight: Ты чаще делаешь привычки при энергии 3-4.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { padding: 16, gap: 10, paddingBottom: 100 },
  h1: { fontSize: 28, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14 },
  title: { fontWeight: '700', marginBottom: 8 },
});
