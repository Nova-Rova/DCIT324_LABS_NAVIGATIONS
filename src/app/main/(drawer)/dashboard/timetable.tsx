import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const timetable = [
  { day: 'Monday', time: '9:00 - 10:30', course: 'Data Structures', venue: 'Room A1' },
  { day: 'Tuesday', time: '11:00 - 12:30', course: 'Discrete Mathematics', venue: 'Room B2' },
  { day: 'Wednesday', time: '14:00 - 15:30', course: 'Operating Systems', venue: 'Room C3' },
  { day: 'Thursday', time: '10:00 - 11:30', course: 'Principles of Economics', venue: 'Room D4' },
  { day: 'Friday', time: '13:00 - 14:30', course: 'Academic Writing', venue: 'Room E5' },
];

export default function TimetableScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Timetable</Text>
      {timetable.map((item, index) => (
        <View key={index} style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.day}</Text>
          <Text>{item.time}</Text>
          <Text>{item.course}</Text>
          <Text>{item.venue}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
