import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { Toaster } from "sonner";


// Context Providers

import { AuthProvider } from "./context/AuthContext";

import { HabitProvider } from "./context/HabitContext";

import { ThemeProvider } from "./context/ThemeContext";


// Main App

import App from "./App.jsx";

import "./index.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>

    <BrowserRouter>

      <ThemeProvider>

        <AuthProvider>

          <HabitProvider>

            <App />

            <Toaster
              position="top-right"
              richColors
              closeButton
              duration={2500}
            />

          </HabitProvider>

        </AuthProvider>

      </ThemeProvider>

    </BrowserRouter>

  </StrictMode>
);