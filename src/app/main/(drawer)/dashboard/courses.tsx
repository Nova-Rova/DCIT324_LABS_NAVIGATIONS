import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const courses = [
  { code: 'CS201', title: 'Data Structures', credits: 3 },
  { code: 'CS203', title: 'Discrete Mathematics', credits: 3 },
  { code: 'CS207', title: 'Operating Systems', credits: 3 },
  { code: 'ECON101', title: 'Principles of Economics', credits: 2 },
  { code: 'ENG102', title: 'Academic Writing', credits: 2 },
];

export default function CoursesScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Courses</Text>
      {courses.map((course, index) => (
        <View key={index} style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{course.code}</Text>
          <Text>{course.title}</Text>
          <Text>Credits: {course.credits}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
