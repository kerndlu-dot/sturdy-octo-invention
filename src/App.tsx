import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import './i18n';
import AppNavigator from './navigation/AppNavigator';
import { theme } from './constants/theme';
import { StorageService } from './services/storage';

const App = () => {
  useEffect(() => {
    // Initialize app data
    const initializeApp = async () => {
      try {
        await StorageService.initializeWithSampleData();
      } catch (error) {
        console.error('Failed to initialize app:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={theme.colors.primary}
        />
        <AppNavigator />
      </PaperProvider>
    </GestureHandlerRootView>
  );
};

export default App;