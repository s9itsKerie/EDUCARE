import { createContext, useContext } from 'react';
import { useSharedValue } from 'react-native-reanimated';

// Create the context
const ScrollContext = createContext();

// Context provider component
export function ScrollProvider({ children }) {
  const scrollY = useSharedValue(0);

  return (
    <ScrollContext.Provider value={{ scrollY }}>
      {children}
    </ScrollContext.Provider>
  );
}

// Custom hook to use the scroll context
export function useScroll() {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScroll must be used within a ScrollProvider');
  }
  return context;
}