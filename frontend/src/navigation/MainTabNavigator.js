import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ChatbotScreen from '../screens/ChatbotScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ScanStackNavigator from './ScanStackNavigator';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Scan"
        component={ScanStackNavigator}
        options={{
          headerShown: false,
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>📷</Text>,
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatbotScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>💬</Text>,
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>🕘</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}
// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Text } from 'react-native';
// import HomeScreen from '../screens/HomeScreen';
// import ChatbotScreen from '../screens/ChatbotScreen';

// const Tab = createBottomTabNavigator();

// export default function MainTabNavigator() {
//   return (
//     <Tab.Navigator>
//       <Tab.Screen
//         name="Home"
//         component={HomeScreen}
//         options={{
//           tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text>,
//         }}
//       />
//       <Tab.Screen
//         name="Chat"
//         component={ChatbotScreen}
//         options={{
//           tabBarIcon: () => <Text style={{ fontSize: 18 }}>💬</Text>,
//         }}
//       />
//     </Tab.Navigator>
//   );
// }