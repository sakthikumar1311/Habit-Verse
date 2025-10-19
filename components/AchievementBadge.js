import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AchievementBadge = ({ title, unlocked }) => {
  return (
    <View style={[styles.container, unlocked ? styles.unlocked : styles.locked]}>
      <Text style={[styles.title, unlocked ? styles.unlockedText : styles.lockedText]}>{title}</Text>
      {!unlocked && <Text style={styles.lockedText}>Locked</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  unlocked: {
    backgroundColor: '#FFD700',
  },
  locked: {
    backgroundColor: '#696969',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  unlockedText: {
    color: '#000',
  },
  lockedText: {
    color: '#FFF',
  },
});

export default AchievementBadge;
