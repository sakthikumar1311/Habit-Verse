// AI Mentor utility functions for generating feedback, motivation, and suggestions

// Calculate completion rate over the last 7 days
export const calculateCompletionRate = (habit) => {
  const today = new Date();
  let completedCount = 0;
  for (let i = 0; i < 7; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const dateStr = checkDate.toDateString();
    if (habit.completedDates.includes(dateStr)) {
      completedCount++;
    }
  }
  return completedCount / 7;
};

// Generate feedback based on habit performance
export const generateFeedback = (habit) => {
  const rate = calculateCompletionRate(habit);
  if (rate >= 0.8) {
    return `Great job on ${habit.name}! You're completing it ${Math.round(rate * 100)}% of the time this week.`;
  } else if (rate >= 0.5) {
    return `${habit.name} is going well, but there's room for improvement. You've hit ${Math.round(rate * 100)}% completion.`;
  } else {
    return `Let's work on ${habit.name}. Your completion rate is ${Math.round(rate * 100)}%. Try setting reminders or pairing it with another habit.`;
  }
};

// Generate motivation message
export const generateMotivation = (habits) => {
  const totalStreaks = habits.reduce((sum, habit) => sum + habit.streak, 0);
  const avgRate = habits.length > 0 ? habits.reduce((sum, habit) => sum + calculateCompletionRate(habit), 0) / habits.length : 0;

  if (totalStreaks > 10) {
    return "You're on fire! Keep that momentum going!";
  } else if (avgRate > 0.7) {
    return "Consistency is key, and you're nailing it!";
  } else {
    return "Every small step counts. You've got this!";
  }
};

// Generate adaptive suggestions
export const generateSuggestions = (habits) => {
  const lowPerforming = habits.filter(habit => calculateCompletionRate(habit) < 0.5);
  if (lowPerforming.length > 0) {
    const habit = lowPerforming[0]; // Suggest for the first low one
    return `For ${habit.name}, try breaking it into smaller, easier tasks. Or, schedule it at a specific time each day.`;
  } else {
    return "All habits are looking strong! Consider adding a new challenge to keep growing.";
  }
};

// Main function to get AI mentor message
export const getAIMentorMessage = (habits) => {
  if (habits.length === 0) {
    return {
      feedback: "Start by adding your first habit!",
      motivation: "The journey of a thousand miles begins with a single step.",
      suggestion: "Add a habit like 'Drink water' or 'Exercise' to get started."
    };
  }

  const feedback = generateFeedback(habits[0]); // For the first habit, or could aggregate
  const motivation = generateMotivation(habits);
  const suggestion = generateSuggestions(habits);

  return { feedback, motivation, suggestion };
};
