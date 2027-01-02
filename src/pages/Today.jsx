import { useState, useEffect, useRef } from "react";

import { Link } from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import { Plus, CalendarDays } from "lucide-react";

import { useHabits } from "../context/HabitContext";


// Components

import WeekCalendar from "../components/WeekCalendar";
import ProgressCard from "../components/ProgressCard";
import HabitCard from "../components/HabitCard";
import ActivityHeatmap from "../components/ActivityHeatmap";
import EmptyState from "../components/EmptyState";
import Celebration from "../components/Celebration";
import DailyQuote from "../components/DailyQuote";


// Utility Functions

import {
  getToday,
  getFullDate,
} from "../utils/dateUtils";

import {
  getScheduledHabits,
  getDailyProgress,
} from "../utils/habitUtils";


function Today() {

  const { activeHabits } = useHabits();


  // Selected Date

  const [selectedDate, setSelectedDate] = useState(
    getToday
  );


  // Celebration Popup

  const [showCelebration, setShowCelebration] =
    useState(false);


  // Current Date

  const [today, setToday] = useState(getToday);


  // Scheduled Habits

  const scheduledHabits = getScheduledHabits(
    activeHabits,
    selectedDate
  );


  // Daily Progress

  const progress = getDailyProgress(
    activeHabits,
    selectedDate
  );


  // Store Previous Progress

  const previousProgress = useRef({
    date: selectedDate,
    completed: progress.completed,
    total: progress.total,
  });


  // Automatically Update Date After Midnight

  useEffect(() => {

    const timer = setInterval(() => {

      const newDate = getToday();

      if (newDate !== today) {

        setToday(newDate);

        setSelectedDate((prev) =>
          prev === today ? newDate : prev
        );

        setShowCelebration(false);
      }

    }, 60000);


    return () => clearInterval(timer);

  }, [today]);


  // Show Celebration on 100% Completion

  useEffect(() => {

    const previous = previousProgress.current;

    const isSameDate =
      previous.date === selectedDate;

    const completionIncreased =
      progress.completed > previous.completed;

    const sameTotal =
      previous.total === progress.total;


    if (
      selectedDate === today &&
      isSameDate &&
      sameTotal &&
      completionIncreased &&
      progress.allCompleted
    ) {

      setShowCelebration(true);
    }


    previousProgress.current = {
      date: selectedDate,
      completed: progress.completed,
      total: progress.total,
    };

  }, [
    selectedDate,
    today,
    progress.completed,
    progress.total,
    progress.allCompleted,
  ]);


  // Close Celebration

  const handleCloseCelebration = () => {

    setShowCelebration(false);
  };


  // Format Dashboard Date

  const displayDate = getFullDate(
    new Date(`${selectedDate}T00:00:00`)
  );


  return (
    <div className="w-full">


      {/* Dashboard Header */}

      <header
        className="flex items-center
                   justify-between gap-4"
      >

        <div>

          <p
            className="text-[11px] sm:text-sm
                       uppercase tracking-[2px]
                       font-semibold mb-2
                       text-gray-600
                       dark:text-gray-400"
          >
            {displayDate}
          </p>


          <h1 className="page-heading">

            {selectedDate === today
              ? "Today"
              : "Habits"}

          </h1>

        </div>


        {/* Add Habit Button */}

        <Link
          to="/habits/add"
          aria-label="Add new habit"
          className="primary-btn shrink-0
                     px-3 sm:px-5
                     py-3 sm:py-3.5
                     shadow-lg shadow-blue-500/15"
        >

          <Plus
            size={22}
            strokeWidth={2.5}
          />

          <span className="hidden sm:inline">
            New habit
          </span>

        </Link>

      </header>


      {/* Weekly Calendar */}

      <WeekCalendar
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />


      {/* Progress Banner */}

      <ProgressCard progress={progress} />


      {/* Habit List */}

      <section className="mt-3">

        {scheduledHabits.length > 0 ? (

          <div className="flex flex-col">

            {scheduledHabits.map((habit) => (

              <HabitCard
                key={habit.id}
                habit={habit}
                selectedDate={selectedDate}
              />

            ))}

          </div>

        ) : activeHabits.length === 0 ? (

          <EmptyState
            title="Start your first habit"
            description="Create a habit and start building your daily routine."
            buttonText="Create Habit"
            buttonLink="/habits/add"
          />

        ) : (

          <EmptyState
            title="No habits scheduled"
            description="You have no habits scheduled for this date."
            icon={CalendarDays}
            showButton={false}
          />

        )}

      </section>


      {/* Activity Heatmap */}

      <ActivityHeatmap />


      {/* Daily Inspiration API */}

      <DailyQuote />


      {/* Celebration Popup */}

      <AnimatePresence>

        {showCelebration && (

          <Celebration
            total={progress.total}
            onClose={handleCloseCelebration}
          />

        )}

      </AnimatePresence>

    </div>
  );
}


export default Today;