import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import dayjs from 'dayjs';
import { HabitLog } from '../types/models';

export const Heatmap: React.FC<{ logs: HabitLog[] }> = ({ logs }) => {
  const cells = Array.from({ length: 42 }).map((_, i) => {
    const date = dayjs().subtract(41 - i, 'day').format('YYYY-MM-DD');
    const log = logs.find((l) => l.date === date);
    return { date, level: log?.level };
  });

  return (
    <View>
      <Text style={styles.title}>Heatmap (6 недель)</Text>
      <View style={styles.grid}>
        {cells.map((cell) => (
          <View
            key={cell.date}
            style={[
              styles.cell,
              cell.level === 'max' && { backgroundColor: '#00C48C' },
              cell.level === 'normal' && { backgroundColor: '#56CCF2' },
              cell.level === 'mini' && { backgroundColor: '#FDBA2D' },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontWeight: '700', marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  cell: { width: 18, height: 18, borderRadius: 4, backgroundColor: '#ECEFF5' },
});
