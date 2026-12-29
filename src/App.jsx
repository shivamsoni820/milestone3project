import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";


// Layout

import MainLayout from "./layouts/MainLayout";


// Components

import ProtectedRoute from "./components/ProtectedRoute";


// Pages

import Login from "./pages/Login";
import Today from "./pages/Today";
import AddHabit from "./pages/AddHabit";
import MyHabits from "./pages/MyHabits";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";


function App() {

  return (
    <Routes>

      {/* Public Route */}

      <Route
        path="/login"
        element={<Login />}
      />


      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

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
            element={
              <div>
                <h1 className="page-heading">
                  Edit habit
                </h1>
              </div>
            }
          />


          {/* Habit Details */}

          <Route
            path="habits/:id"
            element={
              <div>
                <h1 className="page-heading">
                  Habit details
                </h1>
              </div>
            }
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


      {/* Unknown Route */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}


export default App;