"use client";

import { createContext, useContext } from "react";
import { MotionValue } from "framer-motion";

/**
 * Shared scroll progress from the MacBook scroll container.
 * Children rendered inside the MacBook screen can consume this
 * to choreograph their own animations in sync with the parent scroll.
 */
export const ScrollProgressContext = createContext<MotionValue<number> | null>(
  null,
);

export const useScrollProgress = () => {
  const ctx = useContext(ScrollProgressContext);
  if (!ctx) {
    throw new Error("useScrollProgress must be used inside MacbookScroll");
  }
  return ctx;
};
