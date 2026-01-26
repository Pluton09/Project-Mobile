import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const members = [
  { id: '1', name: 'Fikran Mahdan', nim: '16231003' },
  { id: '2', name: 'Januari Saputra', nim: '16232010' },
  { id: '3', name: 'Fani Rahma Oktaviani', nim: '16232003' },
  { id: '4', name: 'Esi Mayangsari', nim: '16232008' },
];

export default function Members() {
  return (
    <View style={styles.container}>
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.nim}>{item.nim}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bacde2ff',
    padding: 20,
  },
  card: {
    backgroundColor: '#edfafe',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  nim: {
    color: '#64748b',
  },
});
