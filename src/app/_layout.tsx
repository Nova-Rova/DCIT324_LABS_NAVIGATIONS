import React from 'react';
import { Stack } from 'expo-router';
import { ProfileProvider } from './ProfileContext';

export default function RootLayout() {
  return (
    <ProfileProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ProfileProvider>
  );
}
