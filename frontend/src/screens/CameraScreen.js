import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';

export default function CameraScreen({ navigation }) {
  const cameraRef = useRef(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationGranted, setLocationGranted] = useState(null);
  const [facing, setFacing] = useState('back');

  useEffect(() => {
    const getLocationPermission = async () => {
      const result = await Location.requestForegroundPermissionsAsync();
      setLocationGranted(result.status === 'granted');
    };

    getLocationPermission();
  }, []);

  const takePicture = async () => {
    try {
      if (!cameraPermission?.granted) {
        Alert.alert('Permission needed', 'Camera permission is required.');
        return;
      }

      if (!locationGranted) {
        Alert.alert('Permission needed', 'Location permission is required.');
        return;
      }

      if (!cameraRef.current) {
        Alert.alert('Please wait', 'Camera is not ready yet.');
        return;
      }

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });

      const location = await Location.getCurrentPositionAsync({});
      const lat = String(location.coords.latitude);
      const lon = String(location.coords.longitude);

      navigation.navigate('LoadingScreen', {
        imageUri: photo.uri,
        lat,
        lon,
      });
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to capture image.');
    }
  };

  if (!cameraPermission) {
    return (
      <View style={styles.centered}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.infoText}>Camera permission is required.</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestCameraPermission}>
          <Text style={styles.permissionButtonText}>Grant Camera Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (locationGranted === false) {
    return (
      <View style={styles.centered}>
        <Text style={styles.infoText}>Location permission is required.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setFacing((current) => (current === 'back' ? 'front' : 'back'))}
        >
          <Text style={styles.smallButtonText}>Flip</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <Text style={styles.captureButtonText}>Capture</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  captureButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 50,
  },
  captureButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  smallButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  smallButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
  permissionButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
