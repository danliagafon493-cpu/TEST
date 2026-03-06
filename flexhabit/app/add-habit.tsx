import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, Pressable, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import dayjs from 'dayjs';
import { useHabitStore } from '../store/useHabitStore';
import { HabitUnit } from '../types/models';

const colors = ['#6A5AE0', '#00C48C', '#FF7A59', '#56CCF2', '#FDBA2D'];
const icons = ['📚', '🏋️', '🧘', '💧', '🧠'];

export default function AddHabitScreen() {
  const addHabit = useHabitStore((s) => s.addHabit);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mini, setMini] = useState('5');
  const [normal, setNormal] = useState('20');
  const [max, setMax] = useState('40');
  const [unit, setUnit] = useState<HabitUnit>('minutes');
  const [category, setCategory] = useState('Self growth');
  const [color, setColor] = useState(colors[0]);
  const [icon, setIcon] = useState(icons[0]);

  const save = () => {
    if (!title.trim()) return;
    addHabit({
      id: Math.random().toString(36).slice(2),
      title,
      description,
      miniTarget: Number(mini),
      normalTarget: Number(normal),
      maxTarget: Number(max),
      unit,
      category,
      color,
      icon,
      schedule: { type: 'daily' },
      createdAt: dayjs().toISOString(),
    });
    setTitle('');
    setDescription('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Create Habit</Text>
      <TextInput placeholder="Name" style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput placeholder="Description" style={styles.input} value={description} onChangeText={setDescription} />
      <View style={styles.row}>
        <TextInput placeholder="MINI" keyboardType="number-pad" style={[styles.input, styles.small]} value={mini} onChangeText={setMini} />
        <TextInput placeholder="NORMAL" keyboardType="number-pad" style={[styles.input, styles.small]} value={normal} onChangeText={setNormal} />
        <TextInput placeholder="MAX" keyboardType="number-pad" style={[styles.input, styles.small]} value={max} onChangeText={setMax} />
      </View>
      <Text style={styles.label}>Unit</Text>
      <View style={styles.pickerWrap}><Picker selectedValue={unit} onValueChange={(v) => setUnit(v)}>
        <Picker.Item label="Minutes" value="minutes" />
        <Picker.Item label="Reps" value="reps" />
        <Picker.Item label="Pages" value="pages" />
        <Picker.Item label="Boolean" value="boolean" />
      </Picker></View>

      <Text style={styles.label}>Icon</Text>
      <View style={styles.row}>
        {icons.map((i) => <Pressable key={i} onPress={() => setIcon(i)} style={[styles.chip, icon === i && styles.active]}><Text>{i}</Text></Pressable>)}
      </View>

      <Text style={styles.label}>Color</Text>
      <View style={styles.row}>
        {colors.map((c) => <Pressable key={c} onPress={() => setColor(c)} style={[styles.color, { backgroundColor: c }, color === c && styles.selected]} />)}
      </View>

      <Pressable style={styles.save} onPress={save}><Text style={styles.saveText}>Save Habit</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { padding: 16, gap: 10, paddingBottom: 100 },
  h1: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  label: { fontWeight: '600', marginTop: 4 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E6E8EF' },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  small: { flex: 1 },
  pickerWrap: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E6E8EF' },
  chip: { padding: 10, borderWidth: 1, borderColor: '#E6E8EF', borderRadius: 10 },
  active: { borderColor: '#7E73F8', backgroundColor: '#ECE9FF' },
  color: { width: 30, height: 30, borderRadius: 15 },
  selected: { borderWidth: 3, borderColor: '#1E2230' },
  save: { backgroundColor: '#6A5AE0', padding: 14, borderRadius: 14, marginTop: 10, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '700' },
});
