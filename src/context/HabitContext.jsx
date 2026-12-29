import { createContext, useContext } from "react";

import useLocalStorage from "../hooks/useLocalStorage";


const HabitContext = createContext(null);


export function HabitProvider({ children }) {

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
    };

    setHabits((prev) => [...prev, newHabit]);
  };


  // Update Habit

  const updateHabit = (id, updatedData) => {

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, ...updatedData }
          : habit
      )
    );
  };


  // Delete Habit

  const deleteHabit = (id) => {

    setHabits((prev) =>
      prev.filter((habit) => habit.id !== id)
    );
  };


  // Archive Habit

  const archiveHabit = (id) => {

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, isArchived: true }
          : habit
      )
    );
  };


  // Restore Habit

  const restoreHabit = (id) => {

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, isArchived: false }
          : habit
      )
    );
  };


  // Mark Habit Complete / Incomplete

  const toggleHabit = (id, date) => {

    setHabits((prev) =>
      prev.map((habit) => {

        if (habit.id !== id) {
          return habit;
        }

        const isCompleted =
          habit.completedDates.includes(date);

        const updatedDates = isCompleted
          ? habit.completedDates.filter(
              (item) => item !== date
            )
          : [...habit.completedDates, date];

        return {
          ...habit,
          completedDates: updatedDates,
        };
      })
    );
  };


  // Get Single Habit

  const getHabitById = (id) => {
    return habits.find((habit) => habit.id === id);
  };


  // Active Habits

  const activeHabits = habits.filter(
    (habit) => !habit.isArchived
  );


  // Archived Habits

  const archivedHabits = habits.filter(
    (habit) => habit.isArchived
  );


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


// Custom Hook

export function useHabits() {

  const context = useContext(HabitContext);

  if (!context) {
    throw new Error(
      "useHabits must be used inside HabitProvider"
    );
  }

  return context;
}