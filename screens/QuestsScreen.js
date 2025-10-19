import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { loadDailyChallenges, saveDailyChallenges, loadSeasonalEvents, getSeasonalQuests } from '../utils/events';
import { getRandomQuests } from '../utils/quests';
import { loadHabits, saveHabits } from '../utils/storage';
import ChallengeItem from '../components/ChallengeItem';

const QuestsScreen = () => {
  const [dailyQuests, setDailyQuests] = useState([]);
  const [seasonalQuests, setSeasonalQuests] = useState([]);

  useEffect(() => {
    loadQuests();
  }, []);

  const loadQuests = async () => {
    // Load daily quests
    const today = new Date().toDateString();
    const lastDate = await loadLastChallengeDate(); // Assume this exists from HomeScreen
    let loadedDaily = [];
    if (lastDate !== today) {
      loadedDaily = getRandomQuests(3);
      await saveDailyChallenges(loadedDaily);
      await saveLastChallengeDate(today); // Assume function exists
    } else {
      loadedDaily = await loadDailyChallenges();
    }
    setDailyQuests(loadedDaily);

    // Load seasonal quests
    const event = await loadSeasonalEvents();
    if (event) {
      const quests = getSeasonalQuests();
      setSeasonalQuests(quests);
    }
  };

  const toggleChallenge = async (id, isDaily = true) => {
    let updatedQuests = [...(isDaily ? dailyQuests : seasonalQuests)];
    const questIndex = updatedQuests.findIndex(q => q.id === id);
    if (questIndex !== -1) {
      const quest = updatedQuests[questIndex];
      const wasCompleted = quest.completed;
      quest.completed = !wasCompleted;
      updatedQuests[questIndex] = quest;

      if (!wasCompleted && quest.completed) {
        // Award bonus growth points to all habits
        const habits = await loadHabits();
        const updatedHabits = habits.map(habit => ({
          ...habit,
          growthPoints: habit.growthPoints + quest.reward,
        }));
        await saveHabits(updatedHabits);
      }

      if (isDaily) {
        setDailyQuests(updatedQuests);
        await saveDailyChallenges(updatedQuests);
      } else {
        setSeasonalQuests(updatedQuests);
        // Save seasonal completion if needed
      }
    }
  };

  const renderQuestSection = (title, quests, isDaily) => (
    <>
      <Text style={styles.subtitle}>{title}</Text>
      <FlatList
        data={quests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChallengeItem challenge={item} onToggle={() => toggleChallenge(item.id, isDaily)} />
        )}
        style={styles.list}
      />
    </>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quests</Text>
      {renderQuestSection('Daily Hero Quests', dailyQuests, true)}
      {seasonalQuests.length > 0 && renderQuestSection('Seasonal Quests', seasonalQuests, false)}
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
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  list: {
    marginBottom: 20,
  },
});

export default QuestsScreen;
