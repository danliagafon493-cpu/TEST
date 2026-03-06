import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { energyEmojis, useEnergyRecommendation } from '../hooks/useEnergyRecommendation';

interface Props {
  value: number;
  onChange: (level: 1 | 2 | 3 | 4 | 5) => void;
}

export const EnergyCheckin: React.FC<Props> = ({ value, onChange }) => {
  const { message } = useEnergyRecommendation(value);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Какой у тебя уровень энергии сегодня?</Text>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((level) => (
          <Pressable
            key={level}
            onPress={() => onChange(level as 1 | 2 | 3 | 4 | 5)}
            style={[styles.pill, value === level && styles.active]}
          >
            <Text>{level} {energyEmojis[level as keyof typeof energyEmojis]}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', borderRadius: 16, padding: 14, gap: 8 },
  title: { fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  pill: { borderWidth: 1, borderColor: '#E1E4EE', borderRadius: 10, padding: 10 },
  active: { backgroundColor: '#ECE9FF', borderColor: '#7E73F8' },
  message: { color: '#6E6E78' },
});
