import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getAIMentorMessage } from '../utils/aiMentor';

const AIMentor = ({ habits }) => {
  const { feedback, motivation, suggestion } = getAIMentorMessage(habits);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Habit Mentor</Text>
      <Text style={styles.sectionTitle}>Feedback:</Text>
      <Text style={styles.message}>{feedback}</Text>
      <Text style={styles.sectionTitle}>Motivation:</Text>
      <Text style={styles.message}>{motivation}</Text>
      <Text style={styles.sectionTitle}>Suggestion:</Text>
      <Text style={styles.message}>{suggestion}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f8ff',
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#555',
  },
  message: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default AIMentor;
