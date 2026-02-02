// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SettingsProvider, useSettings } from './src/contexts/SettingsContext';

import HomeScreen from './src/screens/HomeScreen';
import EducationScreen from './src/screens/EducationScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import LoanCalculatorScreen from './src/screens/LoanCalculatorScreen';
import DepositCalculatorScreen from './src/screens/DepositCalculatorScreen';
import BudgetCalculatorScreen from './src/screens/BudgetCalculatorScreen';
import SalaryCalculatorScreen from './src/screens/SalaryCalculatorScreen';
import PensionCalculatorScreen from './src/screens/PensionCalculatorScreen';
import VehiclesCalculatorScreen from './src/screens/VehiclesCalculatorScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeTabs() {
  const { colors, t } = useSettings();
  
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: t('nav.home'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Education" 
        component={EducationScreen}
        options={{
          tabBarLabel: t('nav.education'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          tabBarLabel: t('nav.settings'),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { colors } = useSettings();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="MainTabs" 
        component={HomeTabs} 
        options={{ headerShown: false }}
      />
      <Stack.Screen name="LoanCalculator" component={LoanCalculatorScreen} />
      <Stack.Screen name="DepositCalculator" component={DepositCalculatorScreen} />
      <Stack.Screen name="BudgetCalculator" component={BudgetCalculatorScreen} />
      <Stack.Screen name="SalaryCalculator" component={SalaryCalculatorScreen} />
      <Stack.Screen name="PensionCalculator" component={PensionCalculatorScreen} />
      <Stack.Screen name="VehiclesCalculator" component={VehiclesCalculatorScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SettingsProvider>
  );
}
