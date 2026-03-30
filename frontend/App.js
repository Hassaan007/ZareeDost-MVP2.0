import 'react-native-gesture-handler'; // MUST BE FIRST
import { registerRootComponent } from 'expo';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './src/navigation/AuthNavigator';
function App() {
  return (
    <NavigationContainer>
      <AuthNavigator />
    </NavigationContainer>
  );
}

// Explicitly register the component to fix the "main not registered" error
registerRootComponent(App);

