import { motion } from "framer-motion";

import { Check } from "lucide-react";

import { useId } from "react";


function ProgressCard({ progress }) {

  const { total, completed, percentage, allCompleted } = progress;

  const gradientId = useId();

  const radius = 42;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (percentage / 100) * circumference;


  return (
    <section
      className="relative overflow-hidden
                 rounded-2xl sm:rounded-3xl
                 bg-linear-to-r from-[#0029E8]
                 via-[#003CFF] to-[#174DFF]
                 mt-6"
    >

      {/* Decorative Glass Flower */}

      <div
        className="absolute -right-10 sm:-right-12
                   top-1/2 -translate-y-1/2
                   pointer-events-none"
        aria-hidden="true"
      >

        <motion.svg
          viewBox="0 0 320 320"
          className="w-36 h-36
                     sm:w-60 sm:h-60
                     lg:w-80 lg:h-80"
          animate={{ rotate: 360 }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
        >

          <defs>

            <linearGradient
              id={gradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >

              <stop
                offset="0%"
                stopColor="#FFFFFF"
                stopOpacity="0.85"
              />

              <stop
                offset="30%"
                stopColor="#A6CBFF"
                stopOpacity="0.35"
              />

              <stop
                offset="65%"
                stopColor="#548AFF"
                stopOpacity="0.2"
              />

              <stop
                offset="100%"
                stopColor="#FFFFFF"
                stopOpacity="0.7"
              />

            </linearGradient>

          </defs>


          {/* Flower Petals */}

          {Array.from({ length: 6 }).map((_, index) => (

            <g
              key={index}
              transform={`rotate(${index * 60} 160 160)`}
            >

              <path
                d="M160 160
                   C100 110 100 20 160 12
                   C220 20 220 110 160 160Z"
                fill={`url(#${gradientId})`}
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              <path
                d="M160 160
                   C130 100 135 40 160 12"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.4"
                strokeWidth="2"
              />

            </g>

          ))}

          <circle
            cx="160"
            cy="160"
            r="8"
            fill="#FFFFFF"
            fillOpacity="0.8"
          />

        </motion.svg>

      </div>


      {/* Progress Content */}

      <div
        className="relative z-10 flex items-center
                   gap-3 sm:gap-6 lg:gap-8
                   p-4 sm:p-7 lg:p-8"
      >

        {/* Circular Progress */}

        <div
          className="relative shrink-0
                     w-16 h-16
                     sm:w-24 sm:h-24
                     lg:w-28 lg:h-28"
          role="progressbar"
          aria-label="Daily progress"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <svg
            viewBox="0 0 100 100"
            className="w-full h-full -rotate-90"
          >

            {/* Background Circle */}

            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="9"
            />


            {/* Animated Progress Circle */}

            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{
                strokeDashoffset: circumference,
              }}
              animate={{
                strokeDashoffset: offset,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
            />

          </svg>


          {/* Percentage */}

          <div
            className="absolute inset-0
                       flex items-center justify-center
                       text-white"
          >

            {allCompleted ? (

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <Check
                  size={30}
                  strokeWidth={3}
                />
              </motion.div>

            ) : (

              <span
                className="text-sm sm:text-xl
                           lg:text-2xl font-bold"
              >
                {percentage}%
              </span>

            )}

          </div>

        </div>


        {/* Vertical Divider */}

        <div
          className="w-px h-12 sm:h-16
                     bg-white/30 shrink-0"
        />


        {/* Progress Information */}

        <div className="text-white pr-5 sm:pr-20">

          <h2
            className="text-base sm:text-2xl
                       lg:text-3xl font-bold tracking-tight"
          >
            {allCompleted ? "All done!" : "Daily progress"}
          </h2>

          <p
            className="text-xs sm:text-base
                       lg:text-lg text-blue-100 mt-1"
          >

            {total === 0
              ? "No habits scheduled"
              : `${completed} of ${total} habits complete`}

          </p>

        </div>

      </div>

    </section>
  );
}


export default ProgressCard;