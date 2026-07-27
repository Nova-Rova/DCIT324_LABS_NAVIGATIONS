import React from 'react';
import { View, Text } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12 }}>About Campus Connect</Text>
      <Text style={{ fontSize: 16, marginBottom: 20 }}>
        Campus Connect is a student app for navigating campus news, courses, timetable and profile details.
      </Text>
      <Text style={{ fontSize: 16 }}>Name: Nova Rova</Text>
      <Text style={{ fontSize: 16 }}>Student ID: 12345678</Text>
    </View>
  );
