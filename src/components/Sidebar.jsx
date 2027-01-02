import { NavLink } from "react-router-dom";

import {
  CalendarDays,
  Layers,
  ChartNoAxesColumn,
  Settings,
  Asterisk,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";


// Navigation Items

const menuItems = [
  {
    name: "Today",
    path: "/",
    icon: CalendarDays,
  },
  {
    name: "My habits",
    path: "/habits",
    icon: Layers,
  },
  {
    name: "Statistics",
    path: "/statistics",
    icon: ChartNoAxesColumn,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];


function Sidebar() {

  const { user } = useAuth();


  // Dynamic User Initials

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();


  return (
    <aside
      className="hidden md:flex flex-col justify-between
                 fixed top-0 left-0 h-screen w-64
                 bg-sidebar dark:bg-dark-card
                 border-r border-border dark:border-dark-border
                 px-5 py-8 transition-colors duration-300"
    >

      <div>

        {/* Bloom Logo */}

        <NavLink
          to="/"
          className="flex items-center gap-2 px-3 mb-12"
        >

          <Asterisk
            size={46}
            strokeWidth={3}
            className="text-primary"
          />

          <h1 className="text-4xl font-extrabold tracking-tight">
            bloom
          </h1>

        </NavLink>


        {/* Navigation Menu */}

        <nav className="flex flex-col gap-2">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-4
                   px-4 py-3.5 rounded-xl
                   text-base font-medium
                   transition-all duration-200
                   ${
                     isActive
                       ? "bg-primary-light text-primary dark:bg-blue-950 dark:text-blue-400"
                       : "text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800"
                   }`
                }
              >

                <Icon size={22} />

                <span>{item.name}</span>

              </NavLink>
            );
          })}

        </nav>

      </div>


      {/* Dynamic User Profile */}

      <div
        className="border-t border-border
                   dark:border-dark-border pt-4"
      >

        <NavLink
          to="/settings"
          className="flex items-center gap-3
                     px-3 py-3 rounded-xl
                     hover:bg-gray-200
                     dark:hover:bg-gray-800
                     transition-colors duration-200"
        >

          {/* Profile Avatar */}

          <div
            className="w-11 h-11 rounded-full
                       bg-primary-light text-primary
                       dark:bg-blue-950 dark:text-blue-400
                       flex items-center justify-center
                       font-bold shrink-0"
          >
            {initials || "U"}
          </div>


          {/* User Information */}

          <div className="min-w-0">

            <h3 className="font-semibold text-sm truncate">
              {user?.name || "User"}
            </h3>

            <p
              className="text-xs text-paragraph
                         dark:text-gray-400 mt-1"
            >
              Personal Account
            </p>

          </div>

        </NavLink>

      </div>

    </aside>
  );
}


export default Sidebar;