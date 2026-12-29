import { useState } from "react";

import {
  Target,
  TrendingUp,
  Flame,
  Check,
  X,
  Minus,
  Clock,
  ChartNoAxesColumn,
} from "lucide-react";

import { motion } from "framer-motion";

import { useHabits } from "../context/HabitContext";

import {
  getHabitPercentage,
  getWeeklyHistory,
  isHabitScheduled,
  isHabitCompleted,
} from "../utils/habitUtils";

import { getLastDays } from "../utils/dateUtils";

import useStreak from "../hooks/useStreak";

import ActivityHeatmap from "../components/ActivityHeatmap";

import EmptyState from "../components/EmptyState";


// Individual Habit Progress

function HabitProgress({ habit, days }) {

  const percentage = getHabitPercentage(habit, days);

  const { currentStreak, bestStreak } = useStreak(habit);


  return (
    <div className="py-5">

      <div className="flex items-center justify-between gap-4 mb-3">

        <div>

          <h3 className="font-semibold text-base sm:text-lg">
            {habit.name}
          </h3>

          <div className="flex flex-wrap items-center gap-3 mt-1">

            <span
              className="flex items-center gap-1
                         text-xs text-orange-500"
            >
              <Flame size={15} />

              {currentStreak} day streak
            </span>

            <span className="text-xs text-paragraph dark:text-gray-400">
              Best: {bestStreak} days
            </span>

          </div>

        </div>


        <span
          className="font-bold text-lg
                     text-primary dark:text-blue-400"
        >
          {percentage}%
        </span>

      </div>


      {/* Animated Progress Bar */}

      <div
        className="w-full h-3 rounded-full
                   bg-gray-100 dark:bg-gray-800
                   overflow-hidden"
        role="progressbar"
        aria-label={habit.name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.7 }}
          className="h-full rounded-full bg-primary"
        />

      </div>

    </div>
  );
}


// Weekly History Status Icon

function HistoryStatus({ status }) {

  if (status === "completed") {
    return (
      <Check
        size={18}
        strokeWidth={3}
        className="text-primary dark:text-blue-400"
        aria-label="Completed"
      />
    );
  }


  if (status === "missed") {
    return (
      <X
        size={18}
        className="text-red-500"
        aria-label="Missed"
      />
    );
  }


  if (status === "pending") {
    return (
      <Clock
        size={16}
        className="text-orange-500"
        aria-label="Pending"
      />
    );
  }


  return (
    <Minus
      size={17}
      className="text-gray-400"
      aria-label="Not scheduled"
    />
  );
}


// Statistics Page

