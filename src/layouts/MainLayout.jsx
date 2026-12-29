import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import MobileNavbar from "../components/MobileNavbar";


function MainLayout() {
  return (
    <div
      className="min-h-screen bg-background
                 dark:bg-dark-background
                 transition-colors duration-300"
    >

      {/* Desktop Sidebar */}

      <Sidebar />


      {/* Main Page Content */}

      <main
        className="min-h-screen md:ml-64
                   pb-[calc(5rem+env(safe-area-inset-bottom))]
                   md:pb-0"
      >

        <div className="page-container">

          <Outlet />

        </div>

      </main>


      {/* Mobile Bottom Navigation */}

      <MobileNavbar />

    </div>
  );
}

export default MainLayout;