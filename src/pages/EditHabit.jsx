import { useNavigate, useParams } from "react-router-dom";

import { ArrowLeft, TriangleAlert } from "lucide-react";

import { motion } from "framer-motion";

import { toast } from "sonner";

import { useHabits } from "../context/HabitContext";

import HabitForm from "../components/HabitForm";

import EmptyState from "../components/EmptyState";


function EditHabit() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { getHabitById, updateHabit } = useHabits();


  // Get Existing Habit

  const habit = getHabitById(id);


  // Update Habit

  const handleUpdateHabit = (updatedData) => {

    updateHabit(id, updatedData);

    toast.success("Habit updated successfully!");

    navigate("/habits", { replace: true });
  };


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


  // Archived Habit Check

  if (habit.isArchived) {

    return (
      <EmptyState
        title="Habit is archived"
        description="Restore this habit before editing it."
        buttonText="Back to My Habits"
        buttonLink="/habits"
        icon={TriangleAlert}
      />
    );
  }


  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-3xl"
    >

      {/* Back Button */}

      <button
        type="button"
        onClick={() => navigate("/habits")}
        aria-label="Back to My Habits"
        className="flex items-center justify-center
                   w-11 h-11 rounded-xl
                   border border-border
                   dark:border-dark-border
                   hover:bg-primary-light
                   hover:text-primary
                   dark:hover:bg-blue-950
                   transition-all duration-200
                   mb-6"
      >

        <ArrowLeft size={22} />

      </button>


      {/* Page Heading */}

      <div
        className="border-b border-border
                   dark:border-dark-border pb-6"
      >

        <h1 className="page-heading">
          Edit habit
        </h1>

        <p
          className="text-paragraph dark:text-gray-400
                     text-sm sm:text-base mt-3"
        >
          Update your habit details, goals and schedule.
        </p>

      </div>


      {/* Habit Form */}

      <HabitForm
        key={habit.id}
        initialData={habit}
        onSubmit={handleUpdateHabit}
        buttonText="Save changes"
      />

    </motion.div>
  );
}


export default EditHabit;