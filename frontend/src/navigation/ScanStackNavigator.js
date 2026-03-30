import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CameraScreen from '../screens/CameraScreen';
import LoadingScreen from '../screens/LoadingScreen';
import ResultsScreen from '../screens/ResultsScreen';

const Stack = createNativeStackNavigator();

export default function ScanStackNavigator() {
  return (
    <Stack.Navigator initialRouteName="CameraScreen">
      <Stack.Screen
        name="CameraScreen"
        component={CameraScreen}
        options={{ title: 'Scan Crop' }}
      />
      <Stack.Screen
        name="LoadingScreen"
        component={LoadingScreen}
        options={{ title: 'Analyzing...', headerBackVisible: false }}
      />
      <Stack.Screen
        name="ResultsScreen"
        component={ResultsScreen}
        options={{ title: 'Results' }}
      />
    </Stack.Navigator>
  );
}