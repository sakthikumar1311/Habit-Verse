import AsyncStorage from '@react-native-async-storage/async-storage';

const HABITS_KEY = 'habits';
const STREAK_KEY = 'streak';
const LAST_COMPLETED_KEY = 'lastCompleted';
const GROWTH_POINTS_KEY = 'growthPoints';
const DAILY_CHALLENGES_KEY = 'dailyChallenges';
const LAST_CHALLENGE_DATE_KEY = 'lastChallengeDate';
const WEATHER_STATE_KEY = 'weatherState';
const PETS_KEY = 'pets';
const ACHIEVEMENTS_KEY = 'achievements';
const STORY_PROGRESS_KEY = 'storyProgress';
const SEASONAL_EVENTS_KEY = 'seasonalEvents';
const JOURNAL_KEY = 'journal';

export const saveHabits = async (habits) => {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits:', error);
  }
};

export const loadHabits = async () => {
  try {
    const habits = await AsyncStorage.getItem(HABITS_KEY);
    const parsedHabits = habits ? JSON.parse(habits) : [];
    // Migrate existing habits to include new fields
    return parsedHabits.map(habit => ({
      ...habit,
      type: habit.type || 'Nature',
      streak: habit.streak || 0,
      growthPoints: habit.growthPoints || 0,
    }));
  } catch (error) {
    console.error('Error loading habits:', error);
    return [];
  }
};

export const saveStreak = async (streak) => {
  try {
    await AsyncStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  } catch (error) {
    console.error('Error saving streak:', error);
  }
};

export const loadStreak = async () => {
  try {
    const streak = await AsyncStorage.getItem(STREAK_KEY);
    return streak ? JSON.parse(streak) : 0;
  } catch (error) {
    console.error('Error loading streak:', error);
    return 0;
  }
};

export const saveLastCompleted = async (date) => {
  try {
    await AsyncStorage.setItem(LAST_COMPLETED_KEY, JSON.stringify(date));
  } catch (error) {
    console.error('Error saving last completed:', error);
  }
};

export const loadLastCompleted = async () => {
  try {
    const date = await AsyncStorage.getItem(LAST_COMPLETED_KEY);
    return date ? JSON.parse(date) : null;
  } catch (error) {
    console.error('Error loading last completed:', error);
    return null;
  }
};

export const saveGrowthPoints = async (points) => {
  try {
    await AsyncStorage.setItem(GROWTH_POINTS_KEY, JSON.stringify(points));
  } catch (error) {
    console.error('Error saving growth points:', error);
  }
};

export const loadGrowthPoints = async () => {
  try {
    const points = await AsyncStorage.getItem(GROWTH_POINTS_KEY);
    return points ? JSON.parse(points) : 0;
  } catch (error) {
    console.error('Error loading growth points:', error);
    return 0;
  }
};

export const saveDailyChallenges = async (challenges) => {
  try {
    await AsyncStorage.setItem(DAILY_CHALLENGES_KEY, JSON.stringify(challenges));
  } catch (error) {
    console.error('Error saving daily challenges:', error);
  }
};

export const loadDailyChallenges = async () => {
  try {
    const challenges = await AsyncStorage.getItem(DAILY_CHALLENGES_KEY);
    return challenges ? JSON.parse(challenges) : [];
  } catch (error) {
    console.error('Error loading daily challenges:', error);
    return [];
  }
};

export const saveLastChallengeDate = async (date) => {
  try {
    await AsyncStorage.setItem(LAST_CHALLENGE_DATE_KEY, JSON.stringify(date));
  } catch (error) {
    console.error('Error saving last challenge date:', error);
  }
};

export const loadLastChallengeDate = async () => {
  try {
    const date = await AsyncStorage.getItem(LAST_CHALLENGE_DATE_KEY);
    return date ? JSON.parse(date) : null;
  } catch (error) {
    console.error('Error loading last challenge date:', error);
    return null;
  }
};

export const saveWeatherState = async (weatherState) => {
  try {
    await AsyncStorage.setItem(WEATHER_STATE_KEY, JSON.stringify(weatherState));
  } catch (error) {
    console.error('Error saving weather state:', error);
  }
};

export const loadWeatherState = async () => {
  try {
    const weatherState = await AsyncStorage.getItem(WEATHER_STATE_KEY);
    return weatherState ? JSON.parse(weatherState) : { lastMissDate: null, currentWeather: 'sunny' };
  } catch (error) {
    console.error('Error loading weather state:', error);
    return { lastMissDate: null, currentWeather: 'sunny' };
  }
};

export const savePets = async (pets) => {
  try {
    await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));
  } catch (error) {
    console.error('Error saving pets:', error);
  }
};

export const loadPets = async () => {
  try {
    const pets = await AsyncStorage.getItem(PETS_KEY);
    return pets ? JSON.parse(pets) : [];
  } catch (error) {
    console.error('Error loading pets:', error);
    return [];
  }
};

export const saveAchievements = async (achievements) => {
  try {
    await AsyncStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  } catch (error) {
    console.error('Error saving achievements:', error);
  }
};

export const loadAchievements = async () => {
  try {
    const achievements = await AsyncStorage.getItem(ACHIEVEMENTS_KEY);
    return achievements ? JSON.parse(achievements) : [];
  } catch (error) {
    console.error('Error loading achievements:', error);
    return [];
  }
};

export const saveStoryProgress = async (progress) => {
  try {
    await AsyncStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving story progress:', error);
  }
};

export const loadStoryProgress = async () => {
  try {
    const progress = await AsyncStorage.getItem(STORY_PROGRESS_KEY);
    return progress ? JSON.parse(progress) : 0;
  } catch (error) {
    console.error('Error loading story progress:', error);
    return 0;
  }
};

export const saveSeasonalEvents = async (events) => {
  try {
    await AsyncStorage.setItem(SEASONAL_EVENTS_KEY, JSON.stringify(events));
  } catch (error) {
    console.error('Error saving seasonal events:', error);
  }
};

export const loadSeasonalEvents = async () => {
  try {
    const events = await AsyncStorage.getItem(SEASONAL_EVENTS_KEY);
    return events ? JSON.parse(events) : null;
  } catch (error) {
    console.error('Error loading seasonal events:', error);
    return null;
  }
};

export const saveJournal = async (entries) => {
  try {
    await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving journal:', error);
  }
};

export const loadJournal = async () => {
  try {
    const entries = await AsyncStorage.getItem(JOURNAL_KEY);
    return entries ? JSON.parse(entries) : [];
  } catch (error) {
    console.error('Error loading journal:', error);
    return [];
  }
};
