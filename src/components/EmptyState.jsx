import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import { Plus, Sprout, Sparkles } from "lucide-react";


function EmptyState({
  title = "Start your first habit",
  description = "Small steps today can lead to big changes tomorrow.",
  buttonText = "Create Habit",
  buttonLink = "/habits/add",
  showButton = true,
  icon: Icon = Sprout,
}) {

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="flex flex-col items-center
                 justify-center text-center
                 py-12 sm:py-16 px-5"
    >

      {/* Illustration */}

      <div className="relative mb-7">

        {/* Background Circle */}

        <div
          className="w-28 h-28 sm:w-32 sm:h-32
                     rounded-full bg-primary-light
                     dark:bg-blue-950
                     flex items-center justify-center"
        >

          {/* Animated Icon */}

          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-20 h-20 sm:w-24 sm:h-24
                       rounded-full bg-white
                       dark:bg-dark-card
                       flex items-center justify-center
                       shadow-lg shadow-blue-200/50
                       dark:shadow-none"
          >

            <Icon
              size={46}
              strokeWidth={1.6}
              className="text-primary dark:text-blue-400"
            />

          </motion.div>

        </div>


        {/* Decorative Sparkles */}

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute top-0 right-0"
        >

          <Sparkles
            size={25}
            className="text-primary dark:text-blue-400"
          />

        </motion.div>


        <div
          className="absolute bottom-2 left-0
                     w-3 h-3 rounded-full
                     bg-blue-300"
        />

        <div
          className="absolute top-4 left-0
                     w-2 h-2 rounded-full
                     bg-blue-400"
        />

      </div>


      {/* Heading */}

      <h2
        className="font-heading text-2xl
                   sm:text-3xl font-bold
                   tracking-tight"
      >
        {title}
      </h2>


      {/* Description */}

      <p
        className="text-sm sm:text-base
                   text-paragraph dark:text-gray-400
                   max-w-sm mt-3 leading-relaxed"
      >
        {description}
      </p>


      {/* Action Button */}

      {showButton && (

        <Link
          to={buttonLink}
          className="primary-btn mt-6 px-6"
        >

          <Plus size={20} />

          {buttonText}

        </Link>

      )}

    </motion.div>
  );
}


export default EmptyState;