const heroQuests = [
  { name: "Drink 2L water", reward: 1 },
  { name: "Read 10 pages", reward: 1 },
  { name: "Meditate for 10 minutes", reward: 1 },
  { name: "Exercise for 30 minutes", reward: 2 },
  { name: "Eat a healthy meal", reward: 1 },
  { name: "Write in a journal", reward: 1 },
  { name: "Call a friend", reward: 1 },
  { name: "Learn something new", reward: 2 },
  { name: "Walk 5000 steps", reward: 1 },
  { name: "Sleep 8 hours", reward: 2 },
];

export const getRandomQuests = (num = 3) => {
  const shuffled = [...heroQuests].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num).map((quest, index) => ({
    id: `quest_${index}`,
    ...quest,
    completed: false,
  }));
};

export default heroQuests;
