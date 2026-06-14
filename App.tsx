// App.tsx
import React, { useEffect, useState } from 'react';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { AppProvider, useApp } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';

function Root() {
  const [splashDone, setSplashDone] = useState(false);
  const { state } = useApp();

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const theme = state.settings.darkMode
    ? { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: '#1565C0' } }
    : { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: '#1565C0' } };

  return (
    <PaperProvider theme={theme}>
      <StatusBar style={state.settings.darkMode ? 'light' : 'dark'} />
      {splashDone ? <AppNavigator /> : <SplashScreen />}
    </PaperProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Root />
    </AppProvider>
  );
}
