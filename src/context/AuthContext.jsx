import { createContext, useContext } from "react";

import useLocalStorage from "../hooks/useLocalStorage";


const AuthContext = createContext(null);


export function AuthProvider({ children }) {

  const [user, setUser] = useLocalStorage("bloom_user", null);


  // Login Function

  const login = (name) => {

    const userName = name.trim();

    if (!userName) {
      return false;
    }

    const userData = {
      name: userName,
    };

    setUser(userData);

    return true;
  };


  // Logout Function

  const logout = () => {
    setUser(null);
  };


  // Check Login Status

  const isLoggedIn = Boolean(user);


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoggedIn,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
}


// Custom Authentication Hook

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}