import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Rect, Polygon, Line, Path } from 'react-native-svg';
import Pet from './Pet';

const Planet = ({ type, streak, growthPoints, weather = 'sunny', pet = null }) => {
  const themes = {
    Nature: { base: '#4CAF50', tree: '#228B22', ocean: '#1E90FF', animal: '#8B4513', sky: '#FFD700', mountain: '#8B4513', cloud: '#FFFFFF', city: '#696969' },
    Tech: { base: '#696969', tree: '#C0C0C0', ocean: '#00CED1', animal: '#FFD700', sky: '#FFFF00', mountain: '#A9A9A9', cloud: '#F0F0F0', city: '#000000' },
    Water: { base: '#1E90FF', tree: '#228B22', ocean: '#0000FF', animal: '#008000', sky: '#FFD700', mountain: '#8B4513', cloud: '#FFFFFF', city: '#696969' },
    Fire: { base: '#FF4500', tree: '#8B0000', ocean: '#FF6347', animal: '#DC143C', sky: '#FFFF00', mountain: '#B22222', cloud: '#FFA500', city: '#8B0000' },
    Air: { base: '#87CEEB', tree: '#F0F8FF', ocean: '#B0E0E6', animal: '#FFFFFF', sky: '#FFFFFF', mountain: '#E0FFFF', cloud: '#FFFFFF', city: '#F5F5F5' },
  };
  const messages = {
    Nature: { trees: 'Plants are growing!', animals: 'Animals are returning!', oceans: 'Oceans are sparkling!', sky: 'Sky is brightening!', mountains: 'Mountains are rising!', clouds: 'Clouds are forming!', city: 'A village is emerging!', weather: { sunny: 'Sunshine bathes the land!', rain: 'Gentle rain nourishes the earth!', fog: 'Mists veil the forests!', storm: 'Thunder rumbles through the trees!' } },
    Tech: { trees: 'Antennas are rising!', animals: 'Robots are activating!', oceans: 'Circuits are flowing!', sky: 'Lights are glowing!', mountains: 'Towers are building!', clouds: 'Signals are transmitting!', city: 'A metropolis is powering up!', weather: { sunny: 'Solar panels gleam!', rain: 'Rain cools the servers!', fog: 'Holograms flicker in the mist!', storm: 'Lightning charges the grid!' } },
    Water: { trees: 'Corals are blooming!', animals: 'Fish are swimming!', oceans: 'Waves are crashing!', sky: 'Sun is shining!', mountains: 'Islands are forming!', clouds: 'Mists are rising!', city: 'An Atlantis is awakening!', weather: { sunny: 'Clear waters sparkle!', rain: 'Torrents fill the seas!', fog: 'Fog rolls over the waves!', storm: 'Tempests rage across the ocean!' } },
    Fire: { trees: 'Flames are dancing!', animals: 'Dragons are awakening!', oceans: 'Lava is flowing!', sky: 'Fireworks are bursting!', mountains: 'Volcanoes are erupting!', clouds: 'Smoke is billowing!', city: 'A forge is igniting!', weather: { sunny: 'Eternal flames burn bright!', rain: 'Steam rises from the heat!', fog: 'Ash clouds obscure the view!', storm: 'Volcanic storms brew!' } },
    Air: { trees: 'Winds are whispering!', animals: 'Birds are soaring!', oceans: 'Breezes are blowing!', sky: 'Auroras are glowing!', mountains: 'Peaks are breezy!', clouds: 'Storms are gathering!', city: 'A sky city is floating!', weather: { sunny: 'Clear skies prevail!', rain: 'Downpours sweep the winds!', fog: 'Fog banks drift by!', storm: 'Gales howl fiercely!' } },
  };
  const theme = themes[type] || themes.Nature;
  const msg = messages[type] || messages.Nature;
  const isFrozen = streak === 0;
  const planetColor = isFrozen ? '#808080' : theme.base;
  const hasTrees = growthPoints >= 5;
  const hasAnimals = growthPoints >= 10;
  const hasOceans = growthPoints >= 15;
  const hasBrightSky = growthPoints >= 15;
  const hasMountains = streak >= 3;
  const hasClouds = streak >= 5;
  const hasCity = streak >= 10;

  const weatherMsg = messages[type]?.weather?.[weather] || `Current weather: ${weather}`;

  return (
    <View style={styles.container}>
      <Svg height="200" width="200">
        <Circle cx="100" cy="100" r="80" fill={planetColor} />
        {hasTrees && (
          <>
            <Rect x="70" y="60" width="10" height="20" fill={theme.tree} />
            <Rect x="120" y="70" width="10" height="20" fill={theme.tree} />
          </>
        )}
        {hasOceans && (
          <Circle cx="100" cy="120" r="30" fill={theme.ocean} />
        )}
        {hasAnimals && (
          <>
            <Circle cx="50" cy="50" r="5" fill={theme.animal} />
            <Rect x="45" y="45" width="10" height="2" fill={theme.animal} />
            <Rect x="50" y="50" width="5" height="1" fill={theme.animal} />
          </>
        )}
        {hasBrightSky && (
          <>
            <Circle cx="150" cy="30" r="10" fill={theme.sky} />
            <Rect x="145" y="20" width="10" height="2" fill={theme.sky} />
            <Rect x="150" y="15" width="2" height="10" fill={theme.sky} />
          </>
        )}
        {hasMountains && (
          <>
            <Polygon points="20,100 40,60 60,100" fill={theme.mountain} />
            <Polygon points="140,110 160,70 180,110" fill={theme.mountain} />
          </>
        )}
        {hasClouds && (
          <>
            <Circle cx="30" cy="30" r="15" fill={theme.cloud} />
            <Circle cx="50" cy="30" r="20" fill={theme.cloud} />
            <Circle cx="70" cy="30" r="15" fill={theme.cloud} />
          </>
        )}
        {hasCity && (
          <>
            <Rect x="80" y="50" width="5" height="15" fill={theme.city} />
            <Rect x="90" y="45" width="5" height="20" fill={theme.city} />
            <Rect x="100" y="50" width="5" height="15" fill={theme.city} />
            <Rect x="110" y="40" width="5" height="25" fill={theme.city} />
          </>
        )}
        {weather === 'rain' && (
          <>
            <Line x1="20" y1="40" x2="20" y2="60" stroke="#87CEEB" strokeWidth="2" />
            <Line x1="50" y1="50" x2="50" y2="70" stroke="#87CEEB" strokeWidth="2" />
            <Line x1="80" y1="30" x2="80" y2="50" stroke="#87CEEB" strokeWidth="2" />
            <Line x1="110" y1="45" x2="110" y2="65" stroke="#87CEEB" strokeWidth="2" />
            <Line x1="140" y1="35" x2="140" y2="55" stroke="#87CEEB" strokeWidth="2" />
          </>
        )}
        {weather === 'fog' && (
          <>
            <Circle cx="100" cy="100" r="90" fill="rgba(173, 216, 230, 0.3)" />
          </>
        )}
        {weather === 'storm' && (
          <>
            <Path d="M20 20 L40 40 M40 20 L20 40" stroke="#FFD700" strokeWidth="3" fill="none" />
            <Circle cx="30" cy="30" r="25" fill={theme.cloud} opacity="0.8" />
          </>
        )}
        {weather === 'sunny' && (
          <>
            <Circle cx="100" cy="40" r="10" fill="#FFD700" />
            <Line x1="100" y1="30" x2="100" y2="20" stroke="#FFD700" strokeWidth="2" />
            <Line x1="110" y1="40" x2="120" y2="40" stroke="#FFD700" strokeWidth="2" />
            <Line x1="90" y1="40" x2="80" y2="40" stroke="#FFD700" strokeWidth="2" />
            <Line x1="105" y1="35" x2="115" y2="25" stroke="#FFD700" strokeWidth="2" />
            <Line x1="95" y1="45" x2="85" y2="55" stroke="#FFD700" strokeWidth="2" />
            <Line x1="105" y1="45" x2="115" y2="55" stroke="#FFD700" strokeWidth="2" />
            <Line x1="95" y1="35" x2="85" y2="25" stroke="#FFD700" strokeWidth="2" />
          </>
        )}
        {weather === 'aurora' && (
          <>
            <Path d="M10 50 Q100 20 190 50 Q100 80 10 50" stroke="#00FF00" strokeWidth="5" fill="none" opacity="0.7" />
            <Path d="M10 60 Q100 30 190 60 Q100 90 10 60" stroke="#FF00FF" strokeWidth="5" fill="none" opacity="0.7" />
          </>
        )}
      </Svg>
      <Text style={styles.streakText}>Streak: {streak}</Text>
      {isFrozen && <Text style={styles.frozenText}>Planet is Frozen!</Text>}
      {hasTrees && <Text style={styles.growthText}>{msg.trees}</Text>}
      {hasAnimals && <Text style={styles.growthText}>{msg.animals}</Text>}
      {hasOceans && <Text style={styles.growthText}>{msg.oceans}</Text>}
      {hasBrightSky && <Text style={styles.growthText}>{msg.sky}</Text>}
      {hasMountains && <Text style={styles.growthText}>{msg.mountains}</Text>}
      {hasClouds && <Text style={styles.growthText}>{msg.clouds}</Text>}
      {hasCity && <Text style={styles.growthText}>{msg.city}</Text>}
      <Text style={styles.weatherText}>{weatherMsg}</Text>
      {pet && (
        <>
          <Text style={styles.petText}>Companion: {pet.evolution} {pet.type}</Text>
          <Pet type={pet.type} evolution={pet.evolution} color={pet.color} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  streakText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  frozenText: {
    color: '#FF0000',
    fontSize: 16,
  },
  growthText: {
    color: '#228B22',
    fontSize: 16,
  },
  weatherText: {
    color: '#87CEEB',
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 5,
  },
  petText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
});

export default Planet;
