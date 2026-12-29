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

    // Agar habit available nahi hai

    if (!habit) {
      return {
        currentStreak: 0,
        bestStreak: 0,
      };
    }


    // Completed dates ko Set mein convert karna

    const completedDates = new Set(
      habit.completedDates
    );


    let currentStreak = 0;

    let bestStreak = 0;


    // Habit creation date

    let currentDate = new Date(habit.createdAt);

    currentDate.setHours(0, 0, 0, 0);


    // Today's Date

    const endDate = new Date(`${today}T00:00:00`);


    // Creation date se aaj tak check karna

    while (currentDate <= endDate) {

      const date = formatDate(currentDate);


      // Sirf scheduled days check karna

      if (isHabitScheduled(habit, date)) {

        if (completedDates.has(date)) {

          currentStreak++;


          // Best streak update karna

          bestStreak = Math.max(
            currentStreak,
            bestStreak
          );

        } else if (date !== today) {

          // Missed day par streak reset

          currentStreak = 0;
        }
      }


      // Next day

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