import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Polygon, Line, Path } from 'react-native-svg';

const Pet = ({ type, evolution, color }) => {
  const renderPet = () => {
    switch (type) {
      case 'Spirit Wolf':
        if (evolution === 'Pup') {
          return (
            <Svg height="50" width="60">
              <Circle cx="30" cy="20" r="10" fill={color} />
              <Polygon points="20,30 30,40 40,30" fill={color} />
              <Circle cx="25" cy="15" r="2" fill="#000" />
              <Circle cx="35" cy="15" r="2" fill="#000" />
              <Line x1="30" y1="25" x2="30" y2="30" stroke="#000" strokeWidth="1" />
            </Svg>
          );
        } else if (evolution === 'Wolf') {
          return (
            <Svg height="60" width="80">
              <Circle cx="40" cy="25" r="15" fill={color} />
              <Polygon points="25,35 40,50 55,35" fill={color} />
              <Circle cx="35" cy="20" r="3" fill="#000" />
              <Circle cx="45" cy="20" r="3" fill="#000" />
              <Line x1="40" y1="30" x2="40" y2="35" stroke="#000" strokeWidth="2" />
              <Line x1="20" y1="40" x2="25" y2="35" stroke={color} strokeWidth="3" />
              <Line x1="60" y1="40" x2="55" y2="35" stroke={color} strokeWidth="3" />
            </Svg>
          );
        } else { // Alpha Wolf
          return (
            <Svg height="70" width="90">
              <Circle cx="45" cy="30" r="18" fill={color} />
              <Polygon points="30,40 45,60 60,40" fill={color} />
              <Circle cx="38" cy="25" r="4" fill="#000" />
              <Circle cx="52" cy="25" r="4" fill="#000" />
              <Line x1="45" y1="35" x2="45" y2="40" stroke="#000" strokeWidth="3" />
              <Line x1="25" y1="45" x2="30" y2="40" stroke={color} strokeWidth="4" />
              <Line x1="65" y1="45" x2="60" y2="40" stroke={color} strokeWidth="4" />
              <Path d="M20 50 Q45 70 70 50" stroke="#000" strokeWidth="2" fill="none" />
            </Svg>
          );
        }
      case 'Phoenix Bird':
        if (evolution === 'Chick') {
          return (
            <Svg height="40" width="50">
              <Circle cx="25" cy="15" r="8" fill={color} />
              <Polygon points="15,25 25,35 35,25" fill={color} />
              <Circle cx="22" cy="12" r="1.5" fill="#000" />
              <Circle cx="28" cy="12" r="1.5" fill="#000" />
              <Line x1="25" y1="20" x2="25" y2="25" stroke="#000" strokeWidth="1" />
            </Svg>
          );
        } else if (evolution === 'Bird') {
          return (
            <Svg height="50" width="70">
              <Circle cx="35" cy="20" r="12" fill={color} />
              <Polygon points="20,30 35,45 50,30" fill={color} />
              <Circle cx="30" cy="17" r="2" fill="#000" />
              <Circle cx="40" cy="17" r="2" fill="#000" />
              <Line x1="35" y1="25" x2="35" y2="30" stroke="#000" strokeWidth="1.5" />
              <Path d="M15 35 Q35 50 55 35" stroke={color} strokeWidth="3" fill="none" />
            </Svg>
          );
        } else { // Phoenix
          return (
            <Svg height="60" width="80">
              <Circle cx="40" cy="25" r="15" fill={color} />
              <Polygon points="25,35 40,55 55,35" fill={color} />
              <Circle cx="35" cy="22" r="2.5" fill="#000" />
              <Circle cx="45" cy="22" r="2.5" fill="#000" />
              <Line x1="40" y1="30" x2="40" y2="35" stroke="#000" strokeWidth="2" />
              <Path d="M10 40 Q40 60 70 40" stroke="#FF4500" strokeWidth="4" fill="none" />
              <Path d="M20 45 L40 25 L60 45" stroke="#FFD700" strokeWidth="2" fill="none" />
            </Svg>
          );
        }
      case 'Crystal Golem':
        if (evolution === 'Shard') {
          return (
            <Svg height="40" width="30">
              <Polygon points="15,10 20,30 10,25" fill={color} />
              <Line x1="15" y1="15" x2="18" y2="20" stroke="#000" strokeWidth="1" />
            </Svg>
          );
        } else if (evolution === 'Golem') {
          return (
            <Svg height="50" width="40">
              <Rect x="15" y="10" width="10" height="20" fill={color} />
              <Polygon points="10,30 20,40 30,30" fill={color} />
              <Line x1="18" y1="15" x2="22" y2="20" stroke="#000" strokeWidth="2" />
              <Line x1="20" y1="25" x2="20" y2="30" stroke="#000" strokeWidth="2" />
            </Svg>
          );
        } else { // Crystal Lord
          return (
            <Svg height="60" width="50">
              <Rect x="20" y="10" width="10" height="25" fill={color} />
              <Polygon points="15,35 25,45 35,35" fill={color} />
              <Line x1="22" y1="15" x2="23" y2="25" stroke="#000" strokeWidth="2" />
              <Line x1="25" y1="20" x2="25" y2="30" stroke="#000" strokeWidth="2" />
              <Line x1="22" y1="35" x2="23" y2="40" stroke="#4682B4" strokeWidth="3" />
              <Circle cx="25" cy="38" r="3" fill="#4682B4" />
            </Svg>
          );
        }
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {renderPet()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginLeft: 10,
  },
});

export default Pet;
