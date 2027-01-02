import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Pencil,
  Archive,
  RotateCcw,
  Flame,
  Trophy,
  CheckCircle,
  TrendingUp,
  Check,
  X,
  Minus,
  Clock,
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
  TriangleAlert,
} from "lucide-react";

import { motion } from "framer-motion";

import { toast } from "sonner";

import { useHabits } from "../context/HabitContext";

import useStreak from "../hooks/useStreak";

import EmptyState from "../components/EmptyState";

import MonthlyCalendar from "../components/MonthlyCalendar";

import {
  getHabitPercentage,
  getWeeklyHistory,
} from "../utils/habitUtils";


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
  green: "bg-green-100 text-green-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  orange: "bg-orange-100 text-orange-700",
  yellow: "bg-yellow-100 text-yellow-700",
  pink: "bg-pink-100 text-pink-700",
  red: "bg-red-100 text-red-700",
  teal: "bg-teal-100 text-teal-700",
};


// Week Days

const weekDays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];


function HabitDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const {
    getHabitById,
    archiveHabit,
    restoreHabit,
  } = useHabits();


  // Get Habit Data

  const habit = getHabitById(id);


  // Calculate Streak

  const { currentStreak, bestStreak } = useStreak(habit);


  // Invalid Habit ID

  if (!habit) {

    return (
      <EmptyState
        title="Habit not found"
        description="This habit does not exist or has been deleted."
        buttonText="Back to My Habits"
        buttonLink="/habits"
        icon={TriangleAlert}
      />
    );
  }


  // Get Icon and Color

  const Icon = habitIcons[habit.icon] || Target;

  const iconColor =
    habitColors[habit.color] || habitColors.blue;


  // Habit Statistics

  const completionRate = getHabitPercentage(habit, 30);

  const weeklyHistory = getWeeklyHistory(habit);

  const totalCompleted = habit.completedDates.length;


  // Habit Schedule

  const schedule =
    habit.frequency === "daily"
      ? "Every day"
      : habit.days
          .map((day) => weekDays[day])
          .join(", ");


  // Creation Date

  const createdDate = new Date(
    habit.createdAt
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });


  // Archive and Restore Habit

  const handleArchive = () => {

    if (habit.isArchived) {

      restoreHabit(id);

      toast.success("Habit restored successfully!");

    } else {

      archiveHabit(id);

      toast.success("Habit archived successfully!");
    }

    navigate("/habits");
  };


  // Statistics Cards

  const stats = [
    {
      title: "Current streak",
      value: `${currentStreak} days`,
      icon: Flame,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Best streak",
      value: `${bestStreak} days`,
      icon: Trophy,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Total completed",
      value: `${totalCompleted} days`,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Last 30 days",
      value: `${completionRate}%`,
      icon: TrendingUp,
      color: "bg-blue-100 text-blue-600",
    },
  ];


  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >

      {/* Back Button */}

      <Link
        to="/habits"
        aria-label="Back to My Habits"
        className="flex items-center justify-center
                   w-11 h-11 rounded-xl
                   border border-border
                   dark:border-dark-border
                   hover:bg-primary-light
                   hover:text-primary
                   dark:hover:bg-blue-950
                   mb-7"
      >

        <ArrowLeft size={22} />

      </Link>


      {/* Habit Header */}

      <div
        className="flex flex-col lg:flex-row
                   lg:items-center justify-between
                   gap-6"
      >

        <div className="flex items-center gap-4 min-w-0">

          {/* Habit Icon */}

          <div
            className={`w-16 h-16 sm:w-20 sm:h-20
                        rounded-2xl flex items-center
                        justify-center shrink-0
                        ${iconColor}`}
          >

            <Icon size={34} />

          </div>


          {/* Habit Information */}

          <div className="min-w-0">

            <h1
              className="font-heading text-3xl
                         sm:text-5xl font-bold
                         tracking-tight break-words"
            >
              {habit.name}
            </h1>

            <p
              className="text-sm sm:text-base
                         text-paragraph
                         dark:text-gray-400 mt-2"
            >
              {habit.goal} {habit.unit} • {schedule}
            </p>

          </div>

        </div>


        {/* Action Buttons */}

        <div className="flex flex-wrap items-center gap-3">

          {!habit.isArchived && (

            <Link
              to={`/habits/edit/${habit.id}`}
              className="secondary-btn flex-1
                         whitespace-nowrap"
            >

              <Pencil size={18} />

              Edit habit

            </Link>

          )}


          <button
            type="button"
            onClick={handleArchive}
            className="primary-btn flex-1"
          >

            {habit.isArchived ? (

              <>
                <RotateCcw size={18} />

                Restore
              </>

            ) : (

              <>
                <Archive size={18} />

                Archive
              </>

            )}

          </button>

        </div>

      </div>


      {/* Creation Date */}

      <p
        className="mt-5 text-sm
                   text-paragraph dark:text-gray-400"
      >
        Created on {createdDate}
      </p>


      {/* Statistics Cards */}

      <div
        className="grid grid-cols-2
                   xl:grid-cols-4
                   gap-3 sm:gap-5 mt-8"
      >

        {stats.map((item) => {

          const StatIcon = item.icon;

          return (
            <div
              key={item.title}
              className="dashboard-card p-4 sm:p-5"
            >

              <div
                className={`w-11 h-11 rounded-xl
                            flex items-center
                            justify-center
                            ${item.color}`}
              >

                <StatIcon size={23} />

              </div>


              <p
                className="text-xs sm:text-sm
                           text-paragraph
                           dark:text-gray-400 mt-4"
              >
                {item.title}
              </p>


              <h2
                className="text-xl sm:text-2xl
                           font-bold mt-1"
              >
                {item.value}
              </h2>

            </div>
          );
        })}

      </div>


      {/* Completion Rate */}

      <section className="dashboard-card mt-7">

        <div className="flex items-center justify-between gap-4">

          <div>

            <h2 className="section-title">
              Completion rate
            </h2>

            <p
              className="text-sm text-paragraph
                         dark:text-gray-400 mt-1"
            >
              Scheduled days in the last 30 days
            </p>

          </div>


          <span
            className="text-2xl font-bold
                       text-primary dark:text-blue-400"
          >
            {completionRate}%
          </span>

        </div>


        {/* Animated Progress Bar */}

        <div
          role="progressbar"
          aria-label="Completion rate"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completionRate}
          className="w-full h-3 mt-6
                     bg-gray-100 dark:bg-gray-800
                     rounded-full overflow-hidden"
        >

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${completionRate}%`,
            }}
            transition={{ duration: 0.8 }}
            className="h-full bg-primary rounded-full"
          />

        </div>

      </section>


      {/* Weekly History */}

      <section className="dashboard-card mt-7">

        <h2 className="section-title">
          Weekly history
        </h2>

        <p
          className="text-sm text-paragraph
                     dark:text-gray-400 mt-2"
        >
          Your activity over the last 7 days.
        </p>


        <div className="grid grid-cols-7 gap-1 sm:gap-4 mt-7">

          {weeklyHistory.map((item) => {

            const date = new Date(
              `${item.date}T00:00:00`
            );

            const dayName = weekDays[date.getDay()];


            return (
              <div
                key={item.date}
                className="flex flex-col
                           items-center gap-3"
              >

                <span
                  className="text-[11px] sm:text-sm
                             font-medium text-paragraph
                             dark:text-gray-400"
                >
                  {dayName}
                </span>


                {/* Completion Status */}

                <div
                  title={`${item.date} - ${item.status}`}
                  className={`w-8 h-8 sm:w-12 sm:h-12
                              rounded-full flex items-center
                              justify-center
                              ${
                                item.status === "completed"
                                  ? "bg-primary text-white"
                                  : item.status === "missed"
                                  ? "bg-red-100 text-red-500"
                                  : item.status === "pending"
                                  ? "bg-orange-100 text-orange-500"
                                  : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                              }`}
                >

                  {item.status === "completed" && (
                    <Check size={18} strokeWidth={3} />
                  )}

                  {item.status === "missed" && (
                    <X size={18} />
                  )}

                  {item.status === "pending" && (
                    <Clock size={17} />
                  )}

                  {item.status === "not-scheduled" && (
                    <Minus size={18} />
                  )}

                </div>


                <span className="text-xs font-medium">
                  {date.getDate()}
                </span>

              </div>
            );
          })}

        </div>

      </section>


      {/* Monthly Calendar */}

      <MonthlyCalendar habit={habit} />


    </motion.div>
  );
}


export default HabitDetails;