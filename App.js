import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/Login/LoginScreen';
import DashboardScreen from './src/screens/Dashboard/DashboardScreen';
import WorkoutListScreen from './src/screens/Workout/WorkoutListScreen';
import WorkoutDetailScreen from './src/screens/Workout/WorkoutDetailScreen';
import DietPlanScreen from './src/screens/Diet/DietPlanScreen';
import AttendanceScreen from './src/screens/Attendance/AttendanceScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import SubscriptionScreen from './src/screens/Subscription/SubscriptionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1a1a2e" />
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Workout"
          component={WorkoutListScreen}
          options={{
            headerShown: false,
            title: 'Workout Plans'
          }}
        />
        <Stack.Screen
          name="WorkoutDetail"
          component={WorkoutDetailScreen}
          options={{
            headerShown: false,
            title: 'Workout Details'
          }}
        />
        <Stack.Screen
          name="Diet"
          component={DietPlanScreen}
          options={{
            headerShown: false,
            title: 'Diet Plans'
          }}
        />
        <Stack.Screen
          name="Attendance"
          component={AttendanceScreen}
          options={{
            headerShown: false,
            title: 'Attendance'
          }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            headerShown: false,
            title: 'Profile'
          }}
        />
        <Stack.Screen
          name="Subscription"
          component={SubscriptionScreen}
          options={{
            headerShown: false,
            title: 'Subscription'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
