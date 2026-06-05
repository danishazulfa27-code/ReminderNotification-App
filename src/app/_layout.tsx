import React from 'react';
import { LogBox, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

LogBox.ignoreLogs([
  'expo-notifications: Android Push notifications (remote notifications) functionality provided by expo-notifications was removed from Expo Go',
]);

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <>
      <AnimatedSplashOverlay />
      <AppTabs />
    </>
  );
}