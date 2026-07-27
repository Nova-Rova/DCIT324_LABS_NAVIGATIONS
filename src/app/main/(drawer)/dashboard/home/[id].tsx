import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EventDetailsScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const event = {
    title: params.title?.toString() ?? '',
    date: params.date?.toString() ?? '',
    description: params.description?.toString() ?? '',
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Event Details</Text>
      {event ? (
        <>
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>{event.title}</Text>
          <Text style={{ color: '#666', marginBottom: 16 }}>{event.date}</Text>
          <Text style={{ marginBottom: 24 }}>{event.description}</Text>
        </>
      ) : (
        <Text>No event data available.</Text>
      )}
      <Pressable
        onPress={() => router.back()}
        style={{ padding: 12, backgroundColor: '#ddd', borderRadius: 6, alignSelf: 'flex-start' }}
      >
        <Text>Back</Text>
      </Pressable>
    </View>
  );
}
