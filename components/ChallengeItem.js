import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ChallengeItem = ({ challenge, onToggle }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{challenge.name}</Text>
      <TouchableOpacity
        style={[styles.checkbox, challenge.completed && styles.checked]}
        onPress={() => onToggle(challenge.id)}
      >
        {challenge.completed && <Text style={styles.checkmark}>✓</Text>}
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

export default ChallengeItem;
