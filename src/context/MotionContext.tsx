import React, { createContext, useContext, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MotionContextValue {
  reducedMotion: boolean;
  motionPaused: boolean;
  allowMotion: boolean;
  toggleMotionPaused: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
  motionPaused: false,
  allowMotion: true,
  toggleMotionPaused: () => {},
});

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reducedMotion = useReducedMotion();
  const [motionPaused, setMotionPaused] = useState(false);

  const toggleMotionPaused = () => setMotionPaused((prev) => !prev);
  const allowMotion = !reducedMotion && !motionPaused;

  return (
    <MotionContext.Provider
      value={{ reducedMotion, motionPaused, allowMotion, toggleMotionPaused }}
    >
      {children}
    </MotionContext.Provider>
  );
};

export const useMotionPreference = () => useContext(MotionContext);
