import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const faqs = [
  { question: 'How do I update my profile?', answer: 'Tap Profile, then use the Edit Profile button to change your details.' },
  { question: 'Where can I see course information?', answer: 'Open the Courses tab to view your enrolled courses.' },
  { question: 'How do I check event details?', answer: 'Tap any event on the Home feed to view its full details.' },
];

export default function HelpScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Help & Support</Text>
      {faqs.map((item, index) => (
        <View key={index} style={{ marginBottom: 18 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.question}</Text>
          <Text>{item.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
