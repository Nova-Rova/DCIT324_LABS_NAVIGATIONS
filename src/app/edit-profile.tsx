import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProfile } from './ProfileContext';

export default function EditProfileScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { profile, updateProfile } = useProfile();

  const [name, setName] = useState('');
  const [programme, setProgramme] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    setName(params.name?.toString() ?? profile.name);
    setProgramme(params.programme?.toString() ?? profile.programme);
    setBio(params.bio?.toString() ?? profile.bio);
  }, [params, profile]);

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Edit Profile</Text>

      <Text style={{ marginBottom: 6 }}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        style={{ padding: 10, borderWidth: 1, borderColor: '#999', borderRadius: 6, marginBottom: 16 }}
      />

      <Text style={{ marginBottom: 6 }}>Programme</Text>
      <TextInput
        value={programme}
        onChangeText={setProgramme}
        placeholder="Programme"
        style={{ padding: 10, borderWidth: 1, borderColor: '#999', borderRadius: 6, marginBottom: 16 }}
      />

      <Text style={{ marginBottom: 6 }}>Bio</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        placeholder="Short bio"
        multiline
        style={{ padding: 10, borderWidth: 1, borderColor: '#999', borderRadius: 6, minHeight: 100, textAlignVertical: 'top', marginBottom: 24 }}
      />

      <Pressable
        onPress={() => {
          updateProfile({ name, programme, bio });
          router.back();
        }}
        style={{ padding: 12, backgroundColor: '#ddd', borderRadius: 6, alignSelf: 'flex-start' }}
      >
        <Text>Save</Text>
      </Pressable>
    </View>
  );
}
