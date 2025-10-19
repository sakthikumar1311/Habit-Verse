import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { saveHabits, loadHabits } from '../utils/storage';

const AddHabitScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('Nature');

  const addHabit = async () => {
    if (name.trim()) {
      const habits = await loadHabits();
      const newHabit = {
        id: Date.now(),
        name: name.trim(),
        completedDates: [],
        type,
        streak: 0,
        growthPoints: 0,
      };
      const updatedHabits = [...habits, newHabit];
      await saveHabits(updatedHabits);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Habit</Text>
      <TextInput
        style={styles.input}
        placeholder="Habit name"
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.label}>Choose Planet Type:</Text>
      <View style={styles.typeContainer}>
        {['Nature', 'Tech', 'Water', 'Fire', 'Air'].map(t => (
          <TouchableOpacity key={t} style={[styles.typeButton, type === t && styles.selectedType]} onPress={() => setType(t)}>
            <Text style={styles.typeText}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.addButton} onPress={addHabit}>
        <Text style={styles.addButtonText}>Add Habit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 18,
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  typeButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  selectedType: {
    backgroundColor: '#4CAF50',
  },
  typeText: {
    fontSize: 16,
  },
});

export default AddHabitScreen;
