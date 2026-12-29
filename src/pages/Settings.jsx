import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Sun,
  Moon,
  Monitor,
  Download,
  LogOut,
  Pencil,
  Check,
  X,
  Palette,
} from "lucide-react";

import { motion } from "framer-motion";

import { toast } from "sonner";

import { useAuth } from "../context/AuthContext";

import { useHabits } from "../context/HabitContext";

import { useTheme } from "../context/ThemeContext";

import { getToday } from "../utils/dateUtils";


// Theme Options

const themeOptions = [
  {
    name: "Light",
    value: "light",
    icon: Sun,
  },
  {
    name: "Dark",
    value: "dark",
    icon: Moon,
  },
  {
    name: "System",
    value: "system",
    icon: Monitor,
  },
];


function Settings() {

  const navigate = useNavigate();

  const { user, login, logout } = useAuth();

  const { habits } = useHabits();

  const { theme, changeTheme } = useTheme();


  // Local States

  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState(user?.name || "");

  const [showLogout, setShowLogout] = useState(false);


  // Get User Initials

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();


  // Update Username

  const handleUpdateName = (e) => {

    e.preventDefault();

    const updatedName = name.trim();

    if (!updatedName) {
      toast.error("Please enter your name");
      return;
    }

    login(updatedName);

    setName(updatedName);

    setIsEditing(false);

    toast.success("Profile updated successfully!");
  };


  // Cancel Profile Editing

  const handleCancel = () => {

    setName(user?.name || "");

    setIsEditing(false);
  };


  // Change Theme

  const handleThemeChange = (value) => {

    changeTheme(value);

    toast.success("Appearance updated!");
  };


  // Export Habits as CSV

  const handleExport = () => {

    if (habits.length === 0) {
      toast.error("No habits available to export");
      return;
    }


    const headers = [
      "Habit Name",
      "Goal",
      "Unit",
      "Frequency",
      "Scheduled Days",
      "Completed Days",
      "Completion Dates",
      "Status",
      "Created At",
    ];


    const rows = habits.map((habit) => [
      habit.name,
      habit.goal,
      habit.unit,
      habit.frequency,
      habit.frequency === "daily"
        ? "Every day"
        : habit.days.join(" | "),
      habit.completedDates.length,
      habit.completedDates.join(" | "),
      habit.isArchived ? "Archived" : "Active",
      habit.createdAt,
    ]);


    // Format CSV Values

    const formatCSV = (value) => {

      let text = String(value ?? "");

      if (/^\s*[=+\-@]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };


    const csvContent = [headers, ...rows]
      .map((row) => row.map(formatCSV).join(","))
      .join("\r\n");


    // Create Download File

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `bloom-habits-${getToday()}.csv`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    toast.success("CSV download started!");
  };


  // Logout Function

  const handleLogout = () => {

    logout();

    setShowLogout(false);

    navigate("/login", { replace: true });

    toast.success("Logged out successfully!");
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
      className="w-full max-w-4xl"
    >

      {/* Page Heading */}

      <h1 className="page-heading">
        Settings
      </h1>


      {/* User Profile */}

      <section
        className="flex items-center justify-between
                   gap-4 py-8 mt-5
                   border-b border-border
                   dark:border-dark-border"
      >

        <div className="flex items-center gap-4 flex-1 min-w-0">


          {/* Profile Avatar */}

          <div
            className="w-16 h-16 sm:w-20 sm:h-20
                       rounded-full bg-primary-light
                       dark:bg-blue-950
                       flex items-center justify-center
                       text-primary dark:text-blue-400
                       font-bold text-xl sm:text-2xl
                       shrink-0"
          >
            {initials}
          </div>


          {/* Profile Details */}

          {isEditing ? (

            <form
              onSubmit={handleUpdateName}
              className="flex flex-wrap items-center
                         gap-2 flex-1 min-w-0"
            >

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                aria-label="Your name"
                maxLength={40}
                autoFocus
                className="input-field max-w-xs"
              />


              <button
                type="submit"
                aria-label="Save name"
                className="p-3 rounded-xl
                           bg-primary text-white"
              >
                <Check size={19} />
              </button>


              <button
                type="button"
                onClick={handleCancel}
                aria-label="Cancel editing"
                className="p-3 rounded-xl
                           bg-gray-100 dark:bg-gray-800"
              >
                <X size={19} />
              </button>

            </form>

          ) : (

            <div className="min-w-0">

              <h2
                className="text-lg sm:text-2xl
                           font-bold truncate"
              >
                {user?.name}
              </h2>

              <p
                className="text-sm text-paragraph
                           dark:text-gray-400 mt-1"
              >
                Personal Account
              </p>

            </div>

          )}

        </div>


        {/* Edit Profile Button */}

        {!isEditing && (

          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit profile"
            className="secondary-btn px-3 sm:px-5"
          >

            <Pencil size={18} />

            <span className="hidden sm:inline">
              Edit profile
            </span>

          </button>

        )}

      </section>


      {/* Appearance Settings */}

      <section
        className="flex flex-col lg:flex-row
                   lg:items-center justify-between
                   gap-5 py-8
                   border-b border-border
                   dark:border-dark-border"
      >

        <div className="flex items-start gap-4">

          <div
            className="w-11 h-11 rounded-xl
                       bg-blue-50 text-primary
                       dark:bg-blue-950 dark:text-blue-400
                       flex items-center justify-center
                       shrink-0"
          >
            <Palette size={23} />
          </div>


          <div>

            <h3 className="text-lg font-semibold">
              Appearance
            </h3>

            <p
              className="text-sm text-paragraph
                         dark:text-gray-400 mt-1"
            >
              Choose your preferred theme.
            </p>

          </div>

        </div>


        {/* Theme Buttons */}

        <div
          className="grid grid-cols-3 gap-1
                     bg-gray-100 dark:bg-dark-card
                     p-1.5 rounded-xl"
        >

          {themeOptions.map((item) => {

            const Icon = item.icon;

            const isSelected = theme === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleThemeChange(item.value)}
                aria-pressed={isSelected}
                className={`flex items-center justify-center
                            gap-2 px-3 sm:px-5 py-3
                            rounded-lg text-sm font-medium
                            transition-all duration-200
                            ${
                              isSelected
                                ? "bg-primary text-white shadow-md"
                                : "text-gray-600 dark:text-gray-300"
                            }`}
              >

                <Icon size={17} />

                {item.name}

              </button>
            );
          })}

        </div>

      </section>


      {/* Export Data */}

      <section
        className="flex flex-col sm:flex-row
                   sm:items-center justify-between
                   gap-5 py-8
                   border-b border-border
                   dark:border-dark-border"
      >

        <div className="flex items-start gap-4">

          <div
            className="w-11 h-11 rounded-xl
                       bg-green-100 text-green-700
                       dark:bg-green-950 dark:text-green-400
                       flex items-center justify-center
                       shrink-0"
          >
            <Download size={23} />
          </div>


          <div>

            <h3 className="text-lg font-semibold">
              Export data
            </h3>

            <p
              className="text-sm text-paragraph
                         dark:text-gray-400 mt-1"
            >
              Download your habits and history as a CSV file.
            </p>

          </div>

        </div>


        <button
          type="button"
          onClick={handleExport}
          className="primary-btn shrink-0"
        >

          <Download size={18} />

          Export data

        </button>

      </section>


      {/* Logout Section */}

      <section className="py-8">

        <button
          type="button"
          onClick={() => setShowLogout(true)}
          className="flex items-center gap-3
                     text-red-500 font-semibold
                     hover:text-red-700
                     transition-colors"
        >

          <LogOut size={22} />

          Sign out

        </button>

      </section>


      {/* Logout Confirmation Popup */}

      {showLogout && (

        <div
          className="fixed inset-0 z-[100]
                     flex items-center justify-center
                     bg-black/40 backdrop-blur-sm
                     px-5"
        >

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="w-full max-w-sm
                       bg-white dark:bg-dark-card
                       rounded-3xl shadow-2xl p-8"
          >

            <div
              className="w-14 h-14 rounded-2xl
                         bg-red-100 text-red-600
                         flex items-center justify-center
                         mb-5"
            >

              <LogOut size={26} />

            </div>


            <h2
              id="logout-title"
              className="font-heading text-3xl font-bold"
            >
              Sign out?
            </h2>


            <p
              className="text-sm text-paragraph
                         dark:text-gray-400
                         mt-3 leading-relaxed"
            >
              Your habits will remain saved on this device.
            </p>


            <div className="flex gap-3 mt-7">

              <button
                type="button"
                autoFocus
                onClick={() => setShowLogout(false)}
                className="secondary-btn flex-1"
              >
                Cancel
              </button>


              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 bg-red-600
                           hover:bg-red-700
                           text-white font-semibold
                           py-3 rounded-xl"
              >
                Sign out
              </button>

            </div>

          </motion.div>

        </div>

      )}

    </motion.div>
  );
}


export default Settings;