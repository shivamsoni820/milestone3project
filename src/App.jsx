import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";


// Layout

import MainLayout from "./layouts/MainLayout";


// Protected Route

import ProtectedRoute from "./components/ProtectedRoute";


// Lazy Loading Pages

const Login = lazy(() => import("./pages/Login"));

const Today = lazy(() => import("./pages/Today"));

const MyHabits = lazy(() => import("./pages/MyHabits"));

const AddHabit = lazy(() => import("./pages/AddHabit"));

const EditHabit = lazy(() => import("./pages/EditHabit"));

const HabitDetails = lazy(
  () => import("./pages/HabitDetails")
);

const Statistics = lazy(
  () => import("./pages/Statistics")
);

const Settings = lazy(() => import("./pages/Settings"));


// Page Loading Component

function PageLoader() {

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center
                 justify-center min-h-[60vh]
                 gap-4"
    >

      <LoaderCircle
        size={42}
        strokeWidth={2}
        className="text-primary animate-spin"
      />

      <p
        className="text-sm font-medium
                   text-paragraph dark:text-gray-400"
      >
        Loading Bloom...
      </p>

    </div>
  );
}


// Lazy Page Wrapper

function LazyPageLayout() {

  return (
    <Suspense fallback={<PageLoader />}>

      <Outlet />

    </Suspense>
  );
}


// Main Application

function App() {

  return (
    <Routes>

      {/* Public Route */}

      <Route
        path="/login"
        element={
          <Suspense fallback={<PageLoader />}>
            <Login />
          </Suspense>
        }
      />


      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          <Route element={<LazyPageLayout />}>

            {/* Today Dashboard */}

            <Route
              index
              element={<Today />}
            />


            {/* My Habits */}

            <Route
              path="habits"
              element={<MyHabits />}
            />


            {/* Add Habit */}

            <Route
              path="habits/add"
              element={<AddHabit />}
            />


            {/* Edit Habit */}

            <Route
              path="habits/edit/:id"
              element={<EditHabit />}
            />


            {/* Habit Details */}

            <Route
              path="habits/:id"
              element={<HabitDetails />}
            />


            {/* Statistics */}

            <Route
              path="statistics"
              element={<Statistics />}
            />


            {/* Settings */}

            <Route
              path="settings"
              element={<Settings />}
            />

          </Route>

        </Route>

      </Route>


      {/* Unknown Route */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}


export default App;