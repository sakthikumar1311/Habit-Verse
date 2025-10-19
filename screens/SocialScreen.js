import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Planet from '../components/Planet';

// Mock data for friends' planets
const mockFriends = [
  { id: 1, name: 'Alice', type: 'Nature', streak: 5, growthPoints: 20 },
  { id: 2, name: 'Bob', type: 'Tech', streak: 3, growthPoints: 15 },
  { id: 3, name: 'Charlie', type: 'Water', streak: 7, growthPoints: 25 },
];

// Mock community events
const mockEvents = [
  { id: 1, title: 'Weekly Habit Challenge', description: 'Complete 5 habits this week', joined: false },
  { id: 2, title: 'Planet Building Marathon', description: 'Grow your planet to max level', joined: false },
  { id: 3, title: 'Friendship Quest', description: 'Visit 3 friends\' planets', joined: false },
];

const SocialScreen = () => {
  const [events, setEvents] = useState(mockEvents);

  const shareProgress = () => {
    Alert.alert('Share Progress', 'Your progress has been shared with friends!');
  };

  const joinEvent = (id) => {
    const updatedEvents = events.map(event =>
      event.id === id ? { ...event, joined: !event.joined } : event
    );
    setEvents(updatedEvents);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Social Universe</Text>

      <Text style={styles.sectionTitle}>Visit Friends' Planets</Text>
      <FlatList
        data={mockFriends}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.friendContainer}>
            <Text style={styles.friendName}>{item.name}'s Planet</Text>
            <Planet type={item.type} streak={item.streak} growthPoints={item.growthPoints} />
          </View>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.friendsList}
      />

      <TouchableOpacity style={styles.shareButton} onPress={shareProgress}>
        <Text style={styles.shareButtonText}>Share My Progress</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Community Events</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.eventContainer}>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventDescription}>{item.description}</Text>
            <TouchableOpacity
              style={[styles.joinButton, item.joined && styles.joinedButton]}
              onPress={() => joinEvent(item.id)}
            >
              <Text style={styles.joinButtonText}>{item.joined ? 'Joined' : 'Join'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  friendsList: {
    marginBottom: 20,
  },
  friendContainer: {
    alignItems: 'center',
    marginRight: 20,
  },
  friendName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  shareButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  eventContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  eventDescription: {
    fontSize: 14,
    marginVertical: 5,
  },
  joinButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  joinedButton: {
    backgroundColor: '#8BC34A',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default SocialScreen;
