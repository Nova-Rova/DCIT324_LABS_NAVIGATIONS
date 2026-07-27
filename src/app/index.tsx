import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>Campus Connect</Text>
      <Text style={{ fontSize: 16, marginBottom: 12 }}>A university student app for campus announcements, courses, timetable and profile.</Text>
      <Pressable
        onPress={() => router.push('/main/dashboard')}
        style={{ marginTop: 24, padding: 12, backgroundColor: '#ddd', borderRadius: 6, alignSelf: 'flex-start' }}
      >
        <Text>Get Started</Text>
      </Pressable>
    </View>
  );
}
