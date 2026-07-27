import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../../../ProfileContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile } = useProfile();

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Profile</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Name: {profile.name}</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Index Number: {profile.index}</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Programme: {profile.programme}</Text>
      <Text style={{ fontSize: 16, marginBottom: 20 }}>Level: {profile.level}</Text>
      <Pressable
        onPress={() => router.push({ pathname: '/edit-profile', params: { name: profile.name, programme: profile.programme, bio: profile.bio } })}
        style={{ padding: 12, backgroundColor: '#ddd', borderRadius: 6, alignSelf: 'flex-start' }}
      >
        <Text>Edit Profile</Text>
      </Pressable>
    </View>
  );
}
