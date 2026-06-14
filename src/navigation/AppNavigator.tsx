// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabs from './BottomTabs';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import AddCourseScreen from '../screens/AddCourseScreen';
import EditCourseScreen from '../screens/EditCourseScreen';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Deep linking config
const linking = {
  prefixes: ['eduguide://'],
  config: {
    screens: {
      Main: {
        screens: {
          'Mata Kuliah': 'courses',
          Profil: 'profile',
          Pengaturan: 'settings',
          Home: 'home',
        },
      },
      CourseDetail: 'course/:courseId',
      AddCourse: 'add-course',
      EditCourse: 'edit-course/:courseId',
    },
  },
};

export default function AppNavigator() {
  const { state } = useApp();
  const dark = state.settings.darkMode;

  const headerBg = dark ? '#1E1E1E' : '#FFFFFF';
  const headerTint = dark ? '#FFFFFF' : '#1565C0';

  return (
    <NavigationContainer
      theme={dark ? DarkTheme : DefaultTheme}
      linking={linking}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: headerBg },
          headerTintColor: headerTint,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CourseDetail"
          component={CourseDetailScreen}
          options={{
            title: 'Detail Mata Kuliah',
            headerBackTitle: 'Kembali',
          }}
        />
        <Stack.Screen
          name="AddCourse"
          component={AddCourseScreen}
          options={{
            title: 'Tambah Mata Kuliah',
            headerBackTitle: 'Kembali',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="EditCourse"
          component={EditCourseScreen}
          options={{
            title: 'Edit Mata Kuliah',
            headerBackTitle: 'Kembali',
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
