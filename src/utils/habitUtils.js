import {
  formatDate,
  getToday,
  getLastDays,
  isFutureDate,
} from "./dateUtils";


// Check Archived Period

export function isHabitArchivedOnDate(habit, date) {

  const archiveHistory = habit.archiveHistory || [];


  // Check Previous Archive Periods

  const previouslyArchived = archiveHistory.some(
    (period) =>
      date >= period.start && date < period.end
  );


  // Check Current Archive Period

  const currentlyArchived =
    habit.isArchived &&
    habit.archivedAt &&
    date >= habit.archivedAt;


  return Boolean(
    previouslyArchived || currentlyArchived
  );
}


// Check Habit Completion

export function isHabitCompleted(habit, date) {

  const completedDates = habit.completedDates || [];

  return completedDates.includes(date);
}


// Check Habit Scheduled Date

export function isHabitScheduled(habit, date) {

  const createdDate = formatDate(
    new Date(habit.createdAt)
  );


  // Before Habit Creation

  if (date < createdDate) {
    return false;
  }


  // Preserve Already Completed Dates

  if (isHabitCompleted(habit, date)) {
    return true;
  }


  // Skip Archived Dates

  if (isHabitArchivedOnDate(habit, date)) {
    return false;
  }


  // Handle Old Archived Habits

  if (habit.isArchived && !habit.archivedAt) {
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


// Get Scheduled Habits

export function getScheduledHabits(
  habits,
  date = getToday()
) {

  return habits.filter((habit) =>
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


  // Total Scheduled Habits

  const total = scheduledHabits.length;


  // Total Completed Habits

  const completed = scheduledHabits.filter(
    (habit) => isHabitCompleted(habit, date)
  ).length;


  // Calculate Percentage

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


  // Get Scheduled Dates

  const scheduledDates = dates.filter((date) =>
    isHabitScheduled(habit, date)
  );


  // Get Completed Dates

  const completedDates = scheduledDates.filter(
    (date) => isHabitCompleted(habit, date)
  );


  // Prevent Division By Zero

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

  const today = getToday();


  return dates.map((date) => {

    let status;


    if (!isHabitScheduled(habit, date)) {

      status = "not-scheduled";

    } else if (isHabitCompleted(habit, date)) {

      status = "completed";

    } else if (date === today || isFutureDate(date)) {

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


// Generate Activity Heatmap Data

export function getActivityData(
  habits,
  days = 84
) {

  const dates = getLastDays(days);


  return dates.map((date) => {

    const progress = getDailyProgress(
      habits,
      date
    );


    return {
      date,
      completed: progress.completed,
      total: progress.total,
      percentage: progress.percentage,
    };
  });
}