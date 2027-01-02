import { createContext, useContext } from "react";

import useLocalStorage from "../hooks/useLocalStorage";

import {
  getToday,
  isFutureDate,
} from "../utils/dateUtils";

import { isHabitScheduled } from "../utils/habitUtils";


const HabitContext = createContext(null);


export function HabitProvider({ children }) {

  // LocalStorage Data

  const [habits, setHabits] = useLocalStorage(
    "bloom_habits",
    []
  );


  // Add New Habit

  const addHabit = (habitData) => {

    const newHabit = {
      ...habitData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      completedDates: [],
      isArchived: false,
      archivedAt: null,
      archiveHistory: [],
    };

    setHabits((prev) => [
      ...prev,
      newHabit,
    ]);
  };


  // Update Existing Habit

  const updateHabit = (id, updatedData) => {

    setHabits((prev) =>
      prev.map((habit) => {

        if (habit.id !== id) {
          return habit;
        }

        return {
          ...habit,
          name: updatedData.name,
          icon: updatedData.icon,
          color: updatedData.color,
          goal: updatedData.goal,
          unit: updatedData.unit,
          frequency: updatedData.frequency,
          days: updatedData.days,
        };
      })
    );
  };


  // Delete Habit Permanently

  const deleteHabit = (id) => {

    setHabits((prev) =>
      prev.filter((habit) => habit.id !== id)
    );
  };


  // Archive Habit

  const archiveHabit = (id) => {

    const today = getToday();

    setHabits((prev) =>
      prev.map((habit) => {

        if (habit.id !== id || habit.isArchived) {
          return habit;
        }

        return {
          ...habit,
          isArchived: true,
          archivedAt: today,
        };
      })
    );
  };


  // Restore Archived Habit

  const restoreHabit = (id) => {

    const today = getToday();

    setHabits((prev) =>
      prev.map((habit) => {

        if (habit.id !== id || !habit.isArchived) {
          return habit;
        }


        // Get Previous Archive History

        const history = habit.archiveHistory || [];


        // Save Archive Period

        const updatedHistory = habit.archivedAt
          ? [
              ...history,
              {
                start: habit.archivedAt,
                end: today,
              },
            ]
          : history;


        return {
          ...habit,
          isArchived: false,
          archivedAt: null,
          archiveHistory: updatedHistory,
        };
      })
    );
  };


  // Complete or Incomplete Habit

  const toggleHabit = (id, date) => {

    // Prevent Future Date Completion

    if (isFutureDate(date)) {
      return;
    }


    setHabits((prev) =>
      prev.map((habit) => {

        if (habit.id !== id) {
          return habit;
        }


        // Prevent Archived Habit Changes

        if (habit.isArchived) {
          return habit;
        }


        // Check Scheduled Date

        if (!isHabitScheduled(habit, date)) {
          return habit;
        }


        // Get Existing Completed Dates

        const completedDates =
          habit.completedDates || [];


        const isCompleted =
          completedDates.includes(date);


        // Toggle Completion

        const updatedDates = isCompleted

          ? completedDates.filter(
              (item) => item !== date
            )

          : [...completedDates, date];


        return {
          ...habit,
          completedDates: updatedDates,
        };
      })
    );
  };


  // Get Single Habit

  const getHabitById = (id) => {

    return habits.find(
      (habit) => habit.id === id
    );
  };


  // Active Habits

  const activeHabits = habits.filter(
    (habit) => !habit.isArchived
  );


  // Archived Habits

  const archivedHabits = habits.filter(
    (habit) => habit.isArchived
  );


  // Context Provider

  return (
    <HabitContext.Provider
      value={{
        habits,
        activeHabits,
        archivedHabits,
        addHabit,
        updateHabit,
        deleteHabit,
        archiveHabit,
        restoreHabit,
        toggleHabit,
        getHabitById,
      }}
    >

      {children}

    </HabitContext.Provider>
  );
}


// Custom Habit Hook

export function useHabits() {

  const context = useContext(HabitContext);

  if (!context) {

    throw new Error(
      "useHabits must be used inside HabitProvider"
    );
  }

  return context;
}