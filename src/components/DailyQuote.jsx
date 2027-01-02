import { useState, useEffect } from "react";

import {
  Quote,
  RefreshCw,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

import { motion } from "framer-motion";

import { getDailyQuote } from "../services/quoteApi";


function DailyQuote() {

  // Local States

  const [quote, setQuote] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [refresh, setRefresh] = useState(0);


  // Fetch Quote From API

  useEffect(() => {

    const controller = new AbortController();


    const fetchQuote = async () => {

      try {

        setLoading(true);

        setError("");

        const data = await getDailyQuote(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setQuote(data);
        }

      } catch (error) {

        if (error.name !== "AbortError") {

          setError("Unable to load today's quote.");
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };


    fetchQuote();


    // Cleanup Function

    return () => {
      controller.abort();
    };

  }, [refresh]);


  // Refresh Quote

  const handleRefresh = () => {

    setRefresh((prev) => prev + 1);
  };


  // Loading Skeleton

  if (loading) {

    return (
      <div
        role="status"
        aria-label="Loading quote"
        className="dashboard-card mt-8 animate-pulse"
      >

        <div className="flex items-center gap-4">

          <div
            className="w-12 h-12 rounded-xl
                       bg-gray-200 dark:bg-gray-700"
          />

          <div className="flex-1 space-y-3">

            <div
              className="h-4 w-3/4 rounded-md
                         bg-gray-200 dark:bg-gray-700"
            />

            <div
              className="h-4 w-1/2 rounded-md
                         bg-gray-200 dark:bg-gray-700"
            />

            <div
              className="h-3 w-1/4 rounded-md
                         bg-gray-200 dark:bg-gray-700"
            />

          </div>

        </div>

      </div>
    );
  }


  // API Error State

  if (error) {

    return (
      <div
        className="dashboard-card mt-8
                   flex flex-col sm:flex-row
                   items-center justify-between
                   gap-5"
      >

        <div className="flex items-center gap-3">

          <AlertCircle
            size={25}
            className="text-red-500 shrink-0"
          />

          <p
            role="alert"
            className="text-sm text-red-500"
          >
            {error}
          </p>

        </div>


        <button
          type="button"
          onClick={handleRefresh}
          className="secondary-btn"
        >

          <RotateCcw size={17} />

          Try Again

        </button>

      </div>
    );
  }


  // Quote Card

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="relative overflow-hidden
                 mt-8 rounded-2xl
                 border border-blue-100
                 dark:border-dark-border
                 bg-linear-to-r from-blue-50
                 to-indigo-50
                 dark:from-[#111C38]
                 dark:to-[#10172A]
                 p-5 sm:p-7"
    >

      {/* Decorative Quote Icon */}

      <Quote
        size={150}
        strokeWidth={1}
        aria-hidden="true"
        className="absolute -right-4 -bottom-6
                   text-blue-200/40
                   dark:text-blue-900/30
                   pointer-events-none"
      />


      <div className="relative z-10">

        {/* Card Header */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div
              className="w-10 h-10 rounded-xl
                         bg-primary text-white
                         flex items-center justify-center"
            >

              <Quote size={20} />

            </div>


            <h3
              className="text-sm font-bold
                         text-primary dark:text-blue-400
                         uppercase tracking-widest"
            >
              Daily Inspiration
            </h3>

          </div>


          {/* Refresh Button */}

          <button
            type="button"
            onClick={handleRefresh}
            aria-label="Get another quote"
            title="Refresh quote"
            className="p-2.5 rounded-full
                       bg-white dark:bg-dark-card
                       text-primary dark:text-blue-400
                       hover:rotate-180
                       transition-transform duration-500"
          >

            <RefreshCw size={19} />

          </button>

        </div>


        {/* Quote Text */}

        <blockquote
          className="font-heading text-xl
                     sm:text-2xl font-semibold
                     leading-relaxed mt-5
                     text-gray-900 dark:text-white
                     max-w-3xl"
        >
          “{quote?.quote}”
        </blockquote>


        {/* Author Name */}

        <p
          className="mt-4 text-sm font-medium
                     text-paragraph dark:text-gray-400"
        >
          — {quote?.author}
        </p>

      </div>

    </motion.section>
  );
}


export default DailyQuote;