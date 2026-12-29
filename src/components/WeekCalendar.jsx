import { useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { motion } from "framer-motion";

import {
  getWeekDates,
  getPreviousWeek,
  getNextWeek,
  getToday,
} from "../utils/dateUtils";


function WeekCalendar({ selectedDate, setSelectedDate }) {

  const [currentWeek, setCurrentWeek] = useState(
    new Date()
  );


  // Get Monday to Sunday Dates

  const weekDates = getWeekDates(currentWeek);


  // Previous Week

  const handlePreviousWeek = () => {

    setCurrentWeek((prev) =>
      getPreviousWeek(prev)
    );
  };


  // Next Week

  const handleNextWeek = () => {

    setCurrentWeek((prev) =>
      getNextWeek(prev)
    );
  };


  // Back to Today

  const handleToday = () => {

    setCurrentWeek(new Date());

    setSelectedDate(getToday());
  };


  return (
    <section className="w-full mt-8">

      {/* Calendar Header */}

      <div className="flex items-center justify-between mb-5">

        <h2 className="text-base sm:text-lg font-semibold">

          {currentWeek.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}

        </h2>


        {/* Navigation Buttons */}

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={handlePreviousWeek}
            aria-label="Previous week"
            className="p-2 rounded-lg border border-border
                       hover:bg-gray-100
                       dark:border-dark-border
                       dark:hover:bg-dark-card"
          >
            <ChevronLeft size={18} />
          </button>


          <button
            type="button"
            onClick={handleToday}
            className="px-4 py-2 rounded-lg
                       text-sm font-medium
                       border border-border
                       hover:bg-gray-100
                       dark:border-dark-border
                       dark:hover:bg-dark-card"
          >
            Today
          </button>


          <button
            type="button"
            onClick={handleNextWeek}
            aria-label="Next week"
            className="p-2 rounded-lg border border-border
                       hover:bg-gray-100
                       dark:border-dark-border
                       dark:hover:bg-dark-card"
          >
            <ChevronRight size={18} />
          </button>

        </div>

      </div>


      {/* Week Calendar */}

      <div
        className="grid grid-cols-7 gap-1 sm:gap-3
                   border-b border-border
                   dark:border-dark-border pb-5"
      >

        {weekDates.map((item) => {

          const isSelected = selectedDate === item.date;

          return (
            <button
              key={item.date}
              type="button"
              onClick={() => setSelectedDate(item.date)}
              aria-pressed={isSelected}
              aria-label={item.date}
              className="flex flex-col items-center
                         justify-center gap-2
                         group py-2"
            >

              {/* Day Name */}

              <span
                className={`text-[11px] sm:text-sm
                            font-medium uppercase
                            tracking-wide
                            ${
                              isSelected
                                ? "text-primary dark:text-blue-400"
                                : "text-gray-500 dark:text-gray-400"
                            }`}
              >
                {item.day}
              </span>


              {/* Date Number */}

              <div
                className={`relative flex items-center
                            justify-center rounded-full
                            w-9 h-9 sm:w-12 sm:h-12
                            text-base sm:text-xl font-semibold
                            transition-colors duration-200
                            ${
                              isSelected
                                ? "text-white"
                                : "group-hover:bg-primary-light dark:group-hover:bg-blue-950"
                            }`}
              >

                {isSelected && (
                  <motion.div
                    layoutId="selectedDate"
                    className="absolute inset-0
                               bg-primary rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {item.dayNumber}
                </span>

              </div>


              {/* Today's Indicator */}

              <span
                className={`w-1.5 h-1.5 rounded-full
                            ${
                              item.isToday && !isSelected
                                ? "bg-primary"
                                : "bg-transparent"
                            }`}
              />

            </button>
          );
        })}

      </div>

    </section>
  );
}


export default WeekCalendar;