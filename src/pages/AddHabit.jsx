import { useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import { motion } from "framer-motion";

import { toast } from "sonner";

import HabitForm from "../components/HabitForm";

import { useHabits } from "../context/HabitContext";


function AddHabit() {

  const navigate = useNavigate();

  const { addHabit } = useHabits();


  // Create New Habit

  const handleAddHabit = (habitData) => {

    addHabit(habitData);

    toast.success("Habit created successfully!");

    navigate("/", { replace: true });
  };


  // Back to Dashboard

  const handleBack = () => {

    navigate("/");
  };


  return (
    <motion.div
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
      className="w-full max-w-3xl"
    >

      {/* Back Button */}

      <button
        type="button"
        onClick={handleBack}
        aria-label="Back to dashboard"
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
          New habit
        </h1>

        <p
          className="text-paragraph dark:text-gray-400
                     text-sm sm:text-base mt-3"
        >
          Create a new habit and build your daily routine.
        </p>

      </div>


      {/* Reusable Habit Form */}

      <HabitForm
        onSubmit={handleAddHabit}
        buttonText="Create habit"
      />

    </motion.div>
  );
}


export default AddHabit;