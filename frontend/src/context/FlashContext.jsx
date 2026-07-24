import { createContext, useContext, useState, useCallback } from "react";

const FlashContext = createContext(null);

export function FlashProvider({ children }) {
  const [success, setSuccess] = useState([]);
  const [error, setError] = useState([]);

  const addFlash = useCallback((type, message) => {
    if (!message) return;
    if (type === "success") {
      setSuccess((prev) => [...prev, message]);
    } else {
      setError((prev) => [...prev, message]);
    }
  }, []);

  const dismissSuccess = (index) => {
    setSuccess((prev) => prev.filter((_, i) => i !== index));
  };

  const dismissError = (index) => {
    setError((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <FlashContext.Provider value={{ success, error, addFlash, dismissSuccess, dismissError }}>
      {children}
    </FlashContext.Provider>
  );
}

export function useFlash() {
  return useContext(FlashContext);
}
