import { useMemo } from "react";

import {
  formatDate,
  getToday,
  addDays,
} from "../utils/dateUtils";

import {
  isHabitScheduled,
} from "../utils/habitUtils";


function useStreak(habit) {

  const today = getToday();


  const streakData = useMemo(() => {

    // Handle Missing Habit

    if (!habit || !habit.createdAt) {

      return {
        currentStreak: 0,
        bestStreak: 0,
      };
    }


    // Get Completed Dates

    const completedDates = new Set(
      habit.completedDates || []
    );


    let currentStreak = 0;

    let bestStreak = 0;


    // Habit Creation Date

    let currentDate = new Date(habit.createdAt);

    currentDate.setHours(0, 0, 0, 0);


    // Today's Date

    const endDate = new Date(
      `${today}T00:00:00`
    );


    // Calculate Streak

    while (currentDate <= endDate) {

      const date = formatDate(currentDate);


      // Check Scheduled and Archived Dates

      const scheduled = isHabitScheduled(
        habit,
        date
      );


      // Skip Unscheduled and Archived Days

      if (!scheduled) {

        currentDate = addDays(currentDate, 1);

        continue;
      }


      // Check Completed Habit

      if (completedDates.has(date)) {

        currentStreak++;


        // Update Best Streak

        bestStreak = Math.max(
          currentStreak,
          bestStreak
        );

      } else if (date !== today) {

        // Reset Streak on Missed Day

        currentStreak = 0;
      }


      // Move to Next Date

      currentDate = addDays(currentDate, 1);
    }


    return {
      currentStreak,
      bestStreak,
    };

  }, [habit, today]);


  return streakData;
}


export default useStreak;