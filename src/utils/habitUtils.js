import {
  formatDate,
  getToday,
  getLastDays,
  isFutureDate,
} from "./dateUtils";


// Check Habit Scheduled Date

export function isHabitScheduled(habit, date) {

  const createdDate = formatDate(
    new Date(habit.createdAt)
  );

  // Habit create hone se pehle ki date

  if (date < createdDate) {
    return false;
  }

  // Daily Habit

  if (habit.frequency === "daily") {
    return true;
  }

  // Specific Weekdays

  const dayNumber = new Date(
    `${date}T00:00:00`
  ).getDay();

  return habit.days?.includes(dayNumber) ?? false;
}


// Check Habit Completed

export function isHabitCompleted(habit, date) {

  return habit.completedDates.includes(date);
}


// Get Scheduled Habits

export function getScheduledHabits(
  habits,
  date = getToday()
) {

  return habits.filter(
    (habit) =>
      !habit.isArchived &&
      isHabitScheduled(habit, date)
  );
}


// Get Completed Habits

export function getCompletedHabits(
  habits,
  date = getToday()
) {

  const scheduledHabits = getScheduledHabits(
    habits,
    date
  );

  return scheduledHabits.filter((habit) =>
    isHabitCompleted(habit, date)
  );
}


// Calculate Daily Progress

export function getDailyProgress(
  habits,
  date = getToday()
) {

  const scheduledHabits = getScheduledHabits(
    habits,
    date
  );

  const total = scheduledHabits.length;

  const completed = scheduledHabits.filter((habit) =>
    isHabitCompleted(habit, date)
  ).length;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    remaining: total - completed,
    percentage,
    allCompleted: total > 0 && completed === total,
  };
}


// Individual Habit Completion Percentage

export function getHabitPercentage(habit, days = 7) {

  const dates = getLastDays(days);

  const scheduledDates = dates.filter((date) =>
    isHabitScheduled(habit, date)
  );

  const completedDates = scheduledDates.filter((date) =>
    isHabitCompleted(habit, date)
  );

  if (scheduledDates.length === 0) {
    return 0;
  }

  return Math.round(
    (completedDates.length / scheduledDates.length) * 100
  );
}


// Get Weekly Habit History

export function getWeeklyHistory(habit) {

  const dates = getLastDays(7);

  return dates.map((date) => {

    let status;

    if (!isHabitScheduled(habit, date)) {

      status = "not-scheduled";

    } else if (isHabitCompleted(habit, date)) {

      status = "completed";

    } else if (date === getToday() || isFutureDate(date)) {

      status = "pending";

    } else {

      status = "missed";
    }

    return {
      date,
      status,
    };
  });
}


// Activity Heatmap Data

export function getActivityData(habits, days = 84) {

  const dates = getLastDays(days);

  return dates.map((date) => {

    const progress = getDailyProgress(habits, date);

    return {
      date,
      completed: progress.completed,
      total: progress.total,
      percentage: progress.percentage,
    };
  });
}