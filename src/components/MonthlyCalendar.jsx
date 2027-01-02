import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  formatDate,
  getToday,
} from "../utils/dateUtils";

import {
  isHabitScheduled,
  isHabitCompleted,
} from "../utils/habitUtils";


const weekDays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];


function MonthlyCalendar({ habit }) {

  const [currentMonth, setCurrentMonth] = useState(
    new Date()
  );


  // Current Date Information

  const today = getToday();

  const year = currentMonth.getFullYear();

  const month = currentMonth.getMonth();


  // First Day of Month

  const firstDay = new Date(year, month, 1);

  const startingDay = (firstDay.getDay() + 6) % 7;


  // Total Days in Month

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();


  // Previous Month

  const handlePreviousMonth = () => {

    setCurrentMonth(
      new Date(year, month - 1, 1)
    );
  };


  // Next Month

  const handleNextMonth = () => {

    setCurrentMonth(
      new Date(year, month + 1, 1)
    );
  };


  // Generate Calendar Dates

  const calendarDates = [];

  let completedDays = 0;

  let scheduledDays = 0;


  // Empty Spaces Before First Date

  for (let i = 0; i < startingDay; i++) {

    calendarDates.push(null);
  }


  // Generate All Month Dates

  for (let day = 1; day <= totalDays; day++) {

    const date = formatDate(
      new Date(year, month, day)
    );

    const scheduled = isHabitScheduled(habit, date);

    const completed = isHabitCompleted(habit, date);

    let status = "not-scheduled";


    if (date > today) {

      status = "future";

    } else if (scheduled) {

      scheduledDays++;

      if (completed) {

        status = "completed";

        completedDays++;

      } else if (date === today) {

        status = "pending";

      } else {

        status = "missed";
      }
    }


    calendarDates.push({
      day,
      date,
      status,
      isToday: date === today,
    });
  }


  // Monthly Completion Percentage

  const percentage =
    scheduledDays === 0
      ? 0
      : Math.round(
          (completedDays / scheduledDays) * 100
        );


  // Date Colors

  const getDateColor = (status) => {

    switch (status) {

      case "completed":
        return "bg-primary text-white";

      case "missed":
        return "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400";

      case "pending":
        return "bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400";

      case "future":
        return "text-gray-300 dark:text-gray-600";

      default:
        return "text-gray-500 dark:text-gray-400";
    }
  };


  return (
    <section className="dashboard-card mt-7">


      {/* Calendar Heading */}

      <div className="flex items-center justify-between gap-3">

        <h2 className="section-title">
          Monthly check-in
        </h2>

        <span
          className="text-primary dark:text-blue-400
                     font-bold text-xl"
        >
          {percentage}%
        </span>

      </div>


      {/* Monthly Progress */}

      <p
        className="text-sm text-paragraph
                   dark:text-gray-400 mt-2"
      >
        {completedDays} of {scheduledDays} scheduled days completed
      </p>


      {/* Month Navigation */}

      <div
        className="flex items-center
                   justify-between mt-8 mb-7"
      >

        <button
          type="button"
          onClick={handlePreviousMonth}
          aria-label="Previous month"
          className="p-2 rounded-xl
                     border border-border
                     dark:border-dark-border
                     hover:bg-primary-light
                     hover:text-primary"
        >

          <ChevronLeft size={21} />

        </button>


        <h3 className="font-bold text-lg">

          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}

        </h3>


        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          className="p-2 rounded-xl
                     border border-border
                     dark:border-dark-border
                     hover:bg-primary-light
                     hover:text-primary"
        >

          <ChevronRight size={21} />

        </button>

      </div>


      {/* Week Day Names */}

      <div className="grid grid-cols-7 mb-5">

        {weekDays.map((day) => (

          <div
            key={day}
            className="text-center text-xs sm:text-sm
                       font-semibold text-paragraph
                       dark:text-gray-400"
          >
            {day}
          </div>

        ))}

      </div>


      {/* Calendar Dates */}

      <div className="grid grid-cols-7 gap-y-3 sm:gap-y-5">

        {calendarDates.map((item, index) => {

          if (!item) {
            return <div key={`empty-${index}`} />;
          }


          return (
            <div
              key={item.date}
              className="flex justify-center"
            >

              <div
                title={`${item.date} - ${item.status}`}
                aria-label={`${item.date} ${item.status}`}
                className={`w-8 h-8 sm:w-11 sm:h-11
                            rounded-full flex items-center
                            justify-center text-xs sm:text-base
                            font-semibold transition-all
                            hover:scale-110
                            ${getDateColor(item.status)}
                            ${
                              item.isToday
                                ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-dark-card"
                                : ""
                            }`}
              >

                {item.day}

              </div>

            </div>
          );
        })}

      </div>


      {/* Calendar Legend */}

      <div
        className="flex flex-wrap items-center
                   gap-5 mt-8 pt-5
                   border-t border-border
                   dark:border-dark-border"
      >

        <div className="flex items-center gap-2">

          <span className="w-3 h-3 bg-primary rounded-full" />

          <span className="text-xs sm:text-sm">
            Completed
          </span>

        </div>


        <div className="flex items-center gap-2">

          <span className="w-3 h-3 bg-red-400 rounded-full" />

          <span className="text-xs sm:text-sm">
            Missed
          </span>

        </div>


        <div className="flex items-center gap-2">

          <span className="w-3 h-3 bg-orange-400 rounded-full" />

          <span className="text-xs sm:text-sm">
            Pending
          </span>

        </div>


        <div className="flex items-center gap-2">

          <span className="w-3 h-3 bg-gray-300 rounded-full" />

          <span className="text-xs sm:text-sm">
            Not scheduled
          </span>

        </div>

      </div>

    </section>
  );
}


export default MonthlyCalendar;