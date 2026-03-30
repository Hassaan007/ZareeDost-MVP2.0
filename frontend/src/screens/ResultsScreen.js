import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function ResultsScreen({ route, navigation }) {
  const { data } = route.params || {};
  const diagnosis = data?.diagnosis || {};
  const remedy = data?.remedy || {};
  const environmental = data?.environmental_context || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Results</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Diagnosis</Text>
        <Text style={styles.mainText}>{diagnosis.disease_name}</Text>
        <Text>Crop: {diagnosis.crop_name}</Text>
        <Text>Confidence: {diagnosis.confidence}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weather</Text>
        <Text>Temperature: {environmental.temperature}°C</Text>
        <Text>Humidity: {environmental.humidity}%</Text>
        <Text>Tip: {environmental.proactive_tip}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Remedy</Text>
        <Text>Action: {remedy.action}</Text>
        <Text>Details: {remedy.details}</Text>
        <Text>Organic: {remedy.organic_alternative}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('HomeScreen')}
      >
        <Text style={styles.buttonText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5fff5',
    flexGrow: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  mainText: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    color: 'red',
  },
  button: {
    backgroundColor: '#2e7d32',
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 24,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
