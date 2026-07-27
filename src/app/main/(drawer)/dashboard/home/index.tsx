import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

const events = [
  { id: '1', title: 'Campus Clean-Up Day', date: '2026-08-02', description: 'Join volunteers in cleaning the campus grounds and gardens.' },
  { id: '2', title: 'Freshers Social Mixer', date: '2026-08-04', description: 'Meet other students at the student centre for games and snacks.' },
  { id: '3', title: 'Exam Preparation Workshop', date: '2026-08-06', description: 'Attend a workshop on study skills for upcoming exams.' },
  { id: '4', title: 'Music Night', date: '2026-08-09', description: 'Enjoy a live performance from campus music groups in the auditorium.' },
  { id: '5', title: 'Career Networking', date: '2026-08-11', description: 'Network with employers and alumni at the career fair.' },
];

export default function FeedScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Campus Feed</Text>
      {events.map((event) => (
        <Pressable
          key={event.id}
          onPress={() =>
            router.push({
              pathname: `${event.id}`,
              params: {
                title: event.title,
                date: event.date,
                description: event.description,
              },
            })
          }
          style={{ marginBottom: 16, padding: 16, backgroundColor: '#f2f2f2', borderRadius: 8 }}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{event.title}</Text>
          <Text style={{ color: '#666', marginTop: 4 }}>{event.date}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
