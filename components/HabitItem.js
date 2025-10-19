import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HabitItem = ({ habit, onToggle }) => {
  const today = new Date().toDateString();
  const isCompletedToday = habit.completedDates.includes(today);

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{habit.name}</Text>
      <TouchableOpacity
        style={[styles.checkbox, isCompletedToday && styles.checked]}
        onPress={() => onToggle(habit.id)}
      >
        {isCompletedToday && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 18,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderWidth: 2,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 18,
  },
});

export default HabitItem;
