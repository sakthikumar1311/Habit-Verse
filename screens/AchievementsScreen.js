import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { loadAchievements, loadHabits } from '../utils/storage';
import AchievementBadge from '../components/AchievementBadge';

const AchievementsScreen = ({ navigation }) => {
  const [achievements, setAchievements] = useState([]);
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedAchievements = await loadAchievements();
    setAchievements(loadedAchievements);

    const loadedHabits = await loadHabits();
    setHabits(loadedHabits);

    // Generate dynamic achievements based on progress
    const totalGrowth = loadedHabits.reduce((sum, h) => sum + h.growthPoints, 0);
    const globalStreak = Math.max(...loadedHabits.map(h => h.streak), 0);
    const achievementList = [
      { id: 1, title: 'First Steps', description: 'Complete your first habit', unlocked: totalGrowth >= 10 },
      { id: 2, title: 'Streak Master', description: 'Maintain a 7-day streak', unlocked: globalStreak >= 7 },
      { id: 3, title: 'Growth Spurt', description: 'Earn 50 growth points', unlocked: totalGrowth >= 50 },
      { id: 4, title: 'Legendary', description: 'Achieve a 30-day streak', unlocked: globalStreak >= 30 },
      // Add more based on pets, story, etc.
    ];
    setAchievements(achievementList.filter(a => a.unlocked || loadedAchievements.includes(a.title)));
  };

  const viewLeaderboard = () => {
    navigation.navigate('Leaderboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Achievements</Text>
      <FlatList
        data={achievements}
        keyExtractor={(item) => item.id ? item.id.toString() : item.title}
        renderItem={({ item }) => (
          <AchievementBadge title={item.title} description={item.description} unlocked={item.unlocked} />
        )}
        style={styles.list}
      />
      <TouchableOpacity style={styles.leaderboardButton} onPress={viewLeaderboard}>
        <Text style={styles.buttonText}>View Leaderboard</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    marginBottom: 20,
  },
  leaderboardButton: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AchievementsScreen;
