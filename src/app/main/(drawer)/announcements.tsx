import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const announcements = [
  { title: 'Library Hours Extended', date: '2026-08-01', body: 'The campus library will be open until 11pm for the next two weeks.' },
  { title: 'Sports Tryouts', date: '2026-08-03', body: 'Join the football and basketball tryouts this weekend at the main field.' },
  { title: 'Scholarship Info Session', date: '2026-08-05', body: 'Attend the scholarship briefing in Lecture Hall B on Friday.' },
  { title: 'Guest Lecture', date: '2026-08-08', body: 'A guest lecture on AI ethics will take place in the auditorium.' },
  { title: 'Career Fair', date: '2026-08-10', body: 'Meet employers at the campus career fair in the student center.' },
];

export default function AnnouncementsScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Announcements</Text>
      {announcements.map((item, index) => (
        <View key={index} style={{ marginBottom: 18 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>
          <Text style={{ color: '#666', marginBottom: 4 }}>{item.date}</Text>
          <Text>{item.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