function Statistics() {

  const { activeHabits } = useHabits();

  const [days, setDays] = useState(7);


  // Get Selected Date Range

  const dates = getLastDays(days);

  const weeklyDates = getLastDays(7);


  // Calculate Total Completion

  let totalScheduled = 0;

  let totalCompleted = 0;


  activeHabits.forEach((habit) => {

    dates.forEach((date) => {

      if (isHabitScheduled(habit, date)) {

        totalScheduled++;

        if (isHabitCompleted(habit, date)) {
          totalCompleted++;
        }
      }
    });
  });


  // Overall Percentage

  const overallPercentage =
    totalScheduled === 0
      ? 0
      : Math.round(
          (totalCompleted / totalScheduled) * 100
        );


  // Statistics Cards

  const statsCards = [
    {
      title: "Active habits",
      value: activeHabits.length,
      icon: Target,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Completed",
      value: `${totalCompleted}/${totalScheduled}`,
      icon: Check,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Completion rate",
      value: `${overallPercentage}%`,
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ];


  return (
    <div className="w-full">


      {/* Page Header */}

      <div
        className="flex flex-col sm:flex-row
                   sm:items-center justify-between
                   gap-5"
      >

        <h1 className="page-heading">
          Statistics
        </h1>


        {/* Date Filter */}

        <div
          className="flex w-fit rounded-xl p-1
                     bg-gray-100 dark:bg-dark-card"
        >

          {[7, 30].map((item) => (

            <button
              key={item}
              type="button"
              onClick={() => setDays(item)}
              aria-pressed={days === item}
              className={`px-5 py-2.5 rounded-lg
                          text-sm font-semibold
                          transition-all duration-200
                          ${
                            days === item
                              ? "bg-primary text-white shadow-sm"
                              : "text-gray-600 dark:text-gray-400"
                          }`}
            >
              {item} days
            </button>

          ))}

        </div>

      </div>


      {/* Empty State */}

      {activeHabits.length === 0 ? (

        <EmptyState
          title="No statistics yet"
          description="Create your first habit to start tracking your progress."
          icon={ChartNoAxesColumn}
          buttonText="Create Habit"
        />

      ) : (

        <>

          {/* Summary Cards */}

          <div
            className="grid grid-cols-1
                       sm:grid-cols-3
                       gap-4 mt-8"
          >

            {statsCards.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="dashboard-card"
                >

                  <div
                    className={`w-11 h-11 rounded-xl
                                flex items-center justify-center
                                ${item.color}`}
                  >
                    <Icon size={23} />
                  </div>


                  <p
                    className="text-sm text-paragraph
                               dark:text-gray-400 mt-5"
                  >
                    {item.title}
                  </p>


                  <h2 className="text-3xl font-bold mt-1">
                    {item.value}
                  </h2>

                </div>
              );
            })}

          </div>


          {/* Completion By Habit */}

          <section className="mt-10">

            <h2 className="section-title">
              Completion by habit
            </h2>

            <p className="text-sm text-paragraph dark:text-gray-400 mt-2">
              Your performance over the last {days} days.
            </p>


            <div
              className="mt-4 divide-y divide-border
                         dark:divide-dark-border"
            >

              {activeHabits.map((habit) => (

                <HabitProgress
                  key={habit.id}
                  habit={habit}
                  days={days}
                />

              ))}

            </div>

          </section>


          {/* Weekly History */}

          <section className="mt-10">

            <h2 className="section-title">
              Weekly history
            </h2>

            <p className="text-sm text-paragraph dark:text-gray-400 mt-2">
              Your last 7 days at a glance.
            </p>


            <div
              className="mt-5 overflow-x-auto
                         border border-border
                         dark:border-dark-border
                         rounded-2xl"
            >

              <table className="w-full min-w-[550px]">

                <thead className="bg-gray-50 dark:bg-dark-card">

                  <tr>

                    <th className="text-left p-4 text-sm font-semibold">
                      Habit
                    </th>


                    {weeklyDates.map((date) => (

                      <th
                        key={date}
                        className="p-3 text-center
                                   text-sm font-medium"
                      >

                        {new Date(
                          `${date}T00:00:00`
                        ).toLocaleDateString("en-US", {
                          weekday: "short",
                        })}

                      </th>

                    ))}

                  </tr>

                </thead>


                <tbody>

                  {activeHabits.map((habit) => {

                    const history = getWeeklyHistory(habit);

                    return (
                      <tr
                        key={habit.id}
                        className="border-t border-border
                                   dark:border-dark-border"
                      >

                        <td className="p-4 text-sm font-medium">
                          {habit.name}
                        </td>


                        {history.map((item) => (

                          <td
                            key={item.date}
                            className="p-3"
                          >

                            <div className="flex justify-center">

                              <HistoryStatus
                                status={item.status}
                              />

                            </div>

                          </td>

                        ))}

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>


            {/* History Legend */}

            <div
              className="flex flex-wrap gap-5
                         mt-5 text-xs sm:text-sm"
            >

              <span className="flex items-center gap-2">
                <Check size={16} className="text-primary" />
                Completed
              </span>

              <span className="flex items-center gap-2">
                <X size={16} className="text-red-500" />
                Missed
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} className="text-orange-500" />
                Pending
              </span>

              <span className="flex items-center gap-2">
                <Minus size={16} className="text-gray-400" />
                Not scheduled
              </span>

            </div>

          </section>


          {/* Activity Heatmap */}

          <ActivityHeatmap />

        </>

      )}

    </div>
  );
}


export default Statistics;