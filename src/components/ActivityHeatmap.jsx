import { useMemo, useState } from "react";

import { useHabits } from "../context/HabitContext";

import { getActivityData } from "../utils/habitUtils";

import { getToday } from "../utils/dateUtils";


// Week Days

const weekDays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];


// Heatmap Colors

const heatmapColors = [
  "bg-gray-100 dark:bg-gray-800",
  "bg-blue-100 dark:bg-blue-950",
  "bg-blue-200 dark:bg-blue-800",
  "bg-blue-400 dark:bg-blue-600",
  "bg-primary dark:bg-blue-400",
];


// Get Color According to Progress

function getHeatmapColor(percentage) {

  if (percentage === 0) {
    return heatmapColors[0];
  }

  if (percentage <= 25) {
    return heatmapColors[1];
  }

  if (percentage <= 50) {
    return heatmapColors[2];
  }

  if (percentage <= 75) {
    return heatmapColors[3];
  }

  return heatmapColors[4];
}


function ActivityHeatmap() {

  const { habits } = useHabits();

  const [selectedDay, setSelectedDay] = useState(null);

  const [weeks, setWeeks] = useState(12);

  const today = getToday();


  // Generate Activity Data

  const activityData = useMemo(() => {

    const currentDay = new Date(
      `${today}T00:00:00`
    ).getDay();

    const weekDay = currentDay === 0
      ? 7
      : currentDay;

    const totalDays = (weeks - 1) * 7 + weekDay;

    return getActivityData(habits, totalDays);

  }, [habits, weeks, today]);


  // Format Tooltip Date

  const getFormattedDate = (date) => {

    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };


  // Change History Range

  const handleRangeChange = (e) => {

    setWeeks(Number(e.target.value));

    setSelectedDay(null);
  };


  return (
    <section className="mt-8 mb-5">


      {/* Heatmap Header */}

      <div
        className="flex items-center
                   justify-between gap-3 mb-6"
      >

        <h2 className="section-title">
          Activity
        </h2>


        {/* History Filter */}

        <select
          value={weeks}
          onChange={handleRangeChange}
          aria-label="Activity history range"
          className="text-sm font-medium
                     bg-white dark:bg-dark-card
                     border border-border
                     dark:border-dark-border
                     rounded-lg px-3 py-2
                     cursor-pointer"
        >

          <option value={4}>
            Last 4 weeks
          </option>

          <option value={8}>
            Last 8 weeks
          </option>

          <option value={12}>
            Last 12 weeks
          </option>

          <option value={24}>
            Last 24 weeks
          </option>

        </select>

      </div>


      {/* Heatmap Graph */}

      <div className="flex gap-3 sm:gap-5">


        {/* Week Day Labels */}

        <div
          className="grid grid-rows-7
                     gap-1 sm:gap-1.5 shrink-0"
        >

          {weekDays.map((day, index) => (

            <span
              key={day}
              className="flex items-center
                         h-4 sm:h-5
                         text-[10px] sm:text-xs
                         text-paragraph
                         dark:text-gray-400"
            >

              {index % 2 === 0 ? day : ""}

            </span>

          ))}

        </div>


        {/* Activity Squares */}

        <div className="flex-1 min-w-0 overflow-x-auto">

          <div
            className="grid grid-flow-col
                       grid-rows-7
                       gap-1 sm:gap-1.5"
            style={{
              gridTemplateColumns:
                `repeat(${weeks}, minmax(12px, 1fr))`,
            }}
          >

            {activityData.map((item) => (

              <button
                key={item.date}
                type="button"
                onMouseEnter={() => setSelectedDay(item)}
                onMouseLeave={() => setSelectedDay(null)}
                onFocus={() => setSelectedDay(item)}
                onBlur={() => setSelectedDay(null)}
                onClick={() => setSelectedDay(item)}
                aria-label={`${item.date}: ${item.completed} of ${item.total} habits completed`}
                className={`h-4 sm:h-5
                            rounded-[4px]
                            hover:ring-2
                            hover:ring-blue-300
                            transition-colors
                            duration-200
                            ${getHeatmapColor(item.percentage)}`}
              />

            ))}

          </div>

        </div>

      </div>


      {/* Activity Details */}

      <div
        className="flex flex-col sm:flex-row
                   sm:items-center justify-between
                   gap-4 mt-5"
      >

        <div
          className="text-xs sm:text-sm
                     text-paragraph dark:text-gray-400"
          >

          {selectedDay ? (

            <div className="flex flex-wrap items-center gap-2">

              <span className="font-medium">
                {getFormattedDate(selectedDay.date)}
              </span>

              <span>•</span>

              <span>
                {selectedDay.completed} of {selectedDay.total}
                {" "}completed
              </span>

              <span className="text-primary dark:text-blue-400 font-bold">
                {selectedDay.percentage}%
              </span>

            </div>

          ) : (

            <p>
              Select a day to view your progress.
            </p>

          )}

        </div>


        {/* Color Indicator */}

        <div className="flex items-center gap-1.5">

          <span
            className="text-xs text-paragraph
                       dark:text-gray-400 mr-1"
          >
            Less
          </span>


          {heatmapColors.map((color) => (

            <div
              key={color}
              className={`w-3.5 h-3.5 rounded-[3px] ${color}`}
            />

          ))}


          <span
            className="text-xs text-paragraph
                       dark:text-gray-400 ml-1"
          >
            More
          </span>

        </div>

      </div>

    </section>
  );
}


export default ActivityHeatmap;