import { useState, useEffect } from "react";


function useLocalStorage(key, initialValue) {

  // LocalStorage se saved data read karna

  const [value, setValue] = useState(() => {
    try {
      const savedData = localStorage.getItem(key);

      if (savedData !== null) {
        return JSON.parse(savedData);
      }

      return initialValue;

    } catch (error) {
      console.error("Error reading localStorage:", error);

      return initialValue;
    }
  });


  // Data change hone par LocalStorage mein save karna

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));

    } catch (error) {
      console.error("Error saving localStorage:", error);
    }
  }, [key, value]);


  // State aur setter return karna

  return [value, setValue];
}


export default useLocalStorage;