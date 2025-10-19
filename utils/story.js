const storyChapters = [
  {
    chapter: 1,
    unlockAtGrowth: 50,
    title: 'The Awakening',
    text: 'As your habits take root, ancient ruins emerge from the soil. Whispers of a forgotten civilization echo through the winds...',
  },
  {
    chapter: 2,
    unlockAtGrowth: 100,
    title: 'The Guardians',
    text: 'The spirits of the land awaken, rewarding your discipline with knowledge of balance and harmony.',
  },
  {
    chapter: 3,
    unlockAtGrowth: 200,
    title: 'The Legacy',
    text: 'You uncover the final secrets: true power comes from consistent action, shaping not just worlds, but destinies.',
  },
];

export const getCurrentStoryChapter = (totalGrowth) => {
  return storyChapters.filter(chapter => totalGrowth >= chapter.unlockAtGrowth).pop() || null;
};

export const getStorySnippet = (totalGrowth) => {
  const chapter = getCurrentStoryChapter(totalGrowth);
  return chapter ? chapter.text : 'Your journey begins...';
};
