import { useState } from "react";

import { Link } from "react-router-dom";

import {
  Plus,
  Search,
  Ellipsis,
  Pencil,
  Trash2,
  Archive,
  RotateCcw,
  Eye,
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
} from "lucide-react";

import { toast } from "sonner";

import { useHabits } from "../context/HabitContext";

import EmptyState from "../components/EmptyState";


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


function MyHabits() {

  const {
    activeHabits,
    archivedHabits,
    archiveHabit,
    restoreHabit,
    deleteHabit,
  } = useHabits();


  // Local States

  const [activeTab, setActiveTab] = useState("active");

  const [search, setSearch] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  const [selectedHabit, setSelectedHabit] = useState(null);


  // Select Active or Archived Habits

  const habitList =
    activeTab === "active"
      ? activeHabits
      : archivedHabits;


  // Search Habits

  const filteredHabits = habitList.filter((habit) =>
    habit.name.toLowerCase().includes(
      search.trim().toLowerCase()
    )
  );


  // Change Tab

  const handleTabChange = (tab) => {

    setActiveTab(tab);

    setSearch("");

    setOpenMenu(null);
  };


  // Toggle Dropdown Menu

  const handleMenuToggle = (id) => {

    setOpenMenu((prev) =>
      prev === id ? null : id
    );
  };


  // Archive Habit

  const handleArchive = (id) => {

    archiveHabit(id);

    setOpenMenu(null);

    toast.success("Habit archived successfully!");
  };


  // Restore Habit

  const handleRestore = (id) => {

    restoreHabit(id);

    setOpenMenu(null);

    toast.success("Habit restored successfully!");
  };


  // Open Delete Confirmation

  const handleDeleteClick = (habit) => {

    setSelectedHabit(habit);

    setOpenMenu(null);
  };


  // Permanently Delete Habit

  const handleDelete = () => {

    if (!selectedHabit) {
      return;
    }

    deleteHabit(selectedHabit.id);

    setSelectedHabit(null);

    toast.success("Habit deleted successfully!");
  };


  return (
    <div className="w-full">


      {/* Page Heading */}

      <h1 className="page-heading">
        My habits
      </h1>


      {/* Active and Archived Tabs */}

      <div
        className="flex gap-8 mt-8
                   border-b border-border
                   dark:border-dark-border"
      >

        <button
          type="button"
          onClick={() => handleTabChange("active")}
          className={`pb-4 px-2 font-semibold
                      border-b-2 transition-colors
                      ${
                        activeTab === "active"
                          ? "border-primary text-primary dark:text-blue-400"
                          : "border-transparent text-gray-500"
                      }`}
        >

          Active ({activeHabits.length})

        </button>


        <button
          type="button"
          onClick={() => handleTabChange("archived")}
          className={`pb-4 px-2 font-semibold
                      border-b-2 transition-colors
                      ${
                        activeTab === "archived"
                          ? "border-primary text-primary dark:text-blue-400"
                          : "border-transparent text-gray-500"
                      }`}
        >

          Archived ({archivedHabits.length})

        </button>

      </div>


      {/* Search and Add Button */}

      <div
        className="flex flex-col sm:flex-row
                   sm:items-center justify-between
                   gap-4 mt-7"
      >

        {/* Search Input */}

        <div className="relative w-full sm:max-w-md">

          <Search
            size={20}
            className="absolute left-4 top-1/2
                       -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            placeholder="Search habits..."
            aria-label="Search habits"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpenMenu(null);
            }}
            className="input-field pl-12"
          />

        </div>


        {/* New Habit Button */}

        <Link
          to="/habits/add"
          className="primary-btn shrink-0"
        >

          <Plus size={21} />

          New habit

        </Link>

      </div>


      {/* Habit List */}

      <div className="mt-7 pb-40">

        {filteredHabits.length > 0 ? (

          filteredHabits.map((habit) => {

            const Icon = habitIcons[habit.icon] || Target;

            const iconColor =
              habitColors[habit.color] || habitColors.blue;


            return (
              <div
                key={habit.id}
                className="flex items-center
                           justify-between gap-3
                           py-5 border-b border-border
                           dark:border-dark-border"
              >

                {/* Habit Information */}

                <Link
                  to={`/habits/${habit.id}`}
                  className="flex items-center gap-4
                             flex-1 min-w-0 group"
                >

                  {/* Habit Icon */}

                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14
                                flex items-center justify-center
                                rounded-2xl shrink-0
                                transition-transform
                                group-hover:scale-105
                                ${iconColor}`}
                  >

                    <Icon size={25} />

                  </div>


                  {/* Habit Name and Goal */}

                  <div className="min-w-0">

                    <h3
                      className="font-bold text-base
                                 sm:text-lg truncate
                                 group-hover:text-primary"
                    >
                      {habit.name}
                    </h3>

                    <p
                      className="text-sm text-paragraph
                                 dark:text-gray-400 mt-1"
                    >

                      {habit.goal} {habit.unit}

                      {" • "}

                      {habit.frequency === "daily"
                        ? "Daily"
                        : habit.days
                            .map((day) => weekDays[day])
                            .join(", ")}

                    </p>

                  </div>

                </Link>


                {/* Three Dot Menu */}

                <div className="relative">

                  <button
                    type="button"
                    aria-label={`Manage ${habit.name}`}
                    aria-expanded={openMenu === habit.id}
                    onClick={() => handleMenuToggle(habit.id)}
                    className="p-3 rounded-xl
                               hover:bg-gray-100
                               dark:hover:bg-gray-800"
                  >

                    <Ellipsis size={25} />

                  </button>


                  {/* Dropdown Menu */}

                  {openMenu === habit.id && (

                    <div
                      className="absolute right-0 top-full
                                 z-30 w-48 mt-1
                                 bg-white dark:bg-dark-card
                                 border border-border
                                 dark:border-dark-border
                                 rounded-2xl shadow-xl p-2"
                    >

                      {/* View Details */}

                      <Link
                        to={`/habits/${habit.id}`}
                        className="flex items-center gap-3
                                   px-4 py-3 rounded-xl
                                   text-sm hover:bg-gray-100
                                   dark:hover:bg-gray-800"
                      >

                        <Eye size={18} />

                        View details

                      </Link>


                      {/* Edit Habit */}

                      {!habit.isArchived && (

                        <Link
                          to={`/habits/edit/${habit.id}`}
                          className="flex items-center gap-3
                                     px-4 py-3 rounded-xl
                                     text-sm hover:bg-gray-100
                                     dark:hover:bg-gray-800"
                        >

                          <Pencil size={18} />

                          Edit habit

                        </Link>

                      )}


                      {/* Archive and Restore */}

                      {habit.isArchived ? (

                        <button
                          type="button"
                          onClick={() => handleRestore(habit.id)}
                          className="flex items-center gap-3
                                     w-full px-4 py-3
                                     rounded-xl text-sm
                                     hover:bg-gray-100
                                     dark:hover:bg-gray-800"
                        >

                          <RotateCcw size={18} />

                          Restore

                        </button>

                      ) : (

                        <button
                          type="button"
                          onClick={() => handleArchive(habit.id)}
                          className="flex items-center gap-3
                                     w-full px-4 py-3
                                     rounded-xl text-sm
                                     hover:bg-gray-100
                                     dark:hover:bg-gray-800"
                        >

                          <Archive size={18} />

                          Archive

                        </button>

                      )}


                      {/* Delete Habit */}

                      <button
                        type="button"
                        onClick={() => handleDeleteClick(habit)}
                        className="flex items-center gap-3
                                   w-full px-4 py-3
                                   rounded-xl text-sm
                                   text-red-500
                                   hover:bg-red-50
                                   dark:hover:bg-red-950"
                      >

                        <Trash2 size={18} />

                        Delete

                      </button>

                    </div>

                  )}

                </div>

              </div>
            );
          })

        ) : search.trim() ? (

          <EmptyState
            title="No results found"
            description="Try searching with a different habit name."
            icon={Search}
            showButton={false}
          />

        ) : activeTab === "archived" ? (

          <EmptyState
            title="No archived habits"
            description="Your archived habits will appear here."
            icon={Archive}
            showButton={false}
          />

        ) : (

          <EmptyState
            title="No habits yet"
            description="Create your first habit to get started."
          />

        )}

      </div>


      {/* Delete Confirmation Popup */}

      {selectedHabit && (

        <div
          className="fixed inset-0 z-[100]
                     bg-black/40 backdrop-blur-sm
                     flex items-center justify-center
                     px-5"
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-sm
                       bg-white dark:bg-dark-card
                       rounded-3xl shadow-2xl p-7"
          >

            <div
              className="w-14 h-14 rounded-2xl
                         bg-red-100 text-red-600
                         flex items-center justify-center
                         mb-5"
            >

              <Trash2 size={26} />

            </div>


            <h2
              id="delete-title"
              className="font-heading text-3xl font-bold"
            >
              Delete habit?
            </h2>


            <p
              className="text-sm text-paragraph
                         dark:text-gray-400 mt-3
                         leading-relaxed break-words"
            >

              Delete "{selectedHabit.name}" and its history?
              This action cannot be undone.

            </p>


            <div className="flex gap-3 mt-7">

              <button
                type="button"
                autoFocus
                onClick={() => setSelectedHabit(null)}
                className="secondary-btn flex-1"
              >
                Cancel
              </button>


              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 bg-red-600
                           hover:bg-red-700
                           text-white font-semibold
                           py-3 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}


export default MyHabits;