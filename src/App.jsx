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
import EditHabit from "./pages/EditHabit";
import HabitDetails from "./pages/HabitDetails";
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

          <Route
            index
            element={<Today />}
          />

          <Route
            path="habits"
            element={<MyHabits />}
          />

          <Route
            path="habits/add"
            element={<AddHabit />}
          />

          <Route
            path="habits/edit/:id"
            element={<EditHabit />}
          />

          <Route
            path="habits/:id"
            element={<HabitDetails />}
          />

          <Route
            path="statistics"
            element={<Statistics />}
          />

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