import React from 'react';
import { Tabs } from 'expo-router';

export default function DashboardTabsLayout() {
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{ headerShown: false }}
    />
  );
}
