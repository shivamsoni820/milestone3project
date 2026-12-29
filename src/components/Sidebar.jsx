import { NavLink } from "react-router-dom";

import {
  CalendarDays,
  Layers,
  ChartNoAxesColumn,
  Settings,
  Asterisk,
} from "lucide-react";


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
  return (
    <aside
      className="hidden md:flex flex-col justify-between
                 fixed top-0 left-0 h-screen w-64
                 bg-sidebar dark:bg-dark-card
                 border-r border-border dark:border-dark-border
                 px-5 py-8"
    >

      {/* Logo */}

      <div>
        <div className="flex items-center gap-2 px-3 mb-12">

          <Asterisk
            size={46}
            strokeWidth={3}
            className="text-primary"
          />

          <h1 className="text-4xl font-extrabold tracking-tight">
            bloom
          </h1>

        </div>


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
                  `flex items-center gap-4 px-4 py-3.5
                   rounded-xl text-base font-medium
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


      {/* User Profile */}

      <div
        className="flex items-center gap-3 px-3 pt-5
                   border-t border-border dark:border-dark-border"
      >

        <div
          className="w-11 h-11 rounded-full
                     bg-primary-light text-primary
                     flex items-center justify-center
                     font-bold"
        >
          SS
        </div>

        <div>
          <h3 className="font-semibold text-sm">
            Shivam Soni
          </h3>

          <p className="text-xs text-paragraph dark:text-gray-400">
            Personal Account
          </p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;