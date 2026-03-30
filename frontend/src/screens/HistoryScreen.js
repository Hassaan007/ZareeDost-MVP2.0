import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const historyData = [
  { id: '1', crop: 'Wheat', disease: 'Leaf Rust', date: 'Today' },
  { id: '2', crop: 'Rice', disease: 'Healthy', date: 'Yesterday' },
  { id: '3', crop: 'Cotton', disease: 'Pest Damage', date: '2 days ago' },
];

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Scan History</Text>

      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.crop}>{item.crop}</Text>
            <Text style={styles.disease}>{item.disease}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fff5',
    padding: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  crop: {
    fontSize: 18,
    fontWeight: '700',
  },
  disease: {
    fontSize: 16,
    marginTop: 4,
    color: '#444',
  },
  date: {
    marginTop: 6,
    color: '#888',
  },
});