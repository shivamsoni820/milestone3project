import { NavLink } from "react-router-dom";

import {
  CalendarDays,
  Layers,
  ChartNoAxesColumn,
  Settings,
} from "lucide-react";


const menuItems = [
  {
    name: "Today",
    path: "/",
    icon: CalendarDays,
  },
  {
    name: "Habits",
    path: "/habits",
    icon: Layers,
  },
  {
    name: "Stats",
    path: "/statistics",
    icon: ChartNoAxesColumn,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];


function MobileNavbar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50
                 bg-white dark:bg-dark-card
                 border-t border-border dark:border-dark-border
                 md:hidden pb-[env(safe-area-inset-bottom)]"
    >

      <div className="grid grid-cols-4 h-18">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center
                 gap-1.5 text-xs font-medium
                 transition-colors duration-200
                 ${
                   isActive
                     ? "text-primary dark:text-blue-400"
                     : "text-gray-500 dark:text-gray-400"
                 }`
              }
            >

              {({ isActive }) => (
                <>
                  <Icon
                    size={23}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />

                  <span>{item.name}</span>
                </>
              )}

            </NavLink>
          );
        })}

      </div>

    </nav>
  );
}

export default MobileNavbar;