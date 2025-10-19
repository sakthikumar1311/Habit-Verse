const seasonalEvents = [
  {
    name: 'Earth Day Rebirth',
    startDate: '04-22',
    endDate: '04-22',
    quests: [
      { id: 'earth1', title: 'Plant a virtual tree', reward: 5, completed: false },
      { id: 'earth2', title: 'Recycle in real life', reward: 5, completed: false },
      { id: 'earth3', title: 'Reduce waste for a day', reward: 5, completed: false },
    ],
  },
  {
    name: 'Winter Glow',
    startDate: '12-21',
    endDate: '12-31',
    quests: [
      { id: 'winter1', title: 'Spread holiday cheer', reward: 5, completed: false },
      { id: 'winter2', title: 'Reflect on the year', reward: 5, completed: false },
      { id: 'winter3', title: 'Give thanks', reward: 5, completed: false },
    ],
  },
  // Add more as needed
];

export const getCurrentSeasonalEvent = () => {
  const today = new Date();
  const monthDay = `${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`;
  return seasonalEvents.find(event => monthDay >= event.startDate && monthDay <= event.endDate) || null;
};

export const getSeasonalQuests = () => {
  const event = getCurrentSeasonalEvent();
  return event ? event.quests : [];
};
