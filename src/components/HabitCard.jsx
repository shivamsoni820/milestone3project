import { motion } from "framer-motion";

import {
  Footprints,
  Droplets,
  BookOpen,
  Flower2,
  CodeXml,
  Dumbbell,
  Moon,
  Heart,
  Coffee,
  Music,
  Brain,
  Bike,
  Target,
  Flame,
  Check,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useHabits } from "../context/HabitContext";

import useStreak from "../hooks/useStreak";

import { isHabitCompleted } from "../utils/habitUtils";

import { isFutureDate } from "../utils/dateUtils";


// Habit Icons

const habitIcons = {
  Footprints,
  Droplets,
  BookOpen,
  Flower2,
  CodeXml,
  Dumbbell,
  Moon,
  Heart,
  Coffee,
  Music,
  Brain,
  Bike,
  Target,
};


// Habit Colors

const habitColors = {

  green:
    "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",

  blue:
    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",

  purple:
    "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",

  orange:
    "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",

  yellow:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",

  pink:
    "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-400",

  red:
    "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",

  teal:
    "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400",

};


function HabitCard({ habit, selectedDate }) {

  const { toggleHabit } = useHabits();

  const { currentStreak } = useStreak(habit);


  // Get Selected Icon

  const Icon = habitIcons[habit.icon] || Target;


  // Get Selected Color

  const iconColor =
    habitColors[habit.color] || habitColors.blue;


  // Check Completion Status

  const completed = isHabitCompleted(
    habit,
    selectedDate
  );


  // Check Future Date

  const futureDate = isFutureDate(selectedDate);


  // Handle Habit Completion

  const handleToggle = () => {

    if (futureDate) {
      return;
    }

    toggleHabit(habit.id, selectedDate);
  };


  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className="flex items-center justify-between
                 gap-3 py-4 sm:py-5
                 border-b border-border
                 dark:border-dark-border"
    >

      {/* Habit Details */}

      <Link
        to={`/habits/${habit.id}`}
        className="flex items-center gap-3 sm:gap-5
                   flex-1 min-w-0 group"
      >

        {/* Habit Icon */}

        <div
          className={`flex items-center justify-center
                      w-11 h-11 sm:w-14 sm:h-14
                      rounded-xl sm:rounded-2xl
                      shrink-0 transition-transform
                      duration-200 group-hover:scale-105
                      ${iconColor}`}
        >

          <Icon
            size={24}
            strokeWidth={1.8}
          />

        </div>


        {/* Habit Name and Goal */}

        <div className="min-w-0">

          <h3
            className="text-sm sm:text-lg font-bold
                       truncate group-hover:text-primary
                       dark:group-hover:text-blue-400
                       transition-colors"
          >
            {habit.name}
          </h3>

          <p
            className="text-xs sm:text-sm
                       text-paragraph dark:text-gray-400
                       mt-0.5 truncate"
          >
            {habit.goal} {habit.unit}
          </p>

        </div>

      </Link>


      {/* Streak and Completion Button */}

      <div className="flex items-center gap-3 sm:gap-8 shrink-0">

        {/* Streak */}

        <div className="flex items-center gap-1 sm:gap-2">

          <Flame
            size={19}
            className={
              currentStreak > 0
                ? "text-orange-500"
                : "text-gray-400"
            }
          />

          <span
            className="text-xs sm:text-sm
                       font-medium whitespace-nowrap"
          >

            {currentStreak}

            <span className="ml-1">
              {currentStreak === 1 ? "day" : "days"}
            </span>

          </span>

        </div>


        {/* Completion Checkbox */}

        <motion.button
          type="button"
          onClick={handleToggle}
          disabled={futureDate}
          aria-pressed={completed}
          aria-label={
            completed
              ? `Mark ${habit.name} incomplete`
              : `Mark ${habit.name} complete`
          }
          whileTap={{ scale: 0.85 }}
          className="w-11 h-11 flex items-center
                     justify-center rounded-full
                     disabled:opacity-40"
        >

          <span
            className={`w-7 h-7 sm:w-9 sm:h-9
                        rounded-full border-2
                        flex items-center justify-center
                        transition-all duration-300
                        ${
                          completed
                            ? "bg-primary border-primary text-white"
                            : "border-gray-300 dark:border-gray-600 hover:border-primary"
                        }`}
          >

            {completed && (

              <motion.span
                initial={{
                  scale: 0,
                  rotate: -45,
                }}
                animate={{
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
              >

                <Check
                  size={18}
                  strokeWidth={3}
                />

              </motion.span>

            )}

          </span>

        </motion.button>

      </div>

    </motion.div>
  );
}


export default HabitCard;