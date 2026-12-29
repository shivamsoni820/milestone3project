import { useEffect } from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import { X, ArrowRight, Sparkles } from "lucide-react";

import confetti from "canvas-confetti";


function Celebration({ total, onClose }) {

  // Confetti Animation

  useEffect(() => {

    const timer = setTimeout(() => {

      confetti({
        particleCount: 150,
        spread: 100,
        origin: {
          y: 0.6,
        },
        colors: [
          "#003CFF",
          "#60A5FA",
          "#93C5FD",
          "#FFFFFF",
          "#A78BFA",
        ],
        zIndex: 110,
        disableForReducedMotion: true,
      });

    }, 300);

    return () => clearTimeout(timer);

  }, []);


  // Close Popup Using Escape Key

  useEffect(() => {

    const handleEscape = (e) => {

      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };

  }, [onClose]);


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100]
                 flex items-center justify-center
                 bg-slate-950/40 backdrop-blur-sm
                 px-5"
    >

      {/* Celebration Popup */}

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebration-title"
        initial={{
          opacity: 0,
          scale: 0.8,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.9,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 22,
        }}
        className="relative w-full max-w-md
                   bg-white dark:bg-dark-card
                   rounded-3xl shadow-2xl
                   px-6 py-10 sm:p-12
                   text-center overflow-hidden"
      >

        {/* Close Button */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close celebration"
          autoFocus
          className="absolute top-4 right-4
                     p-2 rounded-full
                     text-gray-500
                     hover:bg-gray-100
                     dark:hover:bg-gray-800"
        >
          <X size={21} />
        </button>


        {/* Animated Flower */}

        <motion.div
          initial={{
            scale: 0,
            rotate: -90,
          }}
          animate={{
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 0.8,
            type: "spring",
          }}
          className="relative w-36 h-36
                     sm:w-44 sm:h-44
                     mx-auto mb-6"
        >

          <div
            className="absolute inset-5
                       bg-blue-300/30
                       rounded-full blur-2xl"
          />


          <motion.svg
            viewBox="0 0 200 200"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="relative w-full h-full"
          >

            <defs>

              <linearGradient
                id="celebrationFlower"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >

                <stop
                  offset="0%"
                  stopColor="#BFDBFE"
                />

                <stop
                  offset="40%"
                  stopColor="#3B82F6"
                />

                <stop
                  offset="75%"
                  stopColor="#003CFF"
                />

                <stop
                  offset="100%"
                  stopColor="#93C5FD"
                />

              </linearGradient>

            </defs>


            {/* Flower Petals */}

            {Array.from({ length: 6 }).map((_, index) => (

              <g
                key={index}
                transform={`rotate(${index * 60} 100 100)`}
              >

                <path
                  d="M100 100
                     C50 70 65 5 100 5
                     C135 5 150 70 100 100Z"
                  fill="url(#celebrationFlower)"
                  fillOpacity="0.9"
                  stroke="#BFDBFE"
                  strokeWidth="1.5"
                />

                <path
                  d="M100 100
                     C75 60 85 20 100 5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                />

              </g>

            ))}


            <circle
              cx="100"
              cy="100"
              r="9"
              fill="#FFFFFF"
            />

          </motion.svg>


          {/* Sparkle Icon */}

          <motion.div
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="absolute top-0 right-0
                       text-blue-400"
          >

            <Sparkles size={26} />

          </motion.div>

        </motion.div>


        {/* Celebration Heading */}

        <h2
          id="celebration-title"
          className="font-heading text-4xl
                     sm:text-5xl font-bold
                     tracking-tight"
        >
          All done!
        </h2>


        {/* Completion Count */}

        <p
          className="mt-4 text-lg font-semibold
                     text-primary dark:text-blue-400"
        >
          {total} of {total} habits completed
        </p>


        <p
          className="mt-2 text-sm sm:text-base
                     text-paragraph dark:text-gray-400
                     leading-relaxed"
        >
          You showed up for yourself today.
          Keep the momentum going!
        </p>


        {/* Statistics Button */}

        <Link
          to="/statistics"
          onClick={onClose}
          className="primary-btn w-full mt-7"
        >

          View Statistics

          <ArrowRight size={19} />

        </Link>


        {/* Back Button */}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 text-sm font-medium
                     text-paragraph hover:text-primary
                     dark:text-gray-400
                     dark:hover:text-blue-400"
        >
          Back to Dashboard
        </button>

      </motion.div>

    </motion.div>
  );
}


export default Celebration;