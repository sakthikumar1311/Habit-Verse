import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const LeaderboardScreen = () => {
  // Mock data for leaderboard
  const leaderboardData = [
    { id: 1, name: 'Player1', score: 150, streak: 20 },
    { id: 2, name: 'Player2', score: 120, streak: 15 },
    { id: 3, name: 'Player3', score: 100, streak: 10 },
    { id: 4, name: 'You', score: 80, streak: 8 },
  ];

  const renderItem = ({ item, index }) => (
    <View style={styles.item}>
      <Text style={styles.rank}>{index + 1}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.score}>Score: {item.score}</Text>
      <Text style={styles.streak}>Streak: {item.streak}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leaderboard</Text>
      <FlatList
        data={leaderboardData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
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
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  rank: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 18,
    flex: 1,
  },
  score: {
    fontSize: 16,
  },
  streak: {
    fontSize: 16,
  },
});

export default LeaderboardScreen;
