import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useTranslation } from 'react-i18next';

import { RootStackParamList } from '../types';
import MapScreen from '../screens/MapScreen';
import AddWCScreen from '../screens/AddWCScreen';
import WCDetailsScreen from '../screens/WCDetailsScreen';
import CommentsScreen from '../screens/CommentsScreen';
import { colors } from '../constants/theme';
import Logo from '../components/Logo';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { t } = useTranslation();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Map"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.darkBlue,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Map"
          component={MapScreen}
          options={{
            title: t('map.title'),
            headerShown: true,
            headerLeft: () => <Logo size={32} style={{ marginLeft: 12 }} />,
          }}
        />
        <Stack.Screen
          name="AddWC"
          component={AddWCScreen}
          options={{
            title: t('addWC.title'),
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="WCDetails"
          component={WCDetailsScreen}
          options={{
            title: t('wcDetails.title'),
          }}
        />
        <Stack.Screen
          name="Comments"
          component={CommentsScreen}
          options={{
            title: t('comments.title'),
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;