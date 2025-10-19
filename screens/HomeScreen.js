import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { loadHabits, saveHabits, loadDailyChallenges, saveDailyChallenges, loadLastChallengeDate, saveLastChallengeDate, loadWeatherState, saveWeatherState, loadPets, savePets, loadAchievements, saveAchievements, loadStoryProgress, saveStoryProgress, loadSeasonalEvents, saveSeasonalEvents, loadJournal } from '../utils/storage';
import { getRandomQuests } from '../utils/quests';
import { getCurrentSeasonalEvent, getSeasonalQuests } from '../utils/events';
import { getUnlockedPets, getPetEvolution } from '../utils/pets';
import { getCurrentStoryChapter, getStorySnippet } from '../utils/story';
import HabitItem from '../components/HabitItem';
import ChallengeItem from '../components/ChallengeItem';
import Planet from '../components/Planet';
import AIMentor from '../components/AIMentor';
import AchievementBadge from '../components/AchievementBadge';

const HomeScreen = ({ navigation }) => {
  const [habits, setHabits] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [weather, setWeather] = useState('sunny');
  const [pet, setPet] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [storySnippet, setStorySnippet] = useState('');
  const [seasonalEvent, setSeasonalEvent] = useState(null);
  const [seasonalQuests, setSeasonalQuests] = useState([]);
  const [recentJournal, setRecentJournal] = useState('');
  const [activeQuestsCount, setActiveQuestsCount] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedHabits = await loadHabits();
    setHabits(loadedHabits);

    const today = new Date().toDateString();
    const lastDate = await loadLastChallengeDate();
    let loadedChallenges = [];

    if (lastDate !== today) {
      loadedChallenges = getRandomQuests(3);
      await saveDailyChallenges(loadedChallenges);
      await saveLastChallengeDate(today);
    } else {
      loadedChallenges = await loadDailyChallenges();
    }

    setChallenges(loadedChallenges);

    // Load new states
    const weatherState = await loadWeatherState();
    setWeather(weatherState.currentWeather);

    const totalGrowth = loadedHabits.reduce((sum, h) => sum + h.growthPoints, 0);
    const globalStreak = Math.max(...loadedHabits.map(h => h.streak), 0);

    const unlockedPets = getUnlockedPets(globalStreak);
    if (unlockedPets.length > 0) {
      const petType = unlockedPets[0]; // Take first unlocked
      const petEvo = getPetEvolution(petType.type, globalStreak);
      setPet({ type: petType.type, ...petEvo });
      await savePets([petType.type]); // Save unlocked
    }

    const loadedAchievements = await loadAchievements();
    const achievementList = [
      { title: 'First Steps', unlocked: totalGrowth >= 10 },
      { title: 'Streak Master', unlocked: globalStreak >= 7 },
      { title: 'Growth Spurt', unlocked: totalGrowth >= 50 },
      { title: 'Legendary', unlocked: globalStreak >= 30 },
    ];
    setAchievements(achievementList);
    await saveAchievements(achievementList.filter(a => a.unlocked).map(a => a.title));

    const storyProgress = await loadStoryProgress();
    const chapter = getCurrentStoryChapter(totalGrowth);
    if (chapter) {
      setStorySnippet(chapter.text);
      await saveStoryProgress(chapter.chapter);
    } else {
      setStorySnippet('Your journey begins...');
    }

    const event = getCurrentSeasonalEvent();
    setSeasonalEvent(event);
    if (event) {
      const quests = getSeasonalQuests();
      setSeasonalQuests(quests);
      await saveSeasonalEvents(event);
    }

    await loadPreviews();
  };

  const toggleHabit = async (id) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        const today = new Date().toDateString();
        const wasCompleted = habit.completedDates.includes(today);
        const completedDates = wasCompleted
          ? habit.completedDates.filter(date => date !== today)
          : [...habit.completedDates, today];
        const isNowCompleted = completedDates.includes(today);
        let newGrowthPoints = habit.growthPoints;
        if (!wasCompleted && isNowCompleted) {
          newGrowthPoints += 1;
        }
        // Calculate new streak
        let newStreak = 0;
        if (isNowCompleted) {
          newStreak = 1;
          let checkDate = new Date(today);
          while (true) {
            checkDate.setDate(checkDate.getDate() - 1);
            const checkStr = checkDate.toDateString();
            if (completedDates.includes(checkStr)) {
              newStreak++;
            } else {
              break;
            }
          }
        }
        return { ...habit, completedDates, growthPoints: newGrowthPoints, streak: newStreak };
      }
      return habit;
    });
    setHabits(updatedHabits);
    saveHabits(updatedHabits);

    // Update weather on miss
    const today = new Date().toDateString();
    const hasMiss = updatedHabits.some(h => !h.completedDates.includes(today));
    if (hasMiss) {
      const newWeather = weather === 'sunny' ? 'rain' : weather === 'rain' ? 'fog' : 'storm';
      setWeather(newWeather);
      saveWeatherState({ lastMissDate: today, currentWeather: newWeather });
    } else {
      const newWeather = 'aurora';
      setWeather(newWeather);
      saveWeatherState({ lastMissDate: null, currentWeather: newWeather });
    }

    // Check unlocks
    const totalGrowth = updatedHabits.reduce((sum, h) => sum + h.growthPoints, 0);
    const globalStreak = Math.max(...updatedHabits.map(h => h.streak), 0);
    const unlockedPets = getUnlockedPets(globalStreak);
    if (unlockedPets.length > 0 && !pet) {
      const petType = unlockedPets[0];
      const petEvo = getPetEvolution(petType.type, globalStreak);
      setPet({ type: petType.type, ...petEvo });
      savePets([petType.type]);
    }
    const chapter = getCurrentStoryChapter(totalGrowth);
    if (chapter && chapter.chapter > (await loadStoryProgress())) {
      setStorySnippet(chapter.text);
      saveStoryProgress(chapter.chapter);
    }
  };

  const toggleChallenge = (id) => {
    const updatedChallenges = challenges.map(challenge => {
      if (challenge.id === id) {
        const wasCompleted = challenge.completed;
        const isNowCompleted = !wasCompleted;
        if (!wasCompleted && isNowCompleted) {
          // Award bonus growth points to all habits
          const updatedHabits = habits.map(habit => ({
            ...habit,
            growthPoints: habit.growthPoints + challenge.reward,
          }));
          setHabits(updatedHabits);
          saveHabits(updatedHabits);
        }
        return { ...challenge, completed: isNowCompleted };
      }
      return challenge;
    });
    setChallenges(updatedChallenges);
    saveDailyChallenges(updatedChallenges);
  };

  const loadPreviews = async () => {
    const journalEntries = await loadJournal();
    if (journalEntries.length > 0) {
      const lastEntry = journalEntries[journalEntries.length - 1];
      setRecentJournal(lastEntry.text.substring(0, 100) + '...');
    }

    const dailyChallenges = await loadDailyChallenges();
    setActiveQuestsCount(dailyChallenges.filter(q => !q.completed).length);
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <LinearGradient colors={['#4CAF50', '#2196F3']} style={styles.gradient}>
        <View style={styles.header}>
          <Ionicons name="home" size={32} color="white" />
          <Text style={styles.title}>HabitVerse</Text>
        </View>
      </LinearGradient>
      <View style={styles.content}>
        <AIMentor habits={habits} />
        {storySnippet ? <Text style={styles.storyText}>{storySnippet}</Text> : null}

        {/* Recent Journal Preview */}
        {recentJournal && (
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Recent Journal</Text>
            <Text style={styles.previewText}>{recentJournal}</Text>
            <TouchableOpacity style={styles.previewButton} onPress={() => navigation.navigate('Journal')}>
              <Text style={styles.previewButtonText}>View Journal</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Active Quests Preview */}
        {activeQuestsCount > 0 && (
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Active Quests ({activeQuestsCount})</Text>
            <TouchableOpacity style={styles.previewButton} onPress={() => navigation.navigate('Quests')}>
              <Text style={styles.previewButtonText}>View Quests</Text>
            </TouchableOpacity>
          </View>
        )}

        <FlatList
          data={habits}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.habitContainer}>
              <HabitItem habit={item} onToggle={toggleHabit} />
              <Planet type={item.type} streak={item.streak} growthPoints={item.growthPoints} weather={weather} pet={pet} />
            </View>
          )}
          style={styles.list}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
        <Text style={styles.subtitle}>Hero Quests <Ionicons name="star" size={20} color="#FF9800" /></Text>
        <FlatList
          data={challenges}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChallengeItem challenge={item} onToggle={toggleChallenge} />}
          style={styles.challengesList}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
        {seasonalEvent && (
          <>
            <Text style={styles.subtitle}>{seasonalEvent.name} <Ionicons name="snow" size={20} color="#2196F3" /></Text>
            <FlatList
              data={seasonalQuests}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ChallengeItem challenge={item} onToggle={toggleChallenge} />}
              style={styles.challengesList}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          </>
        )}
        <Text style={styles.subtitle}>Achievements <Ionicons name="trophy" size={20} color="#FF9800" /></Text>
        <FlatList
          data={achievements}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <AchievementBadge title={item.title} unlocked={item.unlocked} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.achievementsList}
        />

        {/* Floating Add Habit Button */}
        <TouchableOpacity style={styles.floatingButton} onPress={() => navigation.navigate('AddHabit')} activeOpacity={0.7}>
          <Ionicons name="add" size={24} color="white" />
          <Text style={styles.floatingButtonText}>Add Habit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  gradient: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 10,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  previewContainer: {
    backgroundColor: '#f0f8ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#4CAF50',
  },
  previewText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  previewButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  previewButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  challengesList: {
    marginBottom: 20,
  },
  list: {
    marginBottom: 20,
  },
  habitContainer: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  storyText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
    color: '#8B4513',
    padding: 10,
    backgroundColor: '#fff3e0',
    borderRadius: 5,
  },
  achievementsList: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  floatingButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default HomeScreen;
