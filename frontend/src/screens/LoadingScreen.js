import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_BASE_URL = 'https://unprogressive-spissatus-valencia.ngrok-free.dev';

export default function LoadingScreen({ route, navigation }) {
  const { imageUri, lat, lon } = route.params;

  useEffect(() => {
    const uploadAndAnalyze = async () => {
      try {
        const formData = new FormData();

        formData.append('file', {
          uri: imageUri,
          name: 'photo.jpg',
          type: 'image/jpeg',
        });

        formData.append('latitude', lat);
        formData.append('longitude', lon);

        const response = await axios.post(
          `${API_BASE_URL}/api/v1/analyze`,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          }
        );

        navigation.replace('ResultsScreen', {
          data: response.data.data,
        });
      } catch (error) {
        console.log('API ERROR:', error?.response?.data || error.message);
        Alert.alert('Error', 'Failed to analyze image. Please try again.');
        navigation.goBack();
      }
    };

    uploadAndAnalyze();
  }, [imageUri, lat, lon, navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2e7d32" />
      <Text style={styles.text}>Analyzing...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fff9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
  },
});
