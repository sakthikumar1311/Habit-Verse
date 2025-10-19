const petTypes = [
  {
    type: 'Spirit Wolf',
    evolutions: ['Pup', 'Wolf', 'Alpha Wolf'],
    unlockAtStreak: 5,
    evolveAt: [10, 20],
    colors: ['#8B4513', '#A0522D', '#654321'],
  },
  {
    type: 'Phoenix Bird',
    evolutions: ['Chick', 'Bird', 'Phoenix'],
    unlockAtStreak: 10,
    evolveAt: [15, 25],
    colors: ['#FFD700', '#FFA500', '#FF4500'],
  },
  {
    type: 'Crystal Golem',
    evolutions: ['Shard', 'Golem', 'Crystal Lord'],
    unlockAtStreak: 15,
    evolveAt: [20, 30],
    colors: ['#C0C0C0', '#808080', '#4682B4'],
  },
];

export const getUnlockedPets = (globalStreak) => {
  return petTypes.filter(pet => globalStreak >= pet.unlockAtStreak);
};

export const getPetEvolution = (petType, globalStreak) => {
  const pet = petTypes.find(p => p.type === petType);
  if (!pet) return null;
  let level = 0;
  for (let i = 0; i < pet.evolveAt.length; i++) {
    if (globalStreak >= pet.evolveAt[i]) level++;
  }
  return { evolution: pet.evolutions[level], color: pet.colors[level] };
};
