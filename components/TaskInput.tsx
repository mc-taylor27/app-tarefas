import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

type TaskInputProps = {
  onAddTask: (title: string, category: Task['category']) => void;
};

import { Task } from '../types/Task';

export default function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState<Task['category']>('Pessoal');

  const handleAddTask = () => {
    if (text.trim() === '') return;
    onAddTask(text, category);
    setText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa..."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.categoryRow}>
        {(['Pessoal', 'Trabalho', 'Estudos'] as const).map((cat) => (
          <TouchableOpacity 
            key={cat} 
            onPress={() => setCategory(cat)}
            style={[styles.catBadge, category === cat && styles.catBadgeActive]}
          >
            <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  inputRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  input: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#ff009d', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  categoryRow: { flexDirection: 'row', gap: 8 },
  catBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 15, backgroundColor: '#eee' },
  catBadgeActive: { backgroundColor: '#ff0099' },
  catText: { fontSize: 12, color: '#666' },
  catTextActive: { color: '#fff' }
});